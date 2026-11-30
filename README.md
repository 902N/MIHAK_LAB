# 미학연구소 홈페이지

React, Vite, TypeScript, Tailwind CSS와 React Router로 만든 공개 홈페이지와 관리자 CMS입니다. 연결 정보가 없는 상태에서는 공개 홈페이지에 시연용 콘텐츠를 표시합니다.

## Windows에서 공개 화면 실행

Node.js 22.12 이상인 22.x 또는 Node.js 24와 npm이 필요합니다. VS Code로 저장소 폴더를 열고 통합 터미널에서 실행합니다.

```powershell
npm ci
npm run dev -- --port 3000 --strictPort
```

브라우저에서 `http://localhost:3000`을 엽니다. 시연 모드의 문의 양식에는 가상의 입력값을 사용하세요.

```powershell
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Supabase로 관리자 기능 실행

1. 로컬 개발은 Docker Desktop을 시작하고 저장소에서 `npx supabase@2.72.7 start`를 실행합니다. Dashboard에서 관리하는 Supabase 프로젝트를 사용할 수도 있습니다.
2. 로컬 URL과 공개용 키는 `npx supabase@2.72.7 status`에서 확인합니다. 호스팅 프로젝트는 Dashboard의 프로젝트 URL과 Publishable Key를 사용합니다. `.env.example`을 `.env.local`로 복사하고 두 값을 입력합니다. Vite가 이미 실행 중이면 다시 시작합니다.
3. 새 로컬 스택은 마이그레이션을 자동 적용합니다. 기존 로컬 스택에는 `npx supabase@2.72.7 migration up --local`을 실행합니다. 호스팅 프로젝트에는 올바른 개발 프로젝트를 연결한 상태에서 `npx supabase@2.72.7 db push`로 적용합니다.
4. 로컬 설정은 공개 회원가입을 차단합니다. 호스팅 프로젝트에서는 Auth 설정의 신규 회원가입 허용을 끕니다. Auth → Users에서 이메일과 비밀번호로 관리자 계정을 만들고 사용자 UUID를 복사합니다.
5. 로컬 Supabase Studio 또는 호스팅 Dashboard의 SQL Editor에서 아래 UUID를 생성한 사용자의 값으로 바꿔 실행합니다. 브라우저에서는 `/admin/login`으로 접속합니다.

```sql
insert into public.admin_profiles (user_id)
values ('생성한-사용자-UUID')
on conflict do nothing;
```

Supabase 연결 환경의 공개 화면에는 게시한 콘텐츠가 표시됩니다. 디자인을 확인할 로컬 DB에는 선택적으로 `supabase/seed.sql`을 SQL Editor에서 실행합니다. 실제 문의 접수를 열려면 **연락처 관리**에서 개인정보 수집 및 이용 안내를 등록하고 공개 상태로 게시합니다. Service Role Key는 브라우저, Vite 환경변수와 Git에 넣지 않습니다.

### 연동 확인

관리자로 로그인하여 제품의 초안을 저장합니다. 시크릿 창에서 상세 URL이 404인지 확인한 뒤, 관리 화면에서 저장 및 게시하고 같은 URL을 새로고침합니다. 이미지 업로드 후 공개 화면에 표시되는지, 문의를 가상 값으로 접수한 뒤 관리자 화면에서 검색하고 상태를 바꿀 수 있는지 확인합니다. `supabase/tests/site.sql`은 개발 DB의 SQL Editor 또는 `psql`에서 PostgreSQL 관리자 권한으로 실행할 수 있습니다. 테스트 데이터는 롤백합니다.

## 콘텐츠와 구현 위치

- 공개 화면은 `src/pages`와 `src/components`, 관리자 화면은 `src/pages/admin`에 있습니다.
- 시연 데이터는 `src/data/demo.ts`, 데이터 접근은 `src/services`, 테마 기본값은 `src/styles/site.css`에 있습니다.
- 게시물과 초안은 별도 테이블을 사용합니다. 문서 유형과 ID로 콘텐츠를 구분하고, 쿼리에 공개 여부를 적용합니다.
- Supabase 마이그레이션은 `supabase/migrations`에 있습니다. 문의 제출은 검증 RPC를 거치며, 이미지 저장소에는 공개 문서에 연결된 이미지와 관리자의 접근을 구분하는 정책이 있습니다.

## Vercel 시연 배포

Vercel에서 저장소를 가져오고 작업 브랜치의 Preview 배포를 사용합니다. 프레임워크는 Vite, 빌드 명령은 `npm run build`, 출력 폴더는 `dist`입니다. CMS를 사용할 경우 Vercel Preview 환경에 위의 두 공개용 Supabase 변수를 설정하고 다시 배포합니다. `vercel.json`에 상세 URL 새로고침용 SPA rewrite가 있습니다.

배포 뒤 상세 URL을 직접 접속하고 관리자 로그인, 게시 반영, 이미지와 문의를 확인합니다. 공개 운영 전에는 공식 회사 정보, 개인정보 안내, 검색 색인 설정과 호스팅 플랜의 상업적 이용 조건을 확인하세요. 관리자 SEO 설정은 브라우저에서 반영됩니다. 검색·SNS 크롤러에 전달할 정적 미리보기 메타데이터는 운영 배포에서 별도로 설정합니다.

## 브랜치와 검토

`feat/public-website`는 `main`을 대상으로 검토합니다. 관리자와 Supabase 변경의 비교 기준은 `feat/public-website`이고, 추가 작업 브랜치는 `feat/admin-and-supabase`입니다. 공개 화면 PR이 먼저 병합되면 후속 PR의 기준을 `main`으로 바꿉니다. 작업 범위와 검증은 [PROGRESS.md](PROGRESS.md)에 기록합니다.
