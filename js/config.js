/* ====================================================
   곁에 GYEOTE — 운영 및 콘텐츠 설정
   가격, 연락처, 디자인 컬렉션은 이 파일에서 수정합니다.
   공개 저장소에 고객 정보나 API 비밀 키를 넣지 마세요.
   ==================================================== */

// 01. 가격 / 연락처 / 사업자 정보 / 보험 안내
// promotionActive: true = 오픈가, false = 정상가
// email, kakaoUrl에는 실제 상담 채널을 입력하세요.
const SITE = {
  "promotionActive": true,
  "promotionPrice": 250000,
  "regularPrice": 450000,
  "email": "",
  "kakaoUrl": "",
  "business": {
    "name": "긍지굥",
    "representative": "",
    "registration": "",
    "address": "",
    "phone": "",
    "onlineSales": ""
  },
  "region": "천안·아산 전문 (출장비 0원)",
  "insuranceText": "보증보험 또는 배상책임보험을 통한 책임 관리 체계도 준비하고 있습니다. 가입 완료 후 실제 보장 범위와 한도를 안내합니다."
};

// 02. 추가 유료 옵션 (price는 원 단위, null은 별도 견적)
// 옵션 목록과 예약 예상 견적에 동시에 반영됩니다.
const OPTIONS = [
  {
    "id": "ticket",
    "en": "Custom Meal Ticket",
    "name": "맞춤 식권",
    "price": 40000,
    "desc": "명함 사이즈 · 200매 · 디자인 및 인쇄. 자체 컬렉션 기준, 예식장 사용 가능 여부 사전 확인.",
    "art": "ticket"
  },
  {
    "id": "card",
    "en": "Thank You Card",
    "name": "맞춤 감사 카드",
    "price": 50000,
    "desc": "A6 사이즈 · 100매 · 디자인 및 인쇄 제작 포함.",
    "art": "card"
  },
  {
    "id": "invite",
    "en": "Bespoke Invitation",
    "name": "커스텀 프리미엄 종이 청첩장",
    "price": null,
    "desc": "200매 기준 · 용지, 인쇄 사양 및 후가공 맞춤 상담.",
    "art": "invite"
  },
  {
    "id": "web",
    "en": "Digital Thank You",
    "name": "웹 감사 카드 및 문자 발송",
    "price": 30000,
    "desc": "웹 땡큐카드 제작 및 문자 발송 대행. 기본 발송 인원은 상담 후 안내.",
    "art": "web"
  },
  {
    "id": "mirror",
    "en": "Wedding Mirror",
    "name": "커스텀 웨딩 거울",
    "price": 60000,
    "desc": "시판 거울에 맞춤 시트지 디자인·제작·부착. 소장용, 규격 사전 협의.",
    "art": "mirror"
  },
  {
    "id": "custom",
    "en": "Bespoke Wedding Objects",
    "name": "각종 웨딩 커스텀 디자인",
    "price": null,
    "desc": "웰컴보드, 안내판, 답례품 패키지, 웨딩 소품 등 맞춤 디자인 및 제작.",
    "art": "custom"
  }
];

// 03. 웨딩 포스터 디자인 컬렉션
// image: "./assets/poster-classic.jpg"처럼 사진 경로를 입력하세요.
const COLLECTION = [
  {
    "name": "CLASSIC",
    "className": "",
    "title": "Our Story",
    "sub": "정갈한 세리프 타이포그래피와 클래식한 웨딩 사진.",
    "image": ""
  },
  {
    "name": "EDITORIAL",
    "className": "editorial",
    "title": "The Day",
    "sub": "웨딩 매거진을 연상시키는 편집 디자인.",
    "image": ""
  },
  {
    "name": "SOFT ROMANCE",
    "className": "romance",
    "title": "With You",
    "sub": "부드러운 아이보리와 따뜻한 컬러의 조화.",
    "image": ""
  },
  {
    "name": "MODERN MINIMAL",
    "className": "minimal",
    "title": "Together",
    "sub": "과감한 여백과 절제된 타이포그래피.",
    "image": ""
  },
  {
    "name": "CINEMATIC",
    "className": "cinematic dark",
    "title": "A New Day",
    "sub": "영화 포스터처럼 두 사람의 이야기를 담는 디자인.",
    "image": ""
  },
  {
    "name": "TIMELESS",
    "className": "timeless",
    "title": "Always",
    "sub": "유행을 타지 않는 담백한 컬러와 그리드.",
    "image": ""
  }
];
