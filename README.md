# StuDoIt

노트 작성, 그룹 채팅, 일정 관리를 제공하는 학습 지원 웹 서비스입니다.

- 기간: 2023.04–10 · 웹 저장소 기록 기준
- 팀원: 함수종, 오혜민, 심지혜
- 기술: React, Redux Toolkit, MUI, Toast UI Editor, FastAPI, MySQL
- 백엔드: [capstone-backend](https://github.com/B31l/capstone-backend)

## 주요 기능

- 카카오 로그인
- 마크다운·WYSIWYG 노트 작성 및 편집
- 사용자 프로필 조회·수정
- 그룹 생성·초대·채팅
- 월간·주간 일정 UI

## 담당 작업

- 사용자 조회 페이지와 라우팅
- 프로필 편집과 저장 결과 반영
- 카카오 로그인·사용자 API 연동
- 홈·노트·그룹 화면 통합 수정
- 서버 WebSocket 연결 관리 코드 추가

## 실행

```bash
npm install
npm start
```

백엔드·MySQL·카카오 앱 설정이 필요합니다. 소스의 서버 주소와 로그인 콜백 주소를 실행 환경에 맞게 변경해야 합니다.

## 개발 과정

초기 모바일 시제품과 이전 서버를 거쳐 웹 버전으로 개발했습니다. 최종 코드는 `capstone-frontend`와 `capstone-backend`에 있습니다.

현재 환경에서의 실행과 채팅·일정 저장 동작은 재확인이 필요합니다.

<!-- 홍보영상·스크린샷, 공식 역할 분담 확인 후 추가 -->
