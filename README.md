# React + Vite 보일러 플레이트

React와 Vite를 기반으로 하는 JavaScript 보일러 플레이트

## 기술 스택

| 구분                 | 기술                                            |
| -------------------- | ----------------------------------------------- |
| 프론트엔드           | React, Vite                                     |
| 언어                 | JavaScript (JSX)                                |
| 최적화               | React Compiler                                  |
| 패키지 매니저        | npm                                             |
| 라우팅               | React Router (`react-router`, Declarative Mode) |
| 스타일링 (선택 완료) | SCSS + CSS Modules                              |
| 코드 품질            | ESLint + Prettier                               |
| API 통신             | 필요할 경우 Fetch API                           |
| 협업                 | Git, GitHub                                     |
| AI 도구 (예정)       | Claude                                          |
| 배포 (예정)          | Vercel                                          |

## 개발 환경 및 실행

```bash
npm install
npm run dev
```

### 명령어

| 명령어                 | 용도                |
| ---------------------- | ------------------- |
| `npm run dev`          | 개발 서버 실행      |
| `npm run build`        | 프로덕션 빌드 확인  |
| `npm run preview`      | 빌드 결과 미리 보기 |
| `npm run lint`         | ESLint 검사         |
| `npm run lint:fix`     | ESLint 자동 수정    |
| `npm run format`       | Prettier 포맷 적용  |
| `npm run format:check` | Prettier 포맷 확인  |

## 폰트 부분집합

Pretendard 와 Noto Serif KR 은 필요한 글자만 담은 `public/fonts/*-subset.woff2` 를 사용합니다.
담는 글자는 `src`·`index.html` 의 모든 글자, KS X 1001 한글 2,350자, 영문·숫자·기본 문장부호입니다.

새 문구를 추가했다면 아래 명령으로 다시 만들고, 바뀐 폰트 파일을 함께 커밋합니다.

```bash
npm run fonts
```

- 원본 폰트는 `fonts/` 에 있으며 배포되지 않습니다. 부분집합 파일을 원본으로 쓰지 마세요.
- 원본에 없는 글자는 다시 만들어도 추가되지 않고 기본 폰트로 표시됩니다.

## 코드 스타일

Prettier 권장 설정 (`.prettierrc`):

| 설정         | 값                         |
| ------------ | -------------------------- |
| 세미콜론     | 없음 (`semi: false`)       |
| 작은따옴표   | 사용 (`singleQuote: true`) |
| 들여쓰기     | 공백 2칸                   |
| 최대 줄 길이 | 100 (`printWidth`)         |
| 후행 쉼표    | `all`                      |
| 줄바꿈       | `lf`                       |

- ESLint 기존 React/React Hooks 규칙을 유지합니다.
- `eslint-config-prettier/flat`을 ESLint 설정 배열의 마지막에 추가하여 포맷 규칙 충돌을 줄입니다.
- `.prettierignore`, `.editorconfig`, `.vscode/settings.json`으로 자동 포맷을 통일합니다.
- React Compiler 관련 Vite 플러그인 설정은 유지합니다.

## 폴더 구조

```text
src/
├── assets/         # 이미지, 아이콘, 폰트
├── components/     # 공통 컴포넌트
├── layouts/        # 공통 레이아웃
│   └── MainLayout.jsx
├── pages/          # 페이지
│   ├── Home.jsx
│   └── NotFound.jsx
├── routes/         # 라우팅
│   └── AppRouter.jsx
├── hooks/          # 커스텀 Hook
├── utils/          # 유틸리티
├── constants/      # 상수
├── styles/         # 전역 스타일 (스타일링 설정 시 구성)
├── App.jsx
└── main.jsx
```

### 네이밍

- React 컴포넌트와 페이지: `PascalCase.jsx` (예: `Button.jsx`)
- Hook, 유틸리티, 상수 파일: `camelCase.js` (예: `useModal.js`)
- 컴포넌트 스타일: `ComponentName.module.scss` (예: `Button.module.scss`)
- 전역 SCSS: 소문자 파일명 (예: `global.scss`)
- 관련 컴포넌트와 CSS Module은 같은 폴더에 배치합니다.

## 경로 Alias

`@/`는 `src/`를 의미합니다. 다른 폴더의 파일은 Alias를, 같은 폴더의 파일은 상대 경로를 사용합니다.

```jsx
import Home from '@/pages/Home'
import styles from './Button.module.scss'
```

- `vite.config.js`의 `resolve.alias`에 `@`를 `src` 절대 경로로 매핑합니다.
- 기존 React Compiler 관련 `plugins` 설정은 덮어쓰지 않습니다.
- VS Code 경로 인식을 위한 프로젝트 루트의 `jsconfig.json` 예시:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    },
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

## 라우팅

React Router Declarative Mode와 `BrowserRouter`를 사용합니다.

| 경로        | 페이지     |
| ----------- | ---------- |
| `/`         | `Home`     |
| 그 외 (`*`) | `NotFound` |

- `main.jsx`에서 `<BrowserRouter>`로 `<App />`을 감쌉니다.
- `App.jsx`는 `AppRouter`를 렌더링합니다.
- `routes/AppRouter.jsx`에서 `<Routes>`, `<Route>`로 경로를 관리합니다.
- `layouts/MainLayout.jsx`의 `<Outlet />`이 페이지 내용을 표시합니다.
- 페이지 이동에는 React Router의 `<Link>`를 사용합니다.

## GitHub 협업 규칙

### 브랜치 전략

| 브랜치      | 역할          |
| ----------- | ------------- |
| `main`      | 안정적인 코드 |
| `develop`   | 개발 통합     |
| `feature/*` | 기능 개발     |
| `fix/*`     | 버그 수정     |

권장 흐름: `develop`에서 기능 브랜치를 만들고, 구현 후 Pull Request로 `develop`에 병합합니다. `main`, `develop`에 직접 Push하지 않는 것을 팀 규칙으로 권장합니다.

### 커밋 메시지

`type: 작업 내용` 형식을 사용합니다.

| Type       | 용도         |
| ---------- | ------------ |
| `feat`     | 기능 추가    |
| `fix`      | 버그 수정    |
| `style`    | 스타일 변경  |
| `refactor` | 리팩터링     |
| `docs`     | 문서 수정    |
| `chore`    | 설정 및 기타 |
| `test`     | 테스트       |

예시:

```text
feat: 헤더 컴포넌트 추가
fix: 버튼 클릭 오류 수정
chore: prettier 설정 추가
```

### Pull Request / Issue

- PR에는 작업 내용, 관련 Issue, UI 변경 스크린샷, 점검 사항, 리뷰 요청 사항을 작성합니다.

## 설정 검증 체크리스트

- [ ] `npm install`, `npm run dev` 정상 실행
- [ ] `npm run lint` 및 `npm run format:check` 성공
- [ ] `npm run build` 성공 (React Compiler 포함)
- [ ] `@/` Alias import 정상 동작
- [ ] `/`에서 Home 표시
- [ ] 존재하지 않는 경로에서 NotFound 표시
- [ ] NotFound의 홈 링크 정상 이동
- [ ] `package-lock.json` 포함, `node_modules` 및 민감 정보 제외 확인
- [ ] GitHub 원격 저장소 연결, 팀원 접근 및 PR 흐름 확인

---

이 문서는 지금까지 진행한 **STEP 0~4의 설정 가이드**를 정리한 초안입니다. 실제 구현 및 확인 결과에 맞게 체크리스트를 갱신해 주세요.
