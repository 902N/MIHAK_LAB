-- Optional local demonstration only. Never apply to a production project.
insert into public.site_content(kind, id, data, sort_order)
values
  ('hero', 'main', '{"title":"MIHAK LAB","summary":"로컬 개발 환경의 시연 콘텐츠입니다.","button":"Brand Story"}', 0),
  ('home-story', 'main', '{"summary":"브랜드 소개 내용이 등록될 자리입니다."}', 0),
  ('home-product', 'main', '{"summary":"제품 소개 내용이 등록될 자리입니다."}', 0),
  ('home-lab', 'main', '{"summary":"연구 서비스 소개 내용이 등록될 자리입니다."}', 0),
  ('home-contact', 'main', '{"summary":"문의 흐름을 확인하는 로컬 시연입니다."}', 0),
  ('story', 'form', '{"title":"Form & Material","description":"브랜드 섹션을 확인하기 위한 시연 문구입니다."}', 0),
  ('category', 'demo', '{"title":"Demo"}', 0),
  ('product', 'sample-object', '{"title":"Sample Object","category":"demo","summary":"시연용 제품","featured":true}', 0),
  ('service', 'sample-study', '{"title":"Sample Study","category":"시연","summary":"시연용 연구 서비스"}', 0),
  ('contact', 'main', '{"summary":"시연 시 가상의 입력값을 사용해 주세요.","privacy":"로컬 개발 확인용 문구입니다. 예시 데이터만 입력해 주세요."}', 0)
on conflict (kind, id) do nothing;
