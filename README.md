# SMIDA

> 당신에겐 어떤 향기가 스며 있나요?

8가지 질문에 답하면 나에게 어울리는 향을 찾아 주는 향기 추천 웹사이트입니다. 향의 특징과 함께, 그 향이 어울리는 공간과 가구까지 소개합니다.

**[사이트 바로 가기](https://smida-delta.vercel.app)**

| 메인                                                                                                                                                                        | 설문 (밤 모드)                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![메인 첫 화면](https://raw.githubusercontent.com/ghehd2311-dotcom/Smida/aecc459afddc9c1d5abfb407ba268f8d0b399412/.github/screenshots/main-interaction/2-desktop-typed.png) | ![밤 모드 설문 화면](https://raw.githubusercontent.com/ghehd2311-dotcom/Smida/aecc459afddc9c1d5abfb407ba268f8d0b399412/.github/screenshots/home-design/3-desktop-dark.png) |

| 추천 결과                                                                                                                                                                  | 향 상세                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ![추천 결과 페이지](https://raw.githubusercontent.com/ghehd2311-dotcom/Smida/aecc459afddc9c1d5abfb407ba268f8d0b399412/.github/screenshots/list-result/1-desktop-light.png) | ![시트러스 상세 페이지](https://raw.githubusercontent.com/ghehd2311-dotcom/Smida/aecc459afddc9c1d5abfb407ba268f8d0b399412/.github/screenshots/detail/1-desktop-hero.png) |

## 주요 기능

- **스크롤 설문**: 스크롤하거나 보기를 고르면 다음 질문으로 자연스럽게 이어집니다. 떠다니는 식물 사이로 호박벌이 날아다닙니다.
- **향 추천**: 답변을 점수로 계산해 6가지 향을 어울리는 순서와 일치율(%)로 보여 줍니다.
- **향 상세**: 향의 지속력과 구성, 어울리는 색과 가구를 소개합니다. 지금은 시트러스만 볼 수 있습니다.
- **낮/밤 모드**: 선택한 모드를 브라우저에 저장해 다음 방문에도 유지합니다.
- **반응형과 접근성**: PC와 모바일 화면을 지원하고, 기기의 '움직임 줄이기' 설정을 따릅니다.

## 페이지

| 경로                 | 페이지   | 내용                                                    |
| -------------------- | -------- | ------------------------------------------------------- |
| `/`                  | Home     | 첫 화면과 8문항 설문                                    |
| `/list`              | List     | 추천 결과. 답하지 않은 문항이 있으면 예시 답변으로 표시 |
| `/detail/:scentName` | Detail   | 향 상세 (현재 `/detail/citrus`만 제공)                  |
| 그 외                | NotFound | 404 안내                                                |

## 추천 방식

향은 플로럴, 프루티, 시트러스, 허브, 우디, 머스크 6가지입니다. 계산은 `src/utils/surveyResult.js`에 있습니다.

1. 보기마다 주된 향에 2점, 보조 향에 1점을 더합니다. 향의 세기를 묻는 문항은 점수에 넣지 않습니다.
2. 점수가 가장 높은 향을 추천합니다. 동점이면 더 나중 질문에서 2점을 받은 향이 앞섭니다.
3. 일치율은 0점이면 40%, 10점 이상이면 98%이고, 그 사이는 점수에 비례합니다.

백엔드와 API는 없습니다. 설문을 마친 답변은 `sessionStorage`에 저장되어 새로고침해도 남고, 탭을 닫으면 사라집니다.

## 기술 스택

| 구분       | 기술                                       |
| ---------- | ------------------------------------------ |
| 프론트엔드 | React 19, React Compiler, JavaScript (JSX) |
| 빌드       | Vite 8                                     |
| 라우팅     | React Router 8 (Declarative Mode)          |
| 스타일     | SCSS, CSS Modules                          |
| 코드 품질  | ESLint, Prettier                           |
| 배포       | Vercel                                     |
| AI 도구    | Claude Code                                |

## 시작하기

Node.js 22.12 이상을 권장합니다(`.nvmrc`: 22). 패키지 매니저는 npm만 사용합니다.

```bash
git clone https://github.com/ghehd2311-dotcom/Smida.git
cd Smida
npm install
npm run dev
```

실행한 뒤 `http://localhost:5173`을 엽니다.

| 명령어                 | 용도                |
| ---------------------- | ------------------- |
| `npm run dev`          | 개발 서버 실행      |
| `npm run build`        | 프로덕션 빌드       |
| `npm run preview`      | 빌드 결과 미리 보기 |
| `npm run lint`         | ESLint 검사         |
| `npm run lint:fix`     | ESLint 자동 수정    |
| `npm run format`       | Prettier 포맷 적용  |
| `npm run format:check` | Prettier 포맷 확인  |

> Windows에서 `format:check`가 거의 모든 파일에 경고를 낸다면 줄바꿈 때문일 수 있습니다. Git의 `core.autocrlf`가 `true`이면 파일을 CRLF로 내려받는데, 이 프로젝트의 Prettier 설정은 LF입니다.

## 폴더 구조

```text
src/
├── assets/
│   ├── detail/        # 상세 페이지 사진
│   └── images/        # 식물, 호박벌, 배경 질감
├── components/
│   ├── Backdrop/      # 설문 배경
│   ├── Bee/           # 날아다니는 호박벌
│   ├── FloatingPlants/ # 떠다니는 식물
│   ├── Header/        # 메뉴, 낮/밤 모드, 답변 수
│   ├── Hero/          # 첫 화면
│   └── SurveyQuestion/ # 설문 문항
├── constants/         # 설문 문항, 향 상세 정보, 식물 배치
├── hooks/             # useSurveyScroll, useTheme, useTyping
├── layouts/           # 공통 레이아웃, 설문 답변 상태
├── pages/             # Home, List, Detail, NotFound
├── routes/            # 경로 설정
├── styles/            # 전역 스타일, 테마, 변수, mixin
├── utils/             # 추천 계산, 화면 크기 계산
├── App.jsx
└── main.jsx
```

### 내용을 바꾸려면

| 바꿀 내용           | 파일                               |
| ------------------- | ---------------------------------- |
| 설문 문항과 향 점수 | `src/constants/surveyQuestions.js` |
| 추천 결과 카드      | `src/pages/List/List.jsx`          |
| 향 상세 정보        | `src/constants/scentDetails.js`    |

`scentDetails.js`에 향을 추가하면 추천 결과 카드에서 상세 페이지로 자동 연결됩니다. 키는 `floral`, `fruity`, `herb`, `woody`, `musk`처럼 추천 결과의 `id`와 같아야 합니다.

## 개발 규칙

### 코드

- 컴포넌트와 페이지는 `PascalCase.jsx`, Hook·유틸리티·상수는 `camelCase.js`로 이름 짓습니다.
- 스타일은 `ComponentName.module.scss`로 만들어 컴포넌트와 같은 폴더에 둡니다.
- 다른 폴더의 파일은 `@/`(`src/`)로, 같은 폴더의 파일은 상대 경로로 불러옵니다.
- 라이브러리는 팀과 상의한 뒤 추가합니다.

### 브랜치와 Pull Request

| 브랜치      | 역할          |
| ----------- | ------------- |
| `main`      | 안정적인 코드 |
| `develop`   | 개발 통합     |
| `feature/*` | 기능 개발     |
| `fix/*`     | 버그 수정     |

1. 최신 `develop`에서 새 브랜치를 만듭니다. PR 하나에 브랜치 하나를 씁니다.
2. 작업 후 `npm run lint`, `npm run format:check`, `npm run build`를 확인합니다.
3. PR 템플릿을 채워 `develop`으로 Pull Request를 보냅니다. UI가 바뀌면 스크린샷을 넣습니다.

`main`과 `develop`에는 직접 push하지 않습니다.

### 커밋 메시지

`type: 작업 내용` 형식으로 씁니다. 예: `feat: 헤더 컴포넌트 추가`

| Type       | 용도         |
| ---------- | ------------ |
| `feat`     | 기능 추가    |
| `fix`      | 버그 수정    |
| `style`    | 스타일 변경  |
| `refactor` | 리팩터링     |
| `docs`     | 문서 수정    |
| `chore`    | 설정 및 기타 |
| `test`     | 테스트       |
