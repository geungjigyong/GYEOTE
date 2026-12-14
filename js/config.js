/* ====================================================
   곁에 GYEOTE — 운영 및 콘텐츠 설정
   가격, 연락처, 디자인 컬렉션은 이 파일에서 수정합니다.
   공개 저장소에 고객 정보나 API 비밀 키를 넣지 마세요.
   ==================================================== */

// 01. 가격 / 연락처 / 사업자 정보 / 보험 안내
// promotionActive: true = 오픈가, false = 정상가
// email, kakaoUrl은 공개 상담 채널입니다. 예약 접수 알림 수신자는 Netlify 관리자에서 별도 설정합니다.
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
    "id": "invite",
    "en": "Bespoke Invitation",
    "name": "커스텀 청첩장",
    "price": null,
    "desc": "엽서형·접지형, 봉투, 라벨, 스티커, 용지 및 후가공 맞춤 상담.",
    "art": "invite"
  },
  {
    "id": "ticket",
    "en": "Custom Meal Ticket",
    "name": "연회장 식권",
    "price": null,
    "desc": "신랑측·신부측, 대인·소인, 규격 및 인쇄 맞춤 상담.",
    "art": "ticket"
  },
  {
    "id": "xbanner",
    "en": "Wedding X-Banner",
    "name": "웨딩 X배너",
    "price": null,
    "desc": "맞춤 디자인, 인쇄 및 거치대 상담.",
    "art": "custom"
  },
  {
    "id": "banner",
    "en": "Large Banner",
    "name": "대형 현수막",
    "price": null,
    "desc": "규격, 소재 및 대형 인쇄 맞춤 상담.",
    "art": "custom"
  },
  {
    "id": "map",
    "en": "Wedding Map",
    "name": "맞춤 약도 디자인",
    "price": null,
    "desc": "청첩장 및 모바일용 맞춤 지도 그래픽.",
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
