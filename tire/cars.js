// 차종별 추천 공기압 (psi, 타이어가 식은 상태 기준)
// spec: [[휠 크기, 앞, 뒤], ...]  /  spec 이 없으면 "운전석 문 옆 스티커 확인" 안내가 나옵니다.
// 스티커로 확인한 차종은 spec 에 숫자만 추가하면 됩니다.
const CARS = [
  { ko: '레이', en: 'Kia Ray' },
  { ko: '캐스퍼', en: 'Hyundai Casper' },
  { ko: 'K3', en: 'Kia K3' },
  { ko: '아반떼', en: 'Hyundai Avante (Elantra)' },
  { ko: '프리우스', en: 'Toyota Prius' },
  { ko: 'K5', en: 'Kia K5', spec: [['16~19"', 35, 35]] },                       // 기아 취급설명서 DL3 2024
  { ko: '쏘나타', en: 'Hyundai Sonata' },
  { ko: 'K8', en: 'Kia K8', spec: [['17"', 35, 35], ['18·19"', 33, 33]] },      // 기아 취급설명서 GL3 2022
  { ko: '캠리', en: 'Toyota Camry' },
  { ko: '그랜저', en: 'Hyundai Grandeur (Azera)', spec: [['18~20"', 33, 33]] },  // 현대 취급설명서 GN7 2026
  { ko: 'G80', en: 'Genesis G80' },
  { ko: 'G90', en: 'Genesis G90' },
  { ko: '니로', en: 'Kia Niro' },
  { ko: '셀토스', en: 'Kia Seltos' },
  { ko: '스포티지', en: 'Kia Sportage' },
  { ko: '투싼', en: 'Hyundai Tucson', spec: [['17~19"', 35, 35]] },              // 현대 취급설명서 NX4 2025
  { ko: '쏘렌토', en: 'Kia Sorento', spec: [['18·20"', 35, 35]] },               // 기아 취급설명서 MQ4 2022
  { ko: '토레스', en: 'KGM Torres' },
  { ko: '콜레오스', en: 'Renault Koleos' },
  { ko: 'RAV4', en: 'Toyota RAV4' },
  { ko: '싼타페', en: 'Hyundai Santa Fe' },
  { ko: '팰리세이드', en: 'Hyundai Palisade', spec: [['18~21"', 36, 36]] },      // 현대 취급설명서 LX3 하이브리드 2026
  { ko: 'GV80', en: 'Genesis GV80' },
  { ko: '카니발', en: 'Kia Carnival' }
];
