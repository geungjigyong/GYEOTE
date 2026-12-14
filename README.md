# 곁에 GYEOTE — 홈페이지

정적 홈페이지입니다. index.html 한 파일에 HTML, CSS, JavaScript가 모두 포함되어 있습니다. 별도 설치나 빌드 없이 브라우저에서 열 수 있습니다.

## GitHub Pages 게시
1. GitHub에서 새 공개 저장소(예: `gyeote`)를 생성합니다.
2. 압축 파일을 풀고 `index.html`, `README.md`, `.nojekyll` 및 `assets` 폴더를 저장소 루트에 올립니다. 폴더 전체를 한 번 더 감싸서 올리지 마세요.
3. 저장소 Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, 폴더: /(root) → Save.
4. Pages 설정 화면에 표시되는 실제 주소로 접속합니다. 일반적으로 `https://사용자명.github.io/저장소명/` 형식입니다.
5. GitHub Pages는 정적 사이트 호스팅이며 사용 약관에서 온라인 사업/전자상거래 목적 사용을 제한할 수 있으므로 상업 홈페이지는 Pages 사용 조건을 확인하고, 필요하면 Netlify 등 상업적 사용이 허용되는 호스팅을 선택하세요.

## 직접 수정하는 방법
- `index.html`을 VS Code 또는 일반 텍스트 편집기로 열고 저장한 다음 브라우저 새로고침.
- 가격 / 프로모션 / 사업자 정보 / 이메일 / 카카오톡: 파일 하단 `const SITE` 수정.
- 유료 옵션 및 가격: `const OPTIONS` 수정. 카드와 견적 계산에 같이 반영됩니다.
- 디자인 컬렉션: `const COLLECTION` 수정. `image`에 `./assets/파일명.jpg` 입력.
- 무료 대여 소품: `const OBJECTS` 수정.
- FAQ: `const FAQ` 수정.
- 색상: 상단 CSS `:root`의 `--paper`, `--pink`, `--rose-dark` 등 수정.
- 문구: HTML의 `SECTION` 주석 및 각 `id`로 찾기.
- 대표 사진: `about-art` 영역을 본인 사진 `<img src="./assets/owners.jpg" alt="곁에 대표 부부">`로 교체.
- 메인 사진: `.hero-photo`의 `src`를 `./assets/hero.jpg`로 교체. 스톡 사진은 웨딩 무드 예시이며 실제 고객 예식이 아닙니다.
- 제품 사진: `object-visual` 또는 `option-visual`에 본인 사진을 넣고 CSS 조정. 현재 SVG/CSS 그래픽은 예시입니다.

## 문의 기능
현재 폼은 브라우저에서 예상 견적과 문의 문구를 생성하고 복사합니다. 자체 서버, 실제 캘린더, 관리자, 전자계약, 결제 기능은 포함하지 않았습니다. `SITE.email` 또는 `SITE.kakaoUrl`에 실제 값을 입력하면 사용자가 직접 이메일/카카오톡으로 문의할 수 있습니다. 자동 전송, 실제 예약 확정은 구현되지 않았습니다. 고객의 개인정보나 API 비밀 키를 공개 저장소에 넣지 마세요.

## 공개 전 확인 사항
- 실제 대표 사진, 소품, 디자인 포트폴리오로 예시 교체
- 브랜드 상표 및 도메인 중복 확인
- 보험 실제 가입 여부 및 위탁 현금 보장 범위 확인 후 문구 수정
- 사업자 정보, VAT, 프로모션 조건, 출장비, 최대 접수 규모, 정산 리포트 전달 기한, 사진 제출/수정 기준, 문자 발송 한도 및 거울 규격 확정
- 이용약관, 개인정보처리방침, 취소·환불 규정 확정 (현재 안내 초안은 법적 문서 완성본이 아님)
- 예식장 포스터 설치 허가, 영상 개인정보 고지 및 열람 제한, 삭제 정책 마련
- 실제 접수/인계/설치 모의 운영으로 3시간 기준 검증

## 외부 자원
메인 임시 사진: Brooke Balentine / Unsplash — https://unsplash.com/photos/a-bride-and-groom-standing-together-on-their-wedding-day-5qWstwdincg (원격 접속 실패 시 내장 SVG 일러스트 표시). 이미지 사용 전 이용 조건을 확인하고 실제 작업 이미지로 교체 권장. 폰트: Google Fonts (Noto Sans KR, Noto Serif KR, Cormorant Garamond); 접속 실패 시 시스템 폰트.


## v2 브랜드 스토리 개편
- 첫 화면과 ABOUT에 실제 부부의 결혼 준비 경험을 중심으로 카피 수정.
- 천안·아산 출장비 0원, 소수정예 예약, 대표 부부 전담, 긍지굥 디자인 역량 강조.
- 보험은 가입 전 문구입니다. 가입 완료 및 약관 확인 후 `SITE.insuranceText`와 WHY/FAQ의 관련 문구를 변경하세요.
- 추가 선택 옵션, 시간 초과 및 타지역 등은 계약 전 고지하세요.
