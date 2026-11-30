# 개발 진행 상황

## Phase 1 완료

- React, Vite, TypeScript, Tailwind CSS, React Router 개발 환경
- npm 잠금 파일, 실행·검사 명령, Vercel SPA rewrite 및 환경변수 예시
- AGENTS.md 개발 규칙과 README.md 시작 안내
- lint, 타입 검사, 빌드 통과

## Phase 2 완료

- 메인, Brand Story, 제품과 연구 서비스 목록 및 상세, Contact
- 고정 헤더, 모바일 메뉴, 푸터, 반응형 그리드, 모션 감소 설정
- 임시 콘텐츠와 비동기 데이터 접근 모듈 분리
- 문의 양식의 필수 입력 검증과 시연 결과 안내
- `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` 통과
- Chromium에서 320·390·768·1440px 너비로 공개 화면 7종과 404 경로 2종, 이미지, 메뉴 이동, 문의 양식 검증

## 이어서 할 작업

1. 공개 사이트 디자인 검토 및 피드백 반영
2. Phase 3 관리자 로그인과 콘텐츠 관리 UI
3. Phase 4 Supabase 마이그레이션, RLS, 인증, Storage, 임시저장·게시, 문의 전송·저장과 스팸 방지
4. Phase 5 연동·권한 테스트 및 Phase 6 Vercel 시연 배포 검증

## Phase 3·4 완료

- 관리자 로그인, 대시보드, 메뉴별 콘텐츠 편집, 초안과 게시, 공개 상태 및 순서 설정
- 이미지 업로드·연결 해제·파일 삭제, 문의 검색·상태 변경·삭제
- Supabase Auth 권한 확인, 게시물·초안 RLS, 이미지 Storage 정책, 문의 검증 RPC
- 초기 마이그레이션, 선택 시연 데이터와 Windows 실행 안내

## Phase 5 로컬 검증 완료

- `npm ci`, lint, 타입 검사, 프로덕션 빌드 통과
- Chromium에서 공개 경로와 모바일 메뉴, 404, 시연 문의 확인
- PostgreSQL 17에서 마이그레이션과 권한·중복 제출 테스트 통과
- 로컬 PostgreSQL 17, Supabase Auth·PostgREST·Storage에 연결한 Chromium에서 로그인·로그아웃, 일반 계정 차단, 이미지 업로드·삭제, 초안의 비공개 상태, 게시·비공개·삭제, 방문자 문의 접수와 관리자 처리를 확인
- Vercel 라우팅 변환 도구로 상세 URL rewrite와 정적 파일 경로 확인

## Phase 6 진행 상황

- 선행 공개 브랜치 `feat/public-website`와 후속 브랜치 `feat/admin-and-supabase`에 각각 푸시
- GitHub API 403으로 PR 생성 대기
- Vercel의 호스팅 프로젝트 연결, 배포 및 배포 환경 통합 테스트 대기
