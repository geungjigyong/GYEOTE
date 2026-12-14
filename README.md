# 곁에 GYEOTE — HTML5 구조 정리본 (V3)

기존 V2 홈페이지의 카피, 디자인, 18개 콘텐츠 섹션 및 동작을 유지하면서 직접 편집하기 쉬운 구조로 정리했습니다. 순수 HTML, CSS, JavaScript를 사용하며 npm, 프레임워크, 빌드 명령이 필요하지 않습니다.

## 1. 파일 구조

```text
GYEOTE/
├── index.html          # 화면 구성, 제목, 설명, FAQ, 대여 소품
├── css/
│   └── style.css       # 색상, 폰트, 크기, 여백, 레이아웃, 모바일
├── js/
│   ├── config.js       # 가격, 프로모션, 연락처, 디자인 컬렉션
│   └── main.js         # 메뉴, 팝업, 견적 계산, 문의 기능
├── assets/
│   ├── hero-fallback.svg # 임시 웨딩 일러스트 (원격 사진 실패 시 표시)
│   └── README.txt
├── .gitignore          # 맥 시스템 파일, 환경 변수 제외
├── .nojekyll
└── README.md
```

## 2. 기존 GitHub 저장소에 업데이트하기 (VS Code)

1. 기존에 GitHub에서 복제한 `GYEOTE` 폴더를 사용합니다. 새로 복제하거나 저장소를 다시 만들 필요 없습니다.
2. **기존 코드와 최근 직접 수정한 내용은 먼저 백업하거나 커밋합니다.** 이번 ZIP은 제공했던 V2 원본 기준이며, 그 이후 컴퓨터에서 수정한 내용은 포함되어 있지 않습니다.
3. ZIP을 압축 해제하고, `index.html`, `css`, `js`, `assets`, `README.md`, `.gitignore`, `.nojekyll`을 기존 GYEOTE 폴더 안에 복사합니다. 기존 `index.html`은 교체하고 `assets`는 폴더를 병합해 사용하세요. 기존에 추가한 사진 등은 삭제하지 마세요.
4. 기존 GYEOTE 폴더 안의 숨김 `.git` 폴더는 절대 삭제하거나 덮어쓰지 마세요. 이 폴더에 GitHub 연결 정보와 버전 기록이 있습니다. ZIP에는 `.git`이 포함되어 있지 않습니다.
5. VS Code에서 `index.html` 우클릭 → Open with Live Server로 미리보기합니다. CSS·JS가 같은 경로에 있어야 정상적으로 작동합니다.
6. 소스 제어 → 변경 내용을 확인 → 필요한 파일 스테이징(+) → 메시지 `HTML5 구조 정리` 입력 → 커밋 → 변경 내용 동기화.
7. 기존 GitHub 저장소의 main 브랜치에 푸시되면, 연동된 Netlify에서 자동 배포가 진행됩니다. Netlify에서 Published인지 확인합니다. 기존 Netlify 설정 변경은 필요 없습니다.

맥 Finder에서 숨김 파일을 확인하려면 Command + Shift + . 를 누르세요. `.DS_Store`가 이미 Git에 추적되고 있다면 `.gitignore`만으로는 제외되지 않습니다. 필요하면 VS Code 터미널에서 `git rm --cached --ignore-unmatch .DS_Store`를 한 번 실행한 뒤 커밋하면 됩니다. 로컬 파일은 삭제되지 않습니다.

## 3. 무엇을 어디서 수정하나요?

| 수정 항목 | 파일 | 검색 키워드 |
|---|---|---|
| 메인 헤드라인 및 소개 | index.html | `id="hero"` |
| 대표 부부 소개 | index.html | `id="about"` |
| 핵심 경쟁력 | index.html | `id="why"` |
| 보안 | index.html | `id="service"` |
| 7단계 관리 | index.html | `id="security-process"` |
| 2CAM | index.html | `id="live-recording"` |
| 인수인계 | index.html | `id="handover"` |
| 운영 일정 | index.html | `id="wedding-timeline"` |
| 정산 리포트 | index.html | `id="report"` |
| 포스터 안내 | index.html | `id="gallery"` |
| 대여 소품 내용 | index.html | `id="objects"` |
| 기본 상품 상세 | index.html | `id="pricing"` |
| 디자인 추가 옵션 안내 | index.html | `id="design"` |
| 예약 절차 | index.html | `id="process"` |
| FAQ 질문/답변 | index.html | `id="faq"` |
| 문의 양식 | index.html | `id="reservation"` |
| 브랜드 색상 | css/style.css | `:root` |
| 폰트 및 기본 글자 크기 | css/style.css | `body` |
| 메인 화면 크기, 여백 | css/style.css | `.hero`, `.hero-copy`, `.hero h1` |
| 모바일 디자인 | css/style.css | `@media` |
| 가격, 프로모션 | js/config.js | `SITE` |
| 이메일, 카카오톡, 사업자 정보 | js/config.js | `SITE` |
| 추가 상품명과 가격 | js/config.js | `OPTIONS` |
| 포스터 디자인 컬렉션 | js/config.js | `COLLECTION` |

HTML에는 18개 섹션 앞에 한글 번호와 주석을 추가했습니다. `main.js`는 일반적인 문구 수정 때 건드릴 필요가 없습니다.

## 4. 자주 하는 수정 예시

### 메인 헤드라인 수정 — index.html

`hero-title`을 검색하면 나오는 h1 태그 안의 텍스트만 변경합니다. `<br>`은 줄바꿈, `<em>`은 강조입니다.

```html
<h1 id="hero-title">가장 중요한 날,<br>당신의 <em>곁에</em><br>있어줄게요.</h1>
```

### 메인 색상 변경 — css/style.css

파일 상단의 CSS 변수에서 값을 바꿉니다.

```css
:root {
  --paper: #fcfaf8;
  --pink: #f0e5e3;
  --rose: #806165;
  --ink: #322f2e;
  /* 나머지 변수는 기존 파일에서 유지 */
}
```

### 가격과 연락처 수정 — js/config.js

`SITE`에서 `promotionActive`가 true면 오픈가, false면 정상가를 표시합니다. `promotionPrice`, `regularPrice`를 변경하면 표시 가격과 견적이 함께 갱신됩니다. `email`, `kakaoUrl`에는 실제 상담 채널을 입력하세요. 금액은 쉼표 없이 숫자로 입력하세요. 옵션 가격은 `OPTIONS`에서 수정합니다. `null`은 별도 견적입니다. 보험 안내는 가입 완료 후 실제 보장 범위에 맞춰 `SITE.insuranceText`와 index.html의 WHY, FAQ 문구를 함께 수정합니다.

### 메인 사진 교체 — index.html

사진을 `assets/hero.jpg`로 저장하고 `hero-photo`를 검색해 해당 img의 src만 `./assets/hero.jpg`로 변경합니다. 기존 `onerror` 속성 등은 유지해 주세요. 현재 이미지는 임시 웨딩 이미지이며 실제 고객 사진이 아닙니다.

대표 부부 사진은 `about-art` 영역에 실제 사진 `<img src="./assets/owners.jpg" alt="곁에 대표 부부">`를 넣고 디자인에 맞게 스타일을 조정합니다. 포스터 컬렉션 사진은 `js/config.js`의 각 `image` 값에 `./assets/poster-classic.jpg` 같은 경로를 입력합니다. 대여 소품 이미지와 문구는 index.html의 `objects-grid` 영역에서 수정합니다.

### FAQ 수정 — index.html

`id="faq"`를 검색합니다. 질문은 `summary`, 답변은 `p`에 들어 있습니다. 새로운 질문은 기존 `details` 블록을 복사하여 추가하면 됩니다.

## 5. 현재 구현 범위 / 공개 전 확인

- 예약 폼은 브라우저에서 견적 및 문의 문구를 생성합니다. 자체 서버, 예약 캘린더, 관리자 페이지, 전자계약, 자동 접수 또는 결제는 포함되지 않았습니다. 상담 채널 입력 후 고객이 직접 전송할 수 있습니다.
- 공개 전 실제 대표 사진, 소품과 디자인 포트폴리오, 사업자 정보, 문의 채널, 보험 보장 범위, 프로모션 조건, 세금·환불·예약 규정, 개인정보 처리 및 영상 운영 기준을 확정하세요.
- 기존 V2 이미지 및 폰트 외부 참조를 유지합니다. 메인 임시 사진은 Unsplash (Brooke Balentine; https://unsplash.com/photos/a-bride-and-groom-standing-together-on-their-wedding-day-5qWstwdincg), 폰트는 Google Fonts입니다. 외부 접속 실패 시 로컬 SVG와 시스템 글꼴로 대체됩니다.
- 공개 GitHub 저장소에 실제 고객의 연락처, 정산 장부, 비밀번호 또는 API 비밀 키를 넣지 마세요.
- 브라우저 검증: 외부 네트워크 없이 HTML과 분리 파일을 브라우저에 로드하여 1440px/390px 화면을 V2와 비교했고, 섹션 높이와 가로 넘침, 메뉴, FAQ, 포스터 팝업, 견적 계산 및 문의 문구 생성 기능을 확인했습니다. 실제 Netlify 배포 및 외부 이미지/폰트/상담 채널 연결은 사용자 환경에서 확인해야 합니다.
