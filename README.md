# 미학연구소 홈페이지

React, Vite, TypeScript, Tailwind CSS와 React Router로 만든 공개 홈페이지 시연입니다. 화면의 슬로건, 제품, 연구 서비스, 이미지는 디자인 확인용 예시입니다.

## 시작하기

Node.js 22.12 이상인 22.x 또는 Node.js 24와 npm이 필요합니다. Windows에서는 VS Code로 저장소 폴더를 열고 통합 터미널에서 실행합니다.

```sh
npm ci
npm run dev
```

터미널에 표시된 주소를 브라우저에서 엽니다. 빌드 결과도 확인할 수 있습니다.

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

## 화면과 콘텐츠 수정

- `src/App.tsx`에서 공개 경로와 데이터 로더를 관리합니다.
- `src/pages`와 `src/components`에 페이지와 공통 UI가 있습니다.
- `src/styles/site.css`에서 색상, 타이포그래피와 반응형 레이아웃을 조정합니다. 폰트는 프로젝트에서 제공하는 Cormorant Garamond와 Noto Sans KR입니다.
- `src/data/demo.ts`에 시연 콘텐츠가 있습니다. 이미지는 `public/images`에 있습니다. 제품 및 서비스 배열에 고유 `id`를 가진 항목을 추가하면 목록과 상세에 반영됩니다.
- `src/services/content.ts`가 페이지에 콘텐츠를 제공합니다. Supabase 연동 시 페이지가 받는 데이터 형태를 유지하면서 이 모듈의 구현을 교체합니다.
- 문의 양식은 브라우저에서 입력 상태만 확인합니다. 시연 시 가상의 입력값을 사용하세요.

## 환경변수와 관리자 설정

Phase 1·2는 별도 환경변수 없이 실행됩니다. Phase 3·4에서 Supabase를 연결할 때 `.env.example`을 `.env.local`로 복사하고 프로젝트 URL과 공개용 키를 설정합니다. 관리자 계정 생성과 권한 부여 절차는 인증 및 RLS 구현과 함께 추가합니다. 현재 빌드에는 관리자 기능이 없습니다.

## Vercel 시연 배포

Vercel에서 저장소를 가져온 뒤 개발 브랜치의 Preview 배포를 사용할 수 있습니다. 프레임워크는 Vite, 빌드 명령은 `npm run build`, 출력 폴더는 `dist`입니다. `vercel.json`에 상세 페이지 직접 접속용 SPA rewrite가 있습니다. 실제 운영 전에 시연 콘텐츠, 검색 색인 설정, 개인정보 안내와 호스팅 플랜의 상업적 이용 조건을 검토하세요.

## 브랜치와 검토

`main`을 기준으로 `feat/*` 브랜치를 만듭니다. 단계별 커밋을 남기고 `main`을 대상으로 PR을 열어 검토합니다. 현재 작업 브랜치는 `feat/public-website`입니다. 작업 범위와 검증은 [PROGRESS.md](PROGRESS.md)를 참고하세요.
