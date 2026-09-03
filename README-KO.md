# MARKET INFLUENCE LAB 홈페이지 관리 안내

이 저장소는 **빌드 과정이 없는 정적 홈페이지**입니다. 별도 프로그램이나 유료 서비스 없이 GitHub Pages에서 바로 공개할 수 있습니다. React, Node.js, npm, 데이터베이스는 사용하지 않습니다.

## 현재 반영된 정보

홈페이지의 이름, 소속, 이메일, 논문과 CV는 제공된 `개인이력서.xls`에서 공개에 필요한 내용만 확인해 반영했습니다. 현재 담당 강의는 동국대학교 WISE캠퍼스 경영학과의 공식 교수소개 페이지와 교차 확인했습니다.

- 일반 정보와 강의는 `assets/js/site-data.js`에서 관리합니다.
- 논문 30편은 `assets/js/publications.js`에서 관리합니다.
- 공개용 CV는 `cv/cv.pdf`에 있습니다.
- 확인된 주소가 없는 외부 학술 프로필은 표시하지 않습니다.
- 별도로 제공된 프로필 사진이 없으므로 사진 영역은 표시하지 않습니다.

원본 Excel 파일은 홈페이지 실행에 필요하지 않습니다. 개인정보가 더 들어 있을 수 있으므로 저장소에 올리지 말고, 홈페이지에는 공개하기로 한 정보와 PDF만 유지하세요.

## 이름·소속·이메일 수정 방법

`assets/js/site-data.js`를 메모장이나 GitHub의 파일 편집 화면으로 엽니다. 파일 위쪽의 `professor` 안에서 다음 값만 수정하면 됩니다.

- `name`: 교수 이름
- `position`: 직위
- `university`: 대학명
- `department`: 학과 또는 소속
- `email`: 공개할 이메일 주소

따옴표와 쉼표는 JavaScript 문법이므로 지우지 마세요. 이메일을 바꾸면 올바른 주소 형식인지 확인하세요. 유효한 주소만 홈페이지에서 `mailto:` 링크로 표시됩니다.

JavaScript가 꺼진 환경에서도 핵심 정보가 보이도록 `index.html`에 기본 문구가 함께 들어 있습니다. 이름, 소속, 연구실 이름, 연구 구조, 연구 도메인 또는 소개문을 바꿀 때는 `site-data.js`와 `index.html`의 같은 문구를 함께 수정하세요.

## 외부 학술 프로필 추가 방법

Google Scholar나 ORCID 주소가 공식적으로 확인되기 전에는 링크를 추가하지 마세요. 확인된 주소가 생기면 `assets/js/site-data.js`의 `externalProfiles` 배열에 다음과 같이 넣습니다.

```js
externalProfiles: [
  { label: "Google Scholar", url: "https://공식-프로필-전체주소" },
  { label: "ORCID", url: "https://공식-프로필-전체주소" }
],
```

주소는 반드시 `https://`로 시작하는 전체 주소를 사용합니다. 둘 중 하나만 확인됐다면 확인된 항목만 넣어도 됩니다. 확인된 주소가 없으면 빈 배열 `[]`을 그대로 유지하세요.

## 프로필 사진 표시 방법

현재는 확인된 사진이 없어 사진을 표시하지 않습니다. 나중에 공개 허가를 받은 사진을 추가할 때만 다음 순서로 진행하세요.

1. 사진 파일을 `assets/images/` 폴더에 넣습니다. 예: `assets/images/profile.jpg`
2. `assets/js/site-data.js`의 `profilePhoto`에서 `show: false`를 `show: true`로 바꿉니다.
3. `src`를 `"assets/images/profile.jpg"`로 바꿉니다.
4. `alt`에는 사진 속 인물을 설명하는 짧고 정확한 문구를 입력합니다.

사진을 표시하지 않을 때는 `show: false`를 유지하세요. 사진이 없어도 레이아웃은 완성된 상태로 표시됩니다.

## 프로젝트 추가·수정 방법

검증된 공개 프로젝트만 `assets/js/site-data.js`의 `projects` 배열에 넣습니다. 형식은 다음과 같습니다.

```js
projects: [
  {
    title: "프로젝트 제목",
    status: "진행 상태 또는 기간",
    description: "공개 가능한 짧은 설명"
  }
],
```

여러 개를 넣을 때는 각 `}` 뒤에 쉼표를 넣습니다. 공개할 프로젝트가 없으면 배열을 비워 두고, 존재하지 않는 프로젝트를 만들지 마세요.

## 강의 추가·수정 방법

현재 강의 기록은 `assets/js/site-data.js`의 `teaching` 배열에 있습니다. 기존 강의를 수정하거나 새 강의를 추가할 때 다음 형식을 유지하세요.

```js
teaching: [
  {
    title: "강의명",
    level: "학부 또는 대학원",
    term: "학기 또는 강의 기간",
    description: "공개 가능한 짧은 설명"
  }
],
```

원본 자료에 없는 학기, 수준, 설명을 추측해 넣지 마세요. 확인되지 않은 선택 항목은 빈 문자열 `""`로 둘 수 있습니다.

## 논문 추가·수정 방법

논문은 다른 콘텐츠와 분리해 `assets/js/publications.js`에서만 관리합니다. 현재 검증된 논문 30편이 들어 있습니다.

새 논문은 `window.PUBLICATIONS = [`와 마지막 `];` 사이에 다음 형식으로 추가합니다. 아래 문구는 형식 설명용이며 실제 논문 정보가 아닙니다.

```js
{
  year: 2026,
  authors: "논문에 표기된 저자",
  title: "논문 제목",
  journal: "학술지명 또는 Working Paper",
  volume: "",
  issue: "",
  pages: "",
  doi: "",
  url: "",
  category: "International",
  selected: false
}
```

입력 규칙은 다음과 같습니다.

- `year`: 네 자리 연도. 목록은 이 값을 기준으로 최신순 자동 정렬되며, 같은 연도 안에서는 파일에 적은 순서를 유지합니다.
- `authors`: 논문에 표기된 저자 문자열.
- `title`: 논문 제목.
- `journal`: 학술지명 또는 Working Paper 표시.
- `volume`, `issue`, `pages`: 없는 값은 빈 문자열 `""`로 둡니다.
- `doi`: `10.`으로 시작하는 DOI 또는 전체 DOI 주소. 확인되지 않았거나 없으면 `""`로 둡니다.
- `url`: 논문 페이지의 `https://` 전체 주소. 확인되지 않았거나 없으면 `""`로 둡니다.
- `category`: `International`, `KCI`, `Working Papers` 중 하나를 정확히 입력합니다.
- `selected`: 홈의 **Selected Publications**에도 표시하려면 `true`, 전체 목록에만 표시하려면 `false`입니다.

논문을 여러 개 넣을 때는 객체 사이에 쉼표가 필요합니다. 기존 논문을 수정할 때는 제목, 저자, 연도, 학술지 정보를 원본 자료와 다시 대조하세요. DOI나 URL이 비어 있어도 레이아웃은 깨지지 않습니다.

## CV 업데이트 방법

현재 `cv/cv.pdf`는 실제 공개용 CV입니다. 홈페이지의 CV 링크는 이 파일을 바로 엽니다.

나중에 Excel CV를 갱신했다면 다음 순서로 홈페이지용 PDF도 업데이트하세요.

1. Excel에서 공개할 시트와 인쇄 영역만 선택합니다.
2. 개인정보와 비공개 메모가 포함되지 않았는지 확인합니다.
3. **다른 이름으로 저장** 또는 **내보내기**에서 PDF 형식을 선택합니다.
4. 파일 이름을 정확히 `cv.pdf`로 지정합니다.
5. 저장소의 기존 `cv/cv.pdf`를 새 PDF로 교체합니다.
6. PDF를 직접 열어 글자가 잘리지 않고 모든 페이지가 정상인지 확인합니다.

`assets/js/site-data.js`의 `cv.placeholder` 값은 `false`로 유지하세요. 원본 `.xls` 파일을 저장소에 올릴 필요는 없습니다.

## 디자인과 연구 구조를 유지하는 원칙

- `Attraction`, `Influence`, `Behavior`, `Diffusion`의 이름과 의미를 임의로 바꾸지 마세요.
- 세 연구 도메인은 항상 같은 비중으로 유지하세요.
- 데스크톱에서 `Maritime & Port Markets`는 가운데에 두되, 더 중요한 영역처럼 강조하지 마세요.
- 프레임워크, 패키지 관리자, 외부 JavaScript, 서버, 데이터베이스 또는 CMS를 추가하지 마세요.
- 사진이나 링크는 확인된 실제 자료만 사용하세요.
- 학생 정보가 없을 때는 People 섹션을 만들지 마세요.
- 연락처는 서버형 입력 폼이 아니라 이메일 링크로 유지하세요.

색상이나 글꼴을 꼭 바꿔야 한다면 `assets/css/style.css` 맨 위의 `:root` 값을 수정할 수 있습니다. 키보드 포커스, 색상 대비, 반응형 레이아웃과 세 도메인의 동일한 시각적 비중을 유지해야 합니다.

`assets/images/og-card.png`는 링크를 공유할 때 쓰는 소셜 미리보기 이미지입니다. 사이트 주소를 아직 알 수 없어 HTML에는 상대경로로 연결되어 있습니다. 일부 소셜 서비스가 절대주소를 요구한다면 공개 후 `index.html`의 `og:image`와 `twitter:image` 값을 실제 전체 주소로 바꾸세요.

연구실 이름, 전공 문구 또는 메인 문장을 바꾸는 경우에는 화면용 데이터뿐 아니라 `index.html`의 `<title>`, description, Open Graph/Twitter 메타데이터와 `assets/images/og-card.png`의 글자도 같은 내용으로 갱신해야 합니다.

## 내 컴퓨터에서 확인하는 방법

간단한 확인은 `index.html`을 더블 클릭하는 것입니다. 더 정확하게 확인하려면 이 폴더에서 로컬 정적 파일 서버를 실행하고 표시된 주소를 브라우저로 여세요. 사이트 자체에는 서버가 필요하지 않으며, 이 과정은 공개 전 확인용입니다.

수정 후에는 다음 항목을 확인하세요.

- 메뉴를 누르면 같은 페이지의 올바른 영역으로 이동하는지
- 휴대전화, 태블릿, 데스크톱에서 가로 스크롤이나 겹침이 없는지
- 긴 이름, 소속, 논문 제목과 강의명이 자연스럽게 줄바꿈되는지
- `Maritime & Port Markets`가 데스크톱에서 가운데에 있는지
- 논문 30편이 최신순으로 보이고 네 가지 필터가 작동하는지
- **Selected Publications**에는 `selected: true`인 논문만 보이는지
- 이메일을 누르면 메일 작성 화면이 열리는지
- 확인되지 않은 외부 프로필과 사진이 표시되지 않는지
- `cv/cv.pdf` 링크가 실제 CV를 여는지
- 키보드의 `Tab` 키로 메뉴와 링크를 이동할 때 포커스가 보이는지
- 브라우저 개발자 도구 Console에 오류가 없는지
- JavaScript를 꺼도 연구실 정체성, 연구 구조, 세 연구 도메인, 범위 설명과 About 문장이 읽히는지

논문 수가 달라지면 위의 “30편” 표기도 실제 수에 맞게 고치세요.

## GitHub Pages로 공개하는 마지막 단계

1. 이 폴더의 모든 홈페이지 파일을 GitHub 저장소의 기본 브랜치(일반적으로 `main`) 루트에 업로드하고 커밋합니다. 원본 Excel 파일은 제외합니다.
2. GitHub 저장소에서 **Settings**를 엽니다.
3. 왼쪽의 **Pages**를 선택합니다.
4. **Build and deployment**의 **Source**를 **Deploy from a branch**로 선택합니다.
5. Branch에서 `main`과 `/(root)`를 선택하고 **Save**를 누릅니다.
6. 잠시 후 같은 Pages 화면에 표시되는 공개 주소를 엽니다.

`.nojekyll` 파일이 포함되어 있어 GitHub Pages가 이 정적 파일을 그대로 제공합니다. 저장소 이름이 `사용자명.github.io`이면 주소는 보통 `https://사용자명.github.io/`이고, 일반 프로젝트 저장소이면 보통 `https://사용자명.github.io/저장소이름/`입니다.

## 파일 역할

- `index.html`: 화면 구조와 JavaScript 비활성화 시 보이는 기본 내용
- `assets/css/style.css`: 전체 디자인과 반응형 레이아웃
- `assets/js/site-data.js`: 논문을 제외한 일반 정보, 프로젝트와 강의
- `assets/js/publications.js`: 검증된 논문 30편
- `assets/js/main.js`: 데이터 표시, 정렬, 필터와 안전한 링크 처리
- `assets/images/`: 선택적 프로필 사진과 소셜 미리보기 이미지
- `cv/cv.pdf`: 실제 공개용 CV
- `AGENTS.md`: 향후 Codex가 지켜야 할 프로젝트 규칙
- `.nojekyll`: GitHub Pages의 Jekyll 처리를 끄는 빈 파일
