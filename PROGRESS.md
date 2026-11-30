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
