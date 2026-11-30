-- Run against a development database as postgres. All fixtures are rolled back.
begin;

insert into auth.users(id, email) values
  ('11111111-1111-4111-8111-111111111111', 'cms-test-admin@example.invalid'),
  ('22222222-2222-4222-8222-222222222222', 'cms-test-user@example.invalid');
insert into public.admin_profiles(user_id) values ('11111111-1111-4111-8111-111111111111');

set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);

do $$
begin
  if not public.is_admin() then raise exception 'Administrator was not recognized'; end if;
end
$$;

select public.publish_content('contact', 'main', '{"privacy":"Test notice"}', 0, true);
select public.publish_content('product', 'smoke-public', '{"title":"Public","image":{"path":"smoke-public.webp"}}', 0, true);
select public.publish_content('product', 'smoke-private', '{"title":"Private","image":{"path":"smoke-private.webp"}}', 1, false);

insert into public.content_drafts(kind,id,data) values ('product','smoke-public','{"title":"Draft"}');
insert into storage.objects(bucket_id,name) values
  ('site-images','smoke-public.webp'), ('site-images','smoke-private.webp');

reset role;
set local role anon;
select set_config('request.jwt.claim.sub', '', true);

do $$
begin
  if (select count(*) from public.site_content where id in ('smoke-public','smoke-private')) <> 1 then
    raise exception 'Public content visibility was incorrect';
  end if;
  if (select title.data->>'title' from public.site_content title where id='smoke-public') <> 'Public' then
    raise exception 'Draft changed public content';
  end if;
  begin
    perform * from public.content_drafts;
    raise exception 'Anonymous draft read succeeded';
  exception when insufficient_privilege then null;
  end;
  begin
    perform * from public.inquiries;
    raise exception 'Anonymous inquiry read succeeded';
  exception when insufficient_privilege then null;
  end;
  if (select count(*) from storage.objects where name in ('smoke-public.webp','smoke-private.webp')) <> 1 then
    raise exception 'Private image visibility was incorrect';
  end if;
  begin
    perform public.submit_inquiry('Smoke Test','','smoke@example.invalid','','협업','Inquiry','Content',false,'');
    raise exception 'Inquiry without consent succeeded';
  exception when invalid_parameter_value then null;
  end;
end
$$;

select public.submit_inquiry('Smoke Test','','smoke@example.invalid','','협업','Inquiry','Content',true,'');
select public.submit_inquiry('Smoke Test','','SMOKE@example.invalid','','협업','Inquiry','Content',true,'');
select public.submit_inquiry('Smoke Test','','smoke@example.invalid','','협업','Honeypot','Content',true,'bot');

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-4222-8222-222222222222', true);
do $$
begin
  if public.is_admin() then raise exception 'Regular user was treated as administrator'; end if;
  if exists (select 1 from public.inquiries) then raise exception 'Regular user saw inquiries'; end if;
  if exists (select 1 from public.content_drafts) then raise exception 'Regular user saw drafts'; end if;
  begin
    perform public.publish_content('product','smoke-unauthorized','{}',0,true);
    raise exception 'Regular user published content';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into storage.objects(bucket_id,name) values ('site-images','smoke-unauthorized.webp');
    raise exception 'Regular user wrote to storage';
  exception when insufficient_privilege then null;
  end;
end
$$;

select set_config('request.jwt.claim.sub', '11111111-1111-4111-8111-111111111111', true);
do $$
begin
  if (select count(*) from public.inquiries where email='smoke@example.invalid') <> 1 then
    raise exception 'Inquiry deduplication or honeypot was ineffective';
  end if;
  update public.inquiries set status='closed' where email='smoke@example.invalid';
  if not exists (select 1 from public.inquiries where email='smoke@example.invalid' and status='closed') then
    raise exception 'Administrator did not update inquiry';
  end if;
  delete from public.inquiries where email='smoke@example.invalid';
end
$$;

select public.publish_content('product','smoke-public','{"title":"Updated"}',0,true);
do $$
begin
  if exists (select 1 from public.content_drafts where id='smoke-public') then
    raise exception 'Publishing did not remove draft';
  end if;
end
$$;
select public.delete_content('product','smoke-public');
do $$
begin
  if exists (select 1 from public.site_content where id='smoke-public') then
    raise exception 'Deleting did not remove public content';
  end if;
end
$$;

rollback;
