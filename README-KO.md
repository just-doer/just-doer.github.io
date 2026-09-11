# MARKET INFLUENCE LAB 홈페이지 관리 안내

## 홈페이지 수정은 이것만 보면 됨

1. 이름/소개/프로젝트/강의 수정 → `assets/js/site-data.js`
2. 논문 수정 → `assets/js/publications.js`
3. CV 교체 → `cv/cv.pdf`
4. 디자인 수정 → Codex에게 요청

이 네 가지 외의 HTML이나 CSS 파일은 직접 수정할 필요가 없습니다.

이 저장소는 **빌드 과정이 없는 정적 홈페이지**입니다. 별도 프로그램이나 유료 서비스 없이 GitHub Pages에서 바로 공개할 수 있습니다. React, Node.js, npm, 데이터베이스는 사용하지 않습니다.

## 이번 디자인과 화면 구성

2026년 9월 11일 디자인입니다. 첫 화면에서 `Market Influence Lab`, 두 전공, 네 연구 관심사, 세 연구 분야를 확인할 수 있습니다. 미드나이트 네이비에 샴페인 골드와 청록색을 더하고, 큰 제목과 독자 제작한 추상 이미지를 배치했습니다. 자세한 연구 설명은 밝은 배경으로 구분했습니다.

- 전공: **Marketing Strategy**, **Strategic Communication**
- 연구 관심사: **Attraction**, **Influence**, **Behavior**, **Diffusion**
- 연구 분야: **Digital Media & Creator Economy**, **Place & Destination Markets**, **Maritime & Blue Economy Markets**
- 현재 메뉴: **Home / Research / About / Contact**
- 논문(선정 논문 포함), 프로젝트, 강의는 현재 화면에서 숨겼습니다. 기존 기록은 그대로 보관되어 있습니다.
- CV는 About의 **CV** 링크에서 열립니다.

[SceneAI](https://sceneai.art/)에서 확인한 어두운 배경, 큰 타이포그래피, 빛을 활용한 시각적 연출을 참고했습니다. 유료 템플릿 코드나 이미지를 복사하지 않았습니다. 사이트는 계속 GitHub에서 두 데이터 파일로 관리하는 정적 홈페이지입니다.

### 잔잔한 움직임과 고양이

첫 화면 추상 이미지는 영향력이 퍼지는 모습을 시각적으로 표현한 장식이며, 실제 연구 결과를 그린 도표가 아닙니다. 마우스 움직임과 스크롤에 반응하며 천천히 움직입니다. 터치 화면에서는 마우스 반응 없이도 완성된 화면을 보여줍니다.

- 첫 화면 제목과 스크롤해 만나는 연구 영역이 살짝 떠오르며 나타납니다. 내용을 읽기 위해 애니메이션이 끝날 때까지 기다릴 필요는 없습니다.
- 연구 관심사 아래의 짧은 선이 순서대로 은은하게 움직입니다. 세 연구 분야는 모두 같은 비중을 유지합니다.
- 고양이는 About 영역으로 옮겼습니다. 잠든 듯 아주 작게 움직이는 **장식용 일러스트**이며, 실제 반려묘 사진이나 연구실 구성원 소개가 아닙니다.
- 링크와 버튼에 마우스를 올리면 작은 반응이 있습니다. 휴대전화에서는 마우스 없이도 모든 링크를 사용할 수 있습니다.
- 상단 **Pause motion**으로 움직임을 끄고, **Resume motion**으로 다시 켭니다. 선택은 방문자의 브라우저에만 저장되며 외부로 전송되지 않습니다.
- 기기의 ‘동작 줄이기’ 설정이 켜져 있으면 **Reduced motion**이 표시되고 자동 움직임은 실행되지 않습니다. 화면 밖이나 다른 탭에서는 반복 효과를 멈춥니다.

운영자가 바꾸려면 `assets/js/site-data.js` 위쪽의 `appearance`만 수정하세요.

| 원하는 변경 | 바꿀 항목 |
| --- | --- |
| 모든 방문자에게 움직임 끄기 | `motionEnabled: true` → `motionEnabled: false` |
| 마우스에 반응하는 효과만 끄기 | `pointerMotion: true` → `pointerMotion: false` |
| 첫 화면 추상 이미지 숨기기 | `heroArtwork` 안의 `show: true` → `show: false` |
| 첫 화면 이미지 교체 | 그림을 `assets/images`에 올리고 `heroArtwork.src` 경로 변경 |
| 고양이 숨기기 | `cat` 안의 `show: true` → `show: false` |
| 고양이 그림 교체 | 새 그림을 `assets/images`에 올리고 `cat.src`의 파일 경로 변경 |
| 동작 버튼 문구 변경 | `motionPauseLabel`, `motionResumeLabel`, `motionReducedLabel`의 따옴표 안 문구 |

고양이는 가로 3:2 비율의 투명 배경 그림을 권장합니다. 그림 교체와 움직임 설정은 HTML/CSS 수정이 필요 없습니다. 움직임의 종류·속도·크기를 바꾸고 싶다면 Codex에게 요청하세요.

## GitHub 웹사이트에서 글자를 바꾸는 순서

1. GitHub에서 홈페이지 저장소를 엽니다.
2. `assets` → `js` → `site-data.js` 순서로 클릭합니다. 논문을 바꾸려면 `publications.js`를 엽니다.
3. 파일 오른쪽 위 **연필 아이콘(Edit this file)**을 누릅니다.
4. 아래 표에서 원하는 항목을 찾고, **따옴표 안의 문구만** 바꿉니다. 찾기 기능으로 `labName`, `aboutBio` 등의 항목 이름을 검색하면 빠릅니다.
5. **Commit changes…**를 누르고, 변경 설명에 예를 들어 `소개문 수정`을 적습니다.
6. 홈페이지를 공개하는 브랜치(기본 설정은 `main`)에 저장합니다. 새 브랜치로 제안했다면 해당 변경을 `main`에 반영해야 공개됩니다.
7. GitHub Pages의 배포가 끝난 뒤 홈페이지를 새로고침합니다. `Actions`에서 배포 상태를 확인할 수 있습니다.

자세한 화면 설명은 [GitHub 공식 파일 수정 안내](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files)를 참고하세요.

### 무엇을 어디서 수정하나요?

아래 항목은 모두 `assets/js/site-data.js` 안에 있습니다.

| 바꾸고 싶은 내용 | 검색할 항목 | 바꿀 값 |
| --- | --- | --- |
| 랩 이름 | `labName` | `"Market Influence Lab"` |
| 상단의 작은 약칭 | `brand` | `shortName` |
| 두 전공 | `specialization` | 배열 안의 전공 문구 |
| 첫 화면 소개문 | `mainCopy` | 따옴표 안의 문장 |
| 네 연구 관심사 | `researchArchitecture` | `name`: 이름, `question`: 첫 화면 짧은 질문, `definition`: 자세한 설명 |
| 세 연구 분야 | `researchDomains` | `name`: 이름, `summary`: 첫 화면 키워드, `description`: 설명, `topics`: 세부 주제 |
| 연구 소개·질문·범위 | `researchIntroduction`, `researchQuestion`, `aiScope` | 각각의 문장 |
| 이름·직위·소속·이메일 | `professor` | `name`, `position`, `department`, `university`, `email` |
| About 소개문 | `aboutBio` | 따옴표 안의 문장 |
| 제목·버튼·안내문 | `sections` | 각 영역의 `title`, `kicker`, `introduction` 등 |
| 메뉴 표시명 | `navigation` | `label`만 변경 |
| 색상 조합 | `appearance` | `palette` |
| 움직임·고양이 | `appearance` | `motionEnabled`, `cat.show`, `cat.src` |
| 논문·프로젝트·강의 표시 여부 | `sectionVisibility` | `true` 또는 `false` |

`researchDomains`는 적힌 순서대로 표시됩니다. **Digital Media & Creator Economy → Place & Destination Markets → Maritime & Blue Economy Markets**가 최신 순서입니다. 이번 요청에 따라 Place 영역이 가운데이며, 이전 Maritime 중앙 배치는 더 이상 사용하지 않습니다. Blue Economy의 구체적인 신규 세부 주제는 추측하여 추가하지 않고 기존 검증된 주제를 유지했습니다.

### 색상 바꾸기 — CSS 수정 불필요

파일 위쪽의 `appearance` 안에서 `palette: "ocean"`의 따옴표 안 단어만 바꾸세요.

| 입력할 값 | 색상 분위기 |
| --- | --- |
| `ocean` | 현재 기본값. 미드나이트 네이비 + 샴페인 골드, 청록색이 담긴 추상 이미지 |
| `indigo` | 차콜 네이비 + 블루, 보다 디지털하고 차분한 조합 |
| `graphite` | 흑연색 + 실버, 절제된 무채색 조합 |

다른 색상, 글꼴, 배치 변경은 Codex에게 요청하세요. 방문자에게 색상 선택 버튼이 나타나는 것은 아니며, 여기서 선택한 조합이 홈페이지 전체에 적용됩니다.

색상 프리셋은 배경과 글자·강조색에 적용됩니다. 이미지 자체의 골드·청록색은 바뀌지 않습니다. 완전히 무채색으로 만들고 싶다면 `heroArtwork.show`를 `false`로 바꾸거나 이미지를 교체하세요.

### 논문·프로젝트·강의 다시 보이게 하기

`sectionVisibility`의 현재 값은 다음과 같습니다.

```js
sectionVisibility: {
  publications: false,
  projects: false,
  teaching: false
},
```

- `false`: 화면과 메뉴에서 숨김
- `true`: 화면과 메뉴에 표시

예를 들어 논문만 다시 표시하려면 `publications: false`를 `publications: true`로 바꿉니다. **Selected Publications와 전체 논문 목록이 함께 복원됩니다.** 프로젝트와 강의도 각각 켤 수 있습니다. 기록을 추가하는 것과 표시 여부를 켜는 것은 별개입니다.

### 입력할 때 기억할 것

- 항목 이름(`labName` 등), 따옴표, 쉼표, 중괄호는 유지하세요.
- 숫자와 `true` / `false`에는 따옴표를 붙이지 않습니다.
- 모르는 선택 항목은 `""`로 비워 두세요. 확인되지 않은 링크를 만들지 마세요.
- 문장 속에 큰따옴표가 필요하면 `\"`로 입력합니다.
- 변경 전 파일 내용을 따로 복사해 두면 실수했을 때 이전 내용을 다시 붙여 넣어 복구할 수 있습니다.

## 현재 반영된 정보

홈페이지의 이름, 소속, 이메일, 논문과 CV는 제공된 `개인이력서.xls`에서 공개에 필요한 내용만 확인해 반영했습니다. 현재 담당 강의는 동국대학교 WISE캠퍼스 경영학과의 공식 교수소개 페이지와 교차 확인했습니다.

- 이름, 소개, 프로젝트, 강의, 메뉴와 화면 문구는 `assets/js/site-data.js`에서 관리합니다.
- 논문 목록은 `assets/js/publications.js`에서 관리합니다.
- 공개용 CV는 `cv/cv.pdf`에 있습니다.
- 확인된 주소가 없는 외부 학술 프로필은 표시하지 않습니다.
- 별도로 제공된 프로필 사진이 없으므로 사진 영역은 표시하지 않습니다.

원본 Excel 파일은 홈페이지 실행에 필요하지 않습니다. 개인정보가 더 들어 있을 수 있으므로 저장소에 올리지 말고, 홈페이지에는 공개하기로 한 정보와 PDF만 유지하세요.

## 이름·소속·이메일 수정 방법

`assets/js/site-data.js`를 메모장이나 GitHub의 파일 편집 화면으로 열고 `professor` 항목을 찾습니다. 다음 값만 수정하면 됩니다.

- `name`: 교수 이름
- `position`: 직위
- `university`: 대학명
- `department`: 학과 또는 소속
- `email`: 공개할 이메일 주소

따옴표와 쉼표는 JavaScript 문법이므로 지우지 마세요. 이메일을 바꾸면 올바른 주소 형식인지 확인하세요. 유효한 주소만 홈페이지에서 `mailto:` 링크로 표시됩니다.

브라우저 탭 제목, 공유 설명, 메뉴명과 각 영역의 제목·안내문도 같은 파일의 `page`, `navigation`, `sections`에서 바꿀 수 있습니다. `navigation`의 `target`과 논문 필터의 `value`는 화면 연결에 쓰이는 값이므로 바꾸지 말고, 옆의 `label`만 수정하세요.

`index.html`에는 JavaScript가 꺼진 환경을 위한 현재 핵심 내용이 안전장치로 남아 있습니다. 일반 브라우저 화면은 데이터 파일을 읽지만, JavaScript가 꺼진 환경은 이 저장된 내용을 보여줍니다. 이름·소개·연구 내용을 바꾼 뒤 이 예외 환경까지 동기화하고 싶다면 Codex에게 요청하세요. HTML을 직접 편집할 필요는 없습니다. 현재 숨긴 세 영역은 JavaScript가 꺼진 환경에서도 숨겨집니다.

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

현재는 숨김 상태입니다. 다시 표시하려면 위의 `sectionVisibility.projects`를 `true`로 바꾸세요.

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

현재는 숨김 상태입니다. 다시 표시하려면 위의 `sectionVisibility.teaching`을 `true`로 바꾸세요.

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

현재는 숨김 상태입니다. 다시 표시하려면 위의 `sectionVisibility.publications`를 `true`로 바꾸세요.

논문은 다른 콘텐츠와 분리해 `assets/js/publications.js`에서만 관리합니다.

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

GitHub에서 CV를 교체할 때는 저장소의 `cv` 폴더를 열고 **Add file → Upload files**에서 새 `cv.pdf`를 올린 뒤 **Commit changes**로 저장합니다. 폴더 이름과 파일 이름을 그대로 유지하면 홈페이지 링크는 자동으로 새 PDF를 엽니다. [GitHub 공식 업로드 안내](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

## 디자인과 연구 구조를 유지하는 원칙

- `Attraction`, `Influence`, `Behavior`, `Diffusion`의 이름과 의미를 임의로 바꾸지 마세요.
- 세 연구 도메인은 항상 같은 비중으로 유지하세요.
- 최신 순서대로 데스크톱 중앙에는 `Place & Destination Markets`를 두고, 세 영역 모두 같은 비중으로 표시하세요.
- 프레임워크, 패키지 관리자, 외부 JavaScript, 서버, 데이터베이스 또는 CMS를 추가하지 마세요.
- 사진이나 링크는 확인된 실제 자료만 사용하세요.
- 학생 정보가 없을 때는 People 섹션을 만들지 마세요.
- 연락처는 서버형 입력 폼이 아니라 이메일 링크로 유지하세요.

색상, 글꼴, 여백, 배치처럼 디자인에 해당하는 변경은 HTML이나 CSS를 직접 고치지 말고 Codex에게 요청하세요. 키보드 포커스, 색상 대비, 반응형 레이아웃과 세 도메인의 동일한 시각적 비중을 함께 점검할 수 있습니다.

`assets/images/og-card.png`는 링크를 공유할 때 쓰는 소셜 미리보기 이미지입니다. 브라우저 탭 제목과 페이지가 열린 뒤의 메타데이터는 `assets/js/site-data.js`의 `page`에서 관리합니다. 다만 일부 소셜 서비스는 JavaScript를 읽지 않으므로, 공유 미리보기의 제목·설명·이미지 자체를 바꾸고 싶다면 Codex에게 요청하세요.

연구실 이름, 전공 문구 또는 메인 문장을 바꿀 때도 홈페이지 화면은 `assets/js/site-data.js`만 수정하면 됩니다.

## 내 컴퓨터에서 확인하는 방법

간단한 확인은 `index.html`을 더블 클릭하는 것입니다. 더 정확하게 확인하려면 이 폴더에서 로컬 정적 파일 서버를 실행하고 표시된 주소를 브라우저로 여세요. 사이트 자체에는 서버가 필요하지 않으며, 이 과정은 공개 전 확인용입니다.

수정 후에는 다음 항목을 확인하세요.

- 메뉴를 누르면 같은 페이지의 올바른 영역으로 이동하는지
- 휴대전화, 태블릿, 데스크톱에서 가로 스크롤이나 겹침이 없는지
- 긴 이름, 소속, 논문 제목과 강의명이 자연스럽게 줄바꿈되는지
- `Place & Destination Markets`가 데스크톱에서 가운데에 있는지
- 논문·프로젝트·강의를 숨겼을 때 메뉴에도 나타나지 않는지
- 논문을 다시 표시했다면 최신순 정렬과 네 가지 필터가 작동하는지
- 논문을 다시 표시했다면 **Selected Publications**에는 `selected: true`인 논문만 보이는지
- 이메일을 누르면 메일 작성 화면이 열리는지
- 확인되지 않은 외부 프로필과 사진이 표시되지 않는지
- `cv/cv.pdf` 링크가 실제 CV를 여는지
- 키보드의 `Tab` 키로 메뉴와 링크를 이동할 때 포커스가 보이는지
- 브라우저 개발자 도구 Console에 오류가 없는지
- JavaScript를 꺼도 연구실 정체성, 연구 구조, 세 연구 도메인, 범위 설명과 About 문장이 읽히는지
- **Pause motion / Resume motion**이 작동하고 ‘동작 줄이기’ 설정에서 움직임이 멈추는지
- 고양이 그림을 끄거나 그림 파일이 없을 때 깨진 이미지가 남지 않는지

논문 수와 필터 결과 수는 홈페이지에서 자동으로 계산됩니다.

## GitHub Pages로 공개하는 마지막 단계

이번 디자인 변경을 기존 GitHub 홈페이지에 반영하려면 **변경된 파일을 먼저 GitHub에 업로드해야 합니다.** 이 컴퓨터에서 파일을 고친 것만으로 공개 사이트가 자동으로 바뀌지는 않습니다.

이번 디자인은 새 파일 `assets/css/editorial.css`와 `assets/images/influence-wave.webp`가 필요합니다. 빠뜨리지 않도록 배포 ZIP의 압축을 푼 뒤 **그 안의 파일과 폴더 전체를** 저장소 첫 화면(`index.html`, `assets`, `cv`가 보이는 곳)에 올리세요. 기존 파일을 먼저 삭제할 필요는 없습니다. ZIP 자체나 바깥 폴더를 올리면 반영되지 않습니다. 이후 일반 내용 수정은 두 데이터 파일, CV 수정은 PDF 교체로 끝납니다.

### 업로드했는데 옛 화면이 보이면

이번 배포의 `index.html`에는 CSS와 JavaScript 주소 뒤에 `?v=20260911-1`이 붙습니다. 새 HTML을 받은 브라우저가 오래 저장한 디자인 파일을 재사용하지 않도록 하는 버전 표기입니다. `index.html`도 반드시 같이 올려야 효과가 있습니다.

배포 완료 후 [새 버전 확인 주소](https://just-doer.github.io/?v=20260911-1)를 열어 보세요. 그래도 옛 화면이면 시크릿 창으로 확인하거나 강력 새로고침을 하세요. GitHub Pages 반영 대기나 HTML 자체의 캐시까지 즉시 없애는 기능은 아닙니다. 다음 디자인 배포 때는 Codex에게 버전 숫자도 바꿔달라고 요청하세요. 평소 데이터 파일 편집 방법은 그대로이며, 새 내용이 보이지 않으면 강력 새로고침으로 확인할 수 있습니다.

파일별로 올리기 어렵다면 저장소 최상위에서 **Add file → Upload files**를 누르고, 이 `homepage` 폴더 **안의** `index.html`, `assets` 폴더, `cv` 폴더, 안내 파일들을 원래 구조 그대로 끌어다 놓고 저장하세요. `homepage` 폴더 자체를 중첩해서 올리지 마세요. 업로드 방법은 위의 GitHub 공식 업로드 안내에서 확인할 수 있습니다.

1. 이 폴더의 모든 홈페이지 파일을 GitHub 저장소의 기본 브랜치(일반적으로 `main`) 루트에 업로드하고 커밋합니다. 원본 Excel 파일은 제외합니다.
2. GitHub 저장소에서 **Settings**를 엽니다.
3. 왼쪽의 **Pages**를 선택합니다.
4. **Build and deployment**의 **Source**를 **Deploy from a branch**로 선택합니다.
5. Branch에서 `main`과 `/(root)`를 선택하고 **Save**를 누릅니다.
6. 잠시 후 같은 Pages 화면에 표시되는 공개 주소를 엽니다.

`.nojekyll` 파일이 포함되어 있어 GitHub Pages가 이 정적 파일을 그대로 제공합니다. 저장소 이름이 `사용자명.github.io`이면 주소는 보통 `https://사용자명.github.io/`이고, 일반 프로젝트 저장소이면 보통 `https://사용자명.github.io/저장소이름/`입니다.

## 파일 역할

- `index.html`: 화면 구조와 JavaScript 비활성화 시 보이는 안전장치(직접 수정 불필요)
- `assets/css/style.css`: 기본 레이아웃과 숨긴 섹션의 스타일(수정은 Codex에게 요청)
- `assets/css/editorial.css`: 9월 11일 고급형 디자인과 반응형·움직임 스타일(수정은 Codex에게 요청)
- `assets/js/site-data.js`: 이름, 소개, 연구 내용, 화면 문구, 색상 선택, 섹션 표시 여부, 보관된 프로젝트와 강의
- `assets/js/publications.js`: 검증된 논문 목록
- `assets/js/main.js`: 데이터 표시, 정렬, 필터, 안전한 링크와 움직임 처리
- `assets/images/`: 장식용 고양이, 선택적 프로필 사진과 소셜 미리보기 이미지
- `cv/cv.pdf`: 실제 공개용 CV
- `AGENTS.md`: 향후 Codex가 지켜야 할 프로젝트 규칙
- `.nojekyll`: GitHub Pages의 Jekyll 처리를 끄는 빈 파일
