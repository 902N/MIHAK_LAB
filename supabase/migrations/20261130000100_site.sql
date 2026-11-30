create table public.admin_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admin_profiles enable row level security;
revoke all on public.admin_profiles from anon, authenticated;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admin_profiles where user_id = auth.uid())
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create type public.content_kind as enum (
  'settings', 'hero', 'home-story', 'home-product', 'home-lab', 'home-contact',
  'story', 'category', 'product', 'service', 'contact'
);

create table public.site_content (
  kind public.content_kind not null,
  id text not null check (id ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (kind, id)
);

create table public.content_drafts (
  like public.site_content including defaults including constraints including indexes
);
alter table public.content_drafts alter column is_published set default false;

alter table public.site_content enable row level security;
alter table public.content_drafts enable row level security;
revoke all on public.site_content, public.content_drafts from anon, authenticated;
grant select on public.site_content to anon;
grant select, insert, update, delete on public.site_content, public.content_drafts to authenticated;
create policy "read published content" on public.site_content for select to anon, authenticated
  using (is_published);
create policy "manage content" on public.site_content for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "manage drafts" on public.content_drafts for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create function public.publish_content(
  p_kind public.content_kind, p_id text, p_data jsonb, p_sort_order integer, p_is_published boolean
) returns void
language plpgsql set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'Administrator required' using errcode = '42501'; end if;
  insert into public.site_content (kind,id,data,sort_order,is_published)
    values (p_kind,p_id,p_data,p_sort_order,p_is_published)
    on conflict (kind,id) do update set data = excluded.data, sort_order = excluded.sort_order,
      is_published = excluded.is_published, updated_at = now();
  delete from public.content_drafts where kind = p_kind and id = p_id;
end
$$;
revoke all on function public.publish_content(public.content_kind,text,jsonb,integer,boolean) from public;
grant execute on function public.publish_content(public.content_kind,text,jsonb,integer,boolean) to authenticated;

create function public.delete_content(p_kind public.content_kind, p_id text) returns void
language plpgsql set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'Administrator required' using errcode = '42501'; end if;
  delete from public.site_content where kind = p_kind and id = p_id;
  delete from public.content_drafts where kind = p_kind and id = p_id;
end
$$;
revoke all on function public.delete_content(public.content_kind,text) from public;
grant execute on function public.delete_content(public.content_kind,text) to authenticated;

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organization text not null,
  email text not null,
  phone text not null,
  type text not null,
  subject text not null,
  message text not null,
  consent_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'read', 'closed')),
  created_at timestamptz not null default now()
);
create index inquiries_email_created_idx on public.inquiries (email, created_at desc);
alter table public.inquiries enable row level security;
revoke all on public.inquiries from anon, authenticated;
grant select, update(status), delete on public.inquiries to authenticated;
create policy "manage inquiries" on public.inquiries for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create function public.submit_inquiry(
  p_name text, p_organization text, p_email text, p_phone text, p_type text, p_subject text,
  p_message text, p_consent boolean, p_website text
) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  normalized_email text := lower(btrim(coalesce(p_email,'')));
  normalized_subject text := btrim(coalesce(p_subject,''));
  normalized_message text := btrim(coalesce(p_message,''));
begin
  if coalesce(p_website,'') <> '' then return; end if;
  if p_consent is distinct from true
     or not exists (select 1 from public.site_content where kind = 'contact' and id = 'main'
        and is_published and length(btrim(coalesce(data->>'privacy',''))) > 0)
     or length(btrim(coalesce(p_name,''))) not between 1 and 80
     or length(coalesce(p_organization,'')) > 120
     or length(normalized_email) > 254 or normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
     or length(coalesce(p_phone,'')) > 30
     or coalesce(p_type,'') not in ('비즈니스', '협업', '기타')
     or length(normalized_subject) not between 1 and 160
     or length(normalized_message) not between 1 and 3000 then
    raise exception 'Invalid inquiry' using errcode = '22023';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(normalized_email, 0));
  if exists (
    select 1 from public.inquiries
    where email = normalized_email and subject = normalized_subject and message = normalized_message
      and created_at > now() - interval '24 hours'
  ) then return; end if;
  if (select count(*) from public.inquiries
      where email = normalized_email and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'Too many inquiries' using errcode = 'P0001';
  end if;

  insert into public.inquiries (name, organization, email, phone, type, subject, message)
  values (btrim(p_name), btrim(coalesce(p_organization,'')), normalized_email, btrim(coalesce(p_phone,'')),
          p_type, normalized_subject, normalized_message);
end
$$;
revoke all on function public.submit_inquiry(text,text,text,text,text,text,text,boolean,text) from public;
grant execute on function public.submit_inquiry(text,text,text,text,text,text,text,boolean,text) to anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', false, 5242880, array['image/jpeg','image/png','image/webp','image/avif']);

create policy "manage site images" on storage.objects for all to authenticated
  using (bucket_id = 'site-images' and (select public.is_admin()))
  with check (bucket_id = 'site-images' and (select public.is_admin()));

create policy "read images referenced by published content" on storage.objects for select to anon, authenticated
  using (
    bucket_id = 'site-images' and exists (
      select 1 from public.site_content c where c.is_published and (
        c.data @> jsonb_build_object('image', jsonb_build_object('path', storage.objects.name))
        or c.data @> jsonb_build_object('gallery', jsonb_build_array(jsonb_build_object('path', storage.objects.name)))
      )
    )
  );
