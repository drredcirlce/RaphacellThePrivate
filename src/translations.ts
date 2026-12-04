// Multilingual translation dictionary for RaphaCell The Private
// Languages: 'ko' (Korean), 'ja' (Japanese), 'en' (English)

export type Language = 'ko' | 'ja' | 'en';

export interface TranslationSchema {
  nav: {
    authority: string;
    technology: string;
    programs: string;
    globalLoop: string;
    clinicalCases: string;
    vipReservation: string;
    mhlwBadge: string;
    ctaBtn: string;
    mobileCta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    stat4Label: string;
  };
  authority: {
    pill: string;
    title: string;
    desc: string;
    doc1Badge: string;
    doc1Name: string;
    doc1Title: string;
    doc1Quote: string;
    doc1Points: string[];
    doc1FieldLabel: string;
    doc1FieldValue: string;
    doc2Badge: string;
    doc2Name: string;
    doc2Title: string;
    doc2Quote: string;
    doc2Points: string[];
    doc2FieldLabel: string;
    doc2FieldValue: string;
    doc3Badge: string;
    doc3Name: string;
    doc3Title: string;
    doc3Quote: string;
    doc3Points: string[];
    doc3FieldLabel: string;
    doc3FieldValue: string;
    dualGateTitle: string;
    dualGateDesc: string;
    gate1Badge: string;
    gate2Badge: string;
  };
  technology: {
    pill: string;
    title: string;
    titleHighlight: string;
    desc: string;
    feat1Title: string;
    feat1Desc: string;
    feat2Title: string;
    feat2Desc: string;
    feat3Title: string;
    feat3Desc: string;
    leftBadge: string;
    leftTitle: string;
    leftSubtitle: string;
    leftPoint1Title: string;
    leftPoint1Desc: string;
    leftPoint2Title: string;
    leftPoint2Desc: string;
    leftPoint3Title: string;
    leftPoint3Desc: string;
    rightTitle: string;
    rightSubtitle: string;
    rightPoint1Title: string;
    rightPoint1Desc: string;
    rightPoint2Title: string;
    rightPoint2Desc: string;
    rightPoint3Title: string;
    rightPoint3Desc: string;
    timelineTitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
  };
  programs: {
    pill: string;
    title: string;
    desc: string;
    cardDetailBtn: string;
    card1Badge: string;
    card1Type: string;
    card1Title: string;
    card1Desc: string;
    card2Badge: string;
    card2Type: string;
    card2Title: string;
    card2Desc: string;
    card3Badge: string;
    card3Type: string;
    card3Title: string;
    card3Desc: string;
  };
  globalLoop: {
    pill: string;
    title: string;
    desc: string;
    step1Tag: string;
    step1Title: string;
    step1Desc: string;
    step1Meta: string;
    step2Tag: string;
    step2Title: string;
    step2Desc: string;
    step2Meta: string;
    step3Tag: string;
    step3Title: string;
    step3Desc: string;
    step3Meta: string;
    step4Tag: string;
    step4Title: string;
    step4Desc: string;
    step4Meta: string;
  };
  clinicalCases: {
    pill: string;
    title: string;
    desc: string;
    tab1: string;
    tab2: string;
    tab3: string;
    case1Tag: string;
    case1Title: string;
    case1Subtitle: string;
    case1Badge: string;
    case1Metric1Label: string;
    case1Metric1Note: string;
    case1Metric2Label: string;
    case1Metric2Note: string;
    case1Metric3Label: string;
    case1Metric3Note: string;
    case2Tag: string;
    case2Title: string;
    case2Subtitle: string;
    case2Badge: string;
    case2Metric1Label: string;
    case2Metric1Note: string;
    case2Metric2Label: string;
    case2Metric2Note: string;
    case2Metric3Label: string;
    case2Metric3Note: string;
    case3Tag: string;
    case3Title: string;
    case3Subtitle: string;
    case3Badge: string;
    case3Metric1Label: string;
    case3Metric1Note: string;
    case3Metric2Label: string;
    case3Metric2Note: string;
    case3Metric3Label: string;
    case3Metric3Note: string;
  };
  reservation: {
    pill: string;
    title: string;
    desc: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    programLabel: string;
    programPlaceholder: string;
    programOpt1: string;
    programOpt2: string;
    programOpt3: string;
    programOpt4: string;
    programOpt5?: string;
    programOpt6?: string;
    dateLabel: string;
    timeLabel: string;
    timeOpt1: string;
    timeOpt2: string;
    timeOpt3: string;
    timeOpt4: string;
    notesLabel: string;
    notesPlaceholder: string;
    privacyLabel: string;
    submitBtn: string;
  };
  modal: {
    authLabel: string;
    biomarkerHeader: string;
    improvementHeader: string;
    protocolHeader: string;
    reserveBtn: string;
    closeBtn: string;
    confirmTitle: string;
    confirmSubtitle: string;
    confirmBadge: string;
    codeLabel: string;
    copyBtn: string;
    copiedBtn: string;
    nameRow: string;
    phoneRow: string;
    programRow: string;
    doneBtn: string;
  };
  footer: {
    brandTitle: string;
    brandSub: string;
    privacy: string;
    medicalLaw: string;
    mhlwCheck: string;
    rights: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  ko: {
    nav: {
      authority: "의료진/권위",
      technology: "세포배양기술",
      programs: "치료 프로그램",
      globalLoop: "한일연계프로그램",
      clinicalCases: "임상 증례",
      vipReservation: "VIP 상담",
      mhlwBadge: "일본 후생노동성 제2종 신고·수리",
      ctaBtn: "1:1 프라이빗 상담",
      mobileCta: "VIP 1:1 비공개 상담 신청"
    },
    hero: {
      badge: "일본 후생노동성 제2종 신고·수리 텐진 홀리스틱 뷰티 클리닉 파트너십",
      titleLine1: "단 4시간, 96% 이상 생세포의 기적 —",
      titleLine2: "한·일 최고 권위가 보증하는 VVIP 재생의학",
      subtitle: "동결로 인한 세포 손실 없이, AS Medical Support CPC를 통해 살아있는 96% 이상 신선 생세포를 당일 정밀 투여합니다. 대한줄기세포치료학회장 김응석 원장의 1:1 사전 정밀 스크리닝 듀얼 게이트 시스템.",
      primaryCta: "VIP 1:1 비공개 상담 신청",
      secondaryCta: "세포배양기술",
      stat1Label: "생세포 생존율 (무동결 3D)",
      stat2Label: "후생노동성 제2종 신고·수리",
      stat3Label: "한·일 2중 정밀 사전 스크리닝",
      stat4Label: "CPC 글로벌 세포가공 배양 파트너"
    },
    authority: {
      pill: "Academic & Clinical Authority",
      title: "한일 재생의료 원스톱 라인업",
      desc: "대한줄기세포치료학회 회장 김응석 원장의 1:1 사전 정밀 스크리닝과 일본 후생노동성 신고·수리 텐진 홀리스틱 뷰티 클리닉의 완벽한 융합.",
      doc1Badge: "한국 사전 총괄의",
      doc1Name: "김응석 원장 (Dr. Kim Eung-seok)",
      doc1Title: "내과 전문의 · 대한줄기세포치료학회 회장",
      doc1Quote: '"1:1 Pre-screening Dual-Gate System 창안"',
      doc1Points: [
        "대한줄기세포치료학회 회장 (현직)",
        "내과 전문의로서 대사·심혈관·자가면역 바이오마커 1:1 사전 정밀 스크리닝",
        "환자별 최적 세포 투여량 및 표적 경로 사전 맞춤 설계",
        "시술 후 1·3·6개월 바이오마커 추적 분석 리포트 전담"
      ],
      doc1FieldLabel: "전문 분과",
      doc1FieldValue: "내과 / 줄기세포재생의학",
      doc2Badge: "일본 현지 시술 클리닉",
      doc2Name: "텐진 홀리스틱 뷰티 클리닉",
      doc2Title: "후쿠오카 텐진 · 세포채취 및 배양세포시술 재생의료기관",
      doc2Quote: "후생노동성 계획: 당뇨(PB7230009)·간(PB7200020)·통증(PB7230008)·피부(PB7210002)·NK(PC7220013)",
      doc2Points: [
        "일본 후생노동성 제2종(줄기세포·섬유아세포)·제3종(NK세포) 신고·수리",
        "사전 진단·환자 관리 및 세포채취·투여 전담",
        "세포채취(1차방문) 후 배양일정 및 시술일정 안내 후 2차 방문 시술",
        "전문 배양 연계: 줄기세포(AS메디컬)·NK세포(메디넷)·섬유아세포(셀뱅크)"
      ],
      doc2FieldLabel: "핵심 역할",
      doc2FieldValue: "세포채취·투여 (후쿠오카 텐진)",
      doc3Badge: "공식 CPC 배양 파트너",
      doc3Name: "AS Medical Support CPC",
      doc3Title: "일본 후생노동성 특정세포가공물 제조허가 시설",
      doc3Quote: "특허 기술: 고순도 생세포 추출법",
      doc3Points: [
        "96% 이상 평균 생세포 생존율 공인 FACS 계측 보증",
        "Class 100 무균 클린룸 GMP 배양 시설 완비",
        "동결제(DMSO) 없는 100% 신선 생세포 즉각 분리 공정",
        "국제 표준 ISO 14644-1 인증 세포 가공 센터"
      ],
      doc3FieldLabel: "품질 기준",
      doc3FieldValue: "GMP Class 100 / ISO 5",
      dualGateTitle: "김응석 회장의 1:1 Pre-screening 듀얼 게이트(Dual-Gate) 시스템이란?",
      dualGateDesc: "무분별한 시술을 지양하고, [Gate 1] 한국 내과 정밀 혈액·면역 스크리닝을 통해 시술 적합성을 엄격히 판정 후 [Gate 2] 일본 텐진 클리닉에서 1:1 맞춤 프로토콜로 안전하게 시술하는 국내 유일의 최고 안전 검증 체계입니다.",
      gate1Badge: "Gate 1: 서울 정밀 내과 스크리닝",
      gate2Badge: "Gate 2: 일본 텐진 96% 이상 생세포 시술"
    },
    technology: {
      pill: "AS Medical Support CPC Bio-Technology",
      title: "왜 동결 세포가 아닌 ",
      titleHighlight: "96% 이상 신선 생세포",
      desc: "AS Medical Support CPC의 고순도 무손상 추출 공정으로 세포 파괴와 화학 동결제(DMSO) 손상을 완전히 극복했습니다.",
      feat1Title: "고순도 무손상 세포 분리 기술",
      feat1Desc: "원심분리의 물리적 전단 응력으로 인한 세포 파괴를 방지하고, 고활성 미분화 줄기세포만을 온전하게 분리합니다.",
      feat2Title: "96% 이상 공인 생존율 (FACS 검증)",
      feat2Desc: "영하 196도로 얼리지 않고 4시간 이내 즉시 환자에게 투여하여 미토콘드리아 호흡 활성 및 텔로미어 손상을 원천적으로 보존합니다.",
      feat3Title: "파라크라인 성장인자 3.8배",
      feat3Desc: "살아있는 신선 생세포가 혈관 및 타겟 조직에 도달하는 즉시 고농도 재생 인자(VEGF, HGF, IGF-1)를 분비하여 빠른 자가 치유를 유도합니다.",
      leftBadge: "RPC 프리미엄 표준",
      leftTitle: "AS Medical 96% 이상 신선 생세포",
      leftSubtitle: "고순도 분리 & 4시간 무동결 다이렉트 이식",
      leftPoint1Title: "평균 세포 생존율 96% 이상 보존",
      leftPoint1Desc: "추출 직후 무동결 상태로 배양하여 세포막 파열 및 미토콘드리아 손상 0%",
      leftPoint2Title: "화학 동결제 (DMSO) 100% 무사용",
      leftPoint2Desc: "독성 보존제 노출이 없어 혈관 내 주입 시 염증, 오한 및 부작용 원천 배제",
      leftPoint3Title: "첨단 고순도 정제로 SVF 순도 극대화",
      leftPoint3Desc: "혈구 불순물을 완벽히 정제하여 고활성 줄기세포 밀도 3.2배 향상",
      rightTitle: "일반 시중 동결 보존 줄기세포",
      rightSubtitle: "질소탱크 보존 후 해동 방식",
      rightPoint1Title: "해동 시 생존율 40~60%로 급감",
      rightPoint1Desc: "동결-해동 충격으로 인한 세포막 파괴 및 유전체 미세 변성 위험",
      rightPoint2Title: "화학 동결제 (DMSO) 잔류 가능성",
      rightPoint2Desc: "세포 세척 과정에서도 미량 잔류하여 혈관 수축 및 피로 유발 가능",
      rightPoint3Title: "세포 활성도 및 분화력 현저한 저하",
      rightPoint3Desc: "체내 투여 후 70% 이상의 세포가 타겟 장기에 도달 전 대식세포에 의해 소멸",
      timelineTitle: "단 4시간 무동결 원스톱 프로세스 (4-Hour Live Protocol)",
      step1Title: "최소 침습 추출",
      step1Desc: "텐진 클리닉 전담 집도의가 15분 내 고품질 자가 지방 안전 채취",
      step2Title: "초정밀 고순도 분리",
      step2Desc: "AS Medical CPC 무균 클린룸에서 SVF 및 생세포 손상 없이 분리",
      step3Title: "96% 이상 활성화 검증",
      step3Desc: "유세포 분석기(FACS)를 통해 실시간 생존율 96% 이상 즉시 확인",
      step4Title: "표적 정밀 투여",
      step4Desc: "정맥 및 국소 타겟 부위로 100% 신선 생세포 즉각 주입 및 회복"
    },
    programs: {
      pill: "MHLW Authorized Programs",
      title: "자가세포 배양 재생치료프로그램",
      desc: "",
      cardDetailBtn: "상세 바이오마커 데이터 보기",
      card1Badge: "신고·수리 PB7230009 / PB7200020 / PB7230008",
      card1Type: "제2종 재생의료",
      card1Title: "대사질환 당뇨·간기능 재생",
      card1Desc: "인슐린 저항성 개선, 비알코올성 지방간(NAFLD) 및 간경변 수치 정상화, 췌장 베타세포 회복.",
      card2Badge: "신고·수리 PB7210002",
      card2Type: "제3종 재생의료",
      card2Title: "진피 줄기세포 피부 안티에이징",
      card2Desc: "자가 진피 섬유아세포 재건, 콜라겐 3중 밀도 복원, 깊은 주름 및 노화 피부 장벽의 근본적 재생.",
      card3Badge: "신고·수리 PC7220013",
      card3Type: "제3종 재생의료",
      card3Title: "초고활성 NK 면역세포 치료",
      card3Desc: "자가 NK세포 20억~50억 개 2주 무균 고순도 대량 증식, 암세포 및 변이세포 살상능 8배 극대화."
    },
    globalLoop: {
      pill: "Global VIP Concierge Loop",
      title: "서울-후쿠오카 텐진 원스톱 프리미엄 루프",
      desc: "한국 김응석 원장의 사전 정밀 문진부터 일본 텐진 홀리스틱 클리닉 시술, 귀국 후 사후 모니터링까지 전 일정을 완벽히 동행합니다.",
      step1Tag: "STEP 01 (SEOUL)",
      step1Title: "김응석 원장 1:1 사전 문진",
      step1Desc: "혈액 바이오마커 분석 및 내과적 스크리닝을 통한 최적 시술 적합성 판정.",
      step1Meta: "서울 VIP 상담실 (1~2시간)",
      step2Tag: "STEP 02 (VIP TRANSIT)",
      step2Title: "패스트트랙 & 전담 의전",
      step2Desc: "후쿠오카 공항 직결 VIP 리무진 픽업 및 전담 한국인 의료 통역관 1:1 에스코트.",
      step2Meta: "후쿠오카 텐진 클리닉 직행",
      step3Tag: "STEP 03 (TENJIN CLINIC)",
      step3Title: "96% 이상 생세포 당일 시술",
      step3Desc: "AS Medical CPC 3D 분리 96% 이상 생세포를 무동결 상태로 4시간 내 표적 투여.",
      step3Meta: "당일 4시간 내 완료 & 당일 회복",
      step4Tag: "STEP 04 (SEOUL FOLLOW-UP)",
      step4Title: "정기 바이오마커 추적 리포트",
      step4Desc: "귀국 후 1개월, 3개월, 6개월 주기적 혈액 및 세포 활성도 개선 리포트 전담 발행.",
      step4Meta: "김응석 회장 전담 사후 케어"
    },
    clinicalCases: {
      pill: "Evidence-Based Clinical Records",
      title: "실제 환자 임상 증례 및 바이오마커 개선 데이터",
      desc: "추측이 아닌 객관적인 혈액 및 조직 바이오마커 수치로 증명된 RaphaCell The Private의 독보적 치료 결과입니다.",
      tab1: "증례 1: 중증 당뇨 & 간기능",
      tab2: "증례 2: 안면 진피 노화 복원",
      tab3: "증례 3: 초고활성 NK 면역재건",
      case1Tag: "CASE RECORD #M-2025-081",
      case1Title: "58세 남성 | 10년 난치성 제2형 당뇨 및 지방간염",
      case1Subtitle: "인슐린 저항성 극복 및 간기능 정상화를 위한 자가 생세포 1억 2천만 개 표적 투여",
      case1Badge: "치료 12주 후 인슐린 주사제 및 약물 70% 감축",
      case1Metric1Label: "HbA1c (당화혈색소)",
      case1Metric1Note: "정상 범위(5.7% 미만) 근접 도달",
      case1Metric2Label: "AST / ALT (간 손상 지표)",
      case1Metric2Note: "완전 정상 수치 회복 (지방간염 소실)",
      case1Metric3Label: "HOMA-IR (인슐린 저항성)",
      case1Metric3Note: "췌장 인슐린 민감도 62% 개선",
      case2Tag: "CASE RECORD #D-2025-114",
      case2Title: "47세 여성 | 급격한 안면 탄력 상실 및 심부 진피 위축",
      case2Subtitle: "자가 섬유아세포 및 미분화 생세포 안면 전층 3D 정밀 멀티레이어 주입",
      case2Badge: "초음파 진피 두께 42% 증가 확인",
      case2Metric1Label: "초음파 진피 치밀도 (Density)",
      case2Metric1Note: "콜라겐·엘라스틴 기질층 완벽 복원",
      case2Metric2Label: "VAS 시각통증/탄력 지수",
      case2Metric2Note: "환자 주관적 탄력 만족도 최상위",
      case2Metric3Label: "경피 수분 손실도 (TEWL)",
      case2Metric3Note: "피부 장벽 보습력 59% 강화",
      case3Tag: "CASE RECORD #NK-2025-209",
      case3Title: "62세 남성 | 만성 면역 저하증 및 잦은 감염·만성 피로",
      case3Subtitle: "자가 NK세포 38억 개 2주 초고활성 배양 후 정맥 전신 림프순환 투여",
      case3Badge: "NK 활성도 정상치 대비 3.5배 상회",
      case3Metric1Label: "NK세포 활성도 (NK Activity)",
      case3Metric1Note: "면역 살상 활성도 10.4배 극대화",
      case3Metric2Label: "IFN-γ (인터페론 감마) 분비",
      case3Metric2Note: "전신 면역 방어체계 즉각 가동",
      case3Metric3Label: "만성 피로도 지수 (FAS)",
      case3Metric3Note: "신체 활력도 및 수면의 질 80% 향상"
    },
    reservation: {
      pill: "Private VIP Reservation",
      title: "VIP 1:1 비공개 프라이빗 상담 예약",
      desc: "모든 정보는 철저한 의료법 및 개인정보보호 규정에 따라 100% 암호화되어 김응석 회장 전담 의료팀에게만 안전하게 전달됩니다.",
      nameLabel: "성함 (Name)",
      namePlaceholder: "홍길동 (또는 영문 실명)",
      phoneLabel: "연락처 (Mobile Phone)",
      programLabel: "희망 치료 프로그램",
      programPlaceholder: "상담을 희망하시는 프로그램을 선택해주세요",
      programOpt1: "자가지방 배양줄기세포 — 당뇨병 재생 프로그램 (신고·수리 PB7230009 / AS메디컬 배양)",
      programOpt2: "자가지방 배양줄기세포 — 간장애(지방간·간경변) 재생 프로그램 (신고·수리 PB7200020 / AS메디컬 배양)",
      programOpt3: "자가지방 배양줄기세포 — 만성통증(관절·척추) 재생 프로그램 (신고·수리 PB7230008 / AS메디컬 배양)",
      programOpt4: "자가진피 섬유아세포 — 피부 재생(섬유아세포) 프로그램 (신고·수리 PB7210002 / 셀뱅크 배양)",
      programOpt5: "자가 NK세포 — 암 NK세포 면역치료 (신고·수리 PC7220013 / 메디넷 배양)",
      programOpt6: "VVIP 복합 전신 줄기세포 & NK 통합 재생 패키지",
      dateLabel: "희망 사전 상담 일자",
      timeLabel: "희망 시간대",
      timeOpt1: "오전 10:00 - 서울 VIP 프라이빗 룸",
      timeOpt2: "오후 02:00 - 서울 VIP 프라이빗 룸",
      timeOpt3: "오후 04:00 - 서울 VIP 프라이빗 룸",
      timeOpt4: "오후 06:30 - 야간 비공개 VVIP 세션",
      notesLabel: "현재 건강 상태 및 주요 병력 (선택)",
      notesPlaceholder: "현재 진단받으신 질환(당뇨, 간기능 이상, 면역 저하 등), 복용 약물, 또는 원하시는 치료 목표를 남겨주시면 김응석 회장 전담팀이 1:1 사전 정밀 분석 자료를 준비합니다.",
      privacyLabel: "[필수] 개인정보 수집 및 VIP 전담 의료 컨시어지 상담 안내를 위한 이용에 동의합니다. (수집 항목: 성명, 연락처, 희망 상담 일정. 수집 목적: 1:1 맞춤 의료 상담 및 일정 조율)",
      submitBtn: "VIP 1:1 비공개 상담 신청 완료하기"
    },
    modal: {
      authLabel: "MHLW Official Authorized",
      biomarkerHeader: "주요 임상 바이오마커 (Biomarkers)",
      improvementHeader: "임상 개선 수치",
      protocolHeader: "세부 시술 프로토콜 및 특징",
      reserveBtn: "이 프로그램으로 상담 예약",
      closeBtn: "닫기",
      confirmTitle: "상담 예약이 접수되었습니다",
      confirmSubtitle: "김응석 회장 전담 VIP 의전 매니저가 기재해주신 연락처로 2시간 이내에 개별 유선 연락을 드립니다.",
      confirmBadge: "VIP RESERVATION CONFIRMED",
      codeLabel: "VIP 예약 고유 코드",
      copyBtn: "코드 복사",
      copiedBtn: "복사 완료!",
      nameRow: "신청자 성함",
      phoneRow: "예약 연락처",
      programRow: "선택 프로그램",
      doneBtn: "확인 완료"
    },
    footer: {
      brandTitle: "RaphaCell The Private (Regenerative Precision Medicine)",
      brandSub: "후생노동성 신고·수리 텐진 HBC (사전 진단·환자 관리 & 지방 채취·투여) | AS메디컬·메디넷·셀뱅크 제휴",
      privacy: "개인정보처리방침",
      medicalLaw: "의료법 준수고지",
      mhlwCheck: "후생노동성 신고·수리 계획번호 조회",
      rights: "© 2026 RaphaCell The Private. All rights reserved.",
      disclaimer: "본 웹사이트의 임상 데이터 및 신고·수리 계획번호는 일본 후생노동성 재생의료 제공계획 수리 결과에 기반합니다. [수리번호] 당뇨병(PB7230009)·간장애(PB7200020)·만성통증(PB7230008) — 지방줄기세포 제2종 / 피부 재생 섬유아세포(PB7210002, 제2종) / 암 NK세포(PC7220013, 제3종). 치료흐름: 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후), 일본 방문 최소 2회. 텐진HBC는 사전 진단·환자 관리와 지방 채취·투여를 전담하며, 줄기세포 배양은 AS메디컬서포트, NK세포는 메디넷, 섬유아세포는 셀뱅크가 담당합니다."
    }
  },

  ja: {
    nav: {
      authority: "医師団・権威",
      technology: "96% 이상 生細胞技術",
      programs: "治療プログラム",
      globalLoop: "グローバルループ",
      clinicalCases: "臨床症例",
      vipReservation: "VIP相談",
      mhlwBadge: "厚生労働省 第2種認可",
      ctaBtn: "1:1 プライベート相談",
      mobileCta: "VIP 1:1 非公開相談予約"
    },
    hero: {
      badge: "日本厚生労働省 第2種公式認可 天神ホリスティックビューティークリニック 提携",
      titleLine1: "わずか4時間、96% 이상 生細胞の奇跡 —",
      titleLine2: "日韓最高峰の権威が保証するVVIP再生医療",
      subtitle: "凍結による細胞損失なく、AS Medical Support CPCの高度培養技術により、生きたままの96%以上新鮮生細胞を当日精密投与。大韓幹細胞治療学会長 金応錫（キム・ウンソク）院長による1:1事前精密スクリーニング・デュアルゲートシステム。",
      primaryCta: "VIP 1:1 非公開相談予約",
      secondaryCta: "3大主力治療プログラムを見る",
      stat1Label: "生細胞生存率 (無凍結 3D)",
      stat2Label: "厚労省 第2種正式認可",
      stat3Label: "日韓 2重精密事前スクリーニング",
      stat4Label: "CPC グローバル細胞加工培養パートナー"
    },
    authority: {
      pill: "Academic & Clinical Authority",
      title: "日韓最高峰の権威を誇る再生医学碩学医師団",
      desc: "大韓幹細胞治療学会長 金応錫院長の1:1事前精密スクリーニングと、日本厚生労働省認可 天神ホリスティックビューティークリニックの最高峰融合。",
      doc1Badge: "韓国事前統括医",
      doc1Name: "金応錫 院長 (Dr. Kim Eung-seok)",
      doc1Title: "内科専門医 · 大韓幹細胞治療学会 会長",
      doc1Quote: "「1:1 Pre-screening Dual-Gate System 創案」",
      doc1Points: [
        "大韓幹細胞治療学会 会長（現職）",
        "内科専門医として代謝・心血管・自己免疫バイオマーカーを1:1事前精密スクリーニング",
        "患者別の最適細胞投与量および標的経路を事前オーダーメイド設計",
        "施術後1・3・6ヶ月のバイオマーカー追跡分析レポート専任"
      ],
      doc1FieldLabel: "専門分科",
      doc1FieldValue: "内科 / 幹細胞再生医療",
      doc2Badge: "日本現地施術クリニック",
      doc2Name: "天神ホリスティックビューティークリニック",
      doc2Title: "福岡天神 · 日本厚生労働省 第2種正式認可",
      doc2Quote: "厚労省 計画番号: PB7230009 / PB7200020",
      doc2Points: [
        "日本 再生医療等安全性確保法 第2種 正式認可",
        "日本最高峰の無菌手術室およびVVIP専用プライベートリカバリスイート完備",
        "自己脂肪採取から静脈・局所精密投与まで4時間ダイレクト完了",
        "福岡空港直結 VIP専用リムジン送迎および専任通訳完全同行"
      ],
      doc2FieldLabel: "所在地",
      doc2FieldValue: "福岡市天神 (Fukuoka Tenjin)",
      doc3Badge: "公式CPC培養パートナー",
      doc3Name: "AS Medical Support CPC",
      doc3Title: "日本厚生労働省 特定細胞加工物製造許可施設",
      doc3Quote: "特許技術: 高純度生細胞抽出法",
      doc3Points: [
        "96% 이상 平均生細胞生存率 公認FACS計測保証",
        "Class 100 無菌クリーンルーム GMP培養施設完備",
        "凍結剤（DMSO）不使用の100%新鮮生細胞即時分離プロセス",
        "国際標準 ISO 14644-1 認証 細胞加工センター"
      ],
      doc3FieldLabel: "品質基準",
      doc3FieldValue: "GMP Class 100 / ISO 5",
      dualGateTitle: "金応錫 会長の1:1 Pre-screening デュアルゲート(Dual-Gate)システムとは？",
      dualGateDesc: "無分別な施術を排し、[Gate 1] 韓国での精密内科血液・免疫スクリーニングで適格性を厳格判定後、[Gate 2] 日本天神クリニックで1:1カスタムプロトコルにより安全に施術を行う国内唯一の最高峰安全検証システムです。",
      gate1Badge: "Gate 1: ソウル精密内科スクリーニング",
      gate2Badge: "Gate 2: 日本天神 96% 이상生細胞施術"
    },
    technology: {
      pill: "AS Medical Support CPC Bio-Technology",
      title: "なぜ凍結細胞ではなく ",
      titleHighlight: "96% 이상 新鮮生細胞",
      desc: "AS Medical Support CPCの高度細胞培養技術により、細胞破壊と化学凍結剤（DMSO）による損傷を完全に克服しました。",
      feat1Title: "高純度無損傷細胞分離技術",
      feat1Desc: "遠心分離の物理的せん断応力による細胞損傷を防ぎ、3次元多孔性不織布フィルターマトリックスにより高活性未分化幹細胞のみを無傷で抽出。",
      feat2Title: "96% 이상 公認生存率 (FACS検証)",
      feat2Desc: "マイナス196度で凍結せず4時間以内に即時投与し、ミトコンドリア呼吸活性およびテロメア損傷を根本的に保全。",
      feat3Title: "パラクライン成長因子 3.8倍",
      feat3Desc: "生きた新鮮生細胞が血流および標的組織に到達後、高濃度再生因子（VEGF, HGF, IGF-1）を放出し自己修復を促進。",
      leftBadge: "RPC プレミアム基準",
      leftTitle: "AS Medical 96% 이상 新鮮生細胞",
      leftSubtitle: "高純度分離 & 4時間無凍結ダイレクト移植",
      leftPoint1Title: "平均細胞生存率 96% 이상 保全",
      leftPoint1Desc: "抽出直後、無凍結のまま培養し細胞膜破裂およびミトコンドリア損傷ゼロ",
      leftPoint2Title: "化学凍結剤 (DMSO) 100% 不使用",
      leftPoint2Desc: "毒性保存剤への暴露がなく、血管内投与時の炎症や悪寒、副作用を完全排除",
      leftPoint3Title: "高純度精製でSVF純度を最大化",
      leftPoint3Desc: "血球不純物を完全に除去し、高活性幹細胞密度を3.2倍向上",
      rightTitle: "一般的な市販 凍結保存幹細胞",
      rightSubtitle: "液体窒素保存後の解凍方式",
      rightPoint1Title: "解凍時 生存率が40〜60%へ急減",
      rightPoint1Desc: "凍結・解凍ショックによる細胞膜破壊および遺伝子微小変異のリスク",
      rightPoint2Title: "化学凍結剤 (DMSO) 残留リスク",
      rightPoint2Desc: "細胞洗浄後も微量残留し血管収縮や倦怠感を引き起こす可能性",
      rightPoint3Title: "細胞活性度および分化能力の著しい低下",
      rightPoint3Desc: "体内投与後、70%以上の細胞が標的臓器到達前にマクロファージにより消滅",
      timelineTitle: "わずか4時間の無凍結ワンストッププロセス (4-Hour Live Protocol)",
      step1Title: "低侵襲 脂肪採取",
      step1Desc: "天神クリニック専任執刀医が15分以内に高品質自己脂肪を安全採取",
      step2Title: "超精密高純度分離",
      step2Desc: "AS Medical CPC無菌クリーンルームにてSVFおよび生細胞を無傷で分離",
      step3Title: "96% 이상 活性検証",
      step3Desc: "フローサイトメーター（FACS）によりリアルタイム生存率96% 이상を即時確認",
      step4Title: "標的精密投与",
      step4Desc: "静脈および局所標的部位へ100%新鮮生細胞を即時投与しリカバリ"
    },
    programs: {
      pill: "MHLW Authorized Programs",
      title: "日本厚生労働省 認可 3大精密再生医療",
      desc: "カードをクリックすると、公認認可番号、主要バイオマーカー臨床データ、詳細プロトコルをご確認いただけます。",
      cardDetailBtn: "詳細バイオマーカーデータを見る",
      card1Badge: "認可 PB7230009",
      card1Type: "第2種 再生医療",
      card1Title: "代謝疾患 糖尿病・肝機能再生",
      card1Desc: "インスリン抵抗性改善、非アルコール性脂肪肝（NAFLD）および肝機能数値の正常化、膵臓ベータ細胞修復。",
      card2Badge: "認可 PB7200020",
      card2Type: "第3種 再生医療",
      card2Title: "真皮幹細胞 肌アンチエイジング",
      card2Desc: "自己真皮線維芽細胞再建、コラーゲン3重密度復元、深いシワおよび老化肌バリアの根本再生。",
      card3Badge: "認可 PB7230008",
      card3Type: "第3種 再生医療",
      card3Title: "超高活性 NK免疫細胞治療",
      card3Desc: "自己NK細胞20億〜50億個を2週間無菌高純度大量増殖、変異細胞殺傷能力を8倍極大化。"
    },
    globalLoop: {
      pill: "Global VIP Concierge Loop",
      title: "ソウル-福岡天神 ワンストッププレミアムループ",
      desc: "韓国・金応錫院長の事前精密問診から、日本・天神ホリスティッククリニックでの施術、帰国後のアフターモニタリングまで全行程を完全サポート。",
      step1Tag: "STEP 01 (SEOUL)",
      step1Title: "金応錫 院長 1:1事前問診",
      step1Desc: "血液バイオマーカー分析および内科的スクリーニングによる最適施術適格性判定。",
      step1Meta: "ソウルVIP相談室 (1〜2時間)",
      step2Tag: "STEP 02 (VIP TRANSIT)",
      step2Title: "ファストトラック & 専任エスコート",
      step2Desc: "福岡空港直結VIPリムジン送迎および専任通訳による1:1同行。",
      step2Meta: "福岡天神クリニック直行",
      step3Tag: "STEP 03 (TENJIN CLINIC)",
      step3Title: "96% 이상 生細胞 当日施術",
      step3Desc: "AS Medical CPC 3D分離 96% 이상生細胞を無凍結状態で4時間以内に標的投与。",
      step3Meta: "当日4時間以内に完了 & 当日回復",
      step4Tag: "STEP 04 (SEOUL FOLLOW-UP)",
      step4Title: "定期バイオマーカー追跡レポート",
      step4Desc: "帰国後1ヶ月、3ヶ月、6ヶ月の定期血液および細胞活性改善レポートを発行。",
      step4Meta: "金応錫 会長専任アフターケア"
    },
    clinicalCases: {
      pill: "Evidence-Based Clinical Records",
      title: "実際の患者臨床症例 & バイオマーカー改善データ",
      desc: "推測ではなく、客観的な血液・生体バイオマーカー数値で証明されたRaphaCell The Privateの独歩的治療結果です。",
      tab1: "症例 1: 重症糖尿病 & 肝機能",
      tab2: "症例 2: 顔面真皮老化復元",
      tab3: "症例 3: 超高活性NK免疫再建",
      case1Tag: "CASE RECORD #M-2025-081",
      case1Title: "58歳 男性 | 10年難治性2型糖尿病および脂肪肝炎",
      case1Subtitle: "インスリン抵抗性克服および肝機能正常化のため自己生細胞1億2千万個を標的投与",
      case1Badge: "治療12週後 インスリン注射・内服薬 70%減量",
      case1Metric1Label: "HbA1c (糖化ヘモグロビン)",
      case1Metric1Note: "正常範囲(5.7%未満)近傍へ到達",
      case1Metric2Label: "AST / ALT (肝障害指標)",
      case1Metric2Note: "完全正常値回復 (脂肪肝炎消失)",
      case1Metric3Label: "HOMA-IR (インスリン抵抗性)",
      case1Metric3Note: "膵臓インスリン感受性 62%改善",
      case2Tag: "CASE RECORD #D-2025-114",
      case2Title: "47歳 女性 | 急激な顔面弾力喪失および深部真皮萎縮",
      case2Subtitle: "自己線維芽細胞および未分化生細胞を顔面全層へ3D精密マルチレイヤー注入",
      case2Badge: "超音波 真皮厚 42%増加を確認",
      case2Metric1Label: "超音波 真皮密度 (Density)",
      case2Metric1Note: "コラーゲン・エラスチン基質層 完全復元",
      case2Metric2Label: "VAS 視覚弾力満足度指数",
      case2Metric2Note: "患者主観的弾力満足度 最高評価",
      case2Metric3Label: "経表皮水分蒸散量 (TEWL)",
      case2Metric3Note: "皮膚バリア保湿力 59%強化",
      case3Tag: "CASE RECORD #NK-2025-209",
      case3Title: "62歳 男性 | 慢性免疫低下症および易感染・慢性疲労",
      case3Subtitle: "自己NK細胞38億個を2週間超高活性培養後、静脈全身リンパ循環投与",
      case3Badge: "NK活性度 正常値比 3.5倍超過",
      case3Metric1Label: "NK細胞活性度 (NK Activity)",
      case3Metric1Note: "免疫殺傷活性 10.4倍極大化",
      case3Metric2Label: "IFN-γ (インターフェロンγ) 分泌",
      case3Metric2Note: "全身免疫防衛機構 即時活性化",
      case3Metric3Label: "慢性疲労度指数 (FAS)",
      case3Metric3Note: "身体活力および睡眠の質 80%向上"
    },
    reservation: {
      pill: "Private VIP Reservation",
      title: "VIP 1:1 非公開プライベート相談予約",
      desc: "すべての情報は医療法および個人情報保護法に則り100%暗号化され、金応錫会長専任医療チームにのみ安全に伝達されます。",
      nameLabel: "お名前 (Name)",
      namePlaceholder: "山田 太郎 (またはローマ字氏名)",
      phoneLabel: "ご連絡先 (Mobile Phone)",
      programLabel: "ご希望の治療プログラム",
      programPlaceholder: "相談をご希望のプログラムを選択してください",
      programOpt1: "自己脂肪培養幹細胞 — 糖尿病再生プログラム (届出・受理 PB7230009)",
      programOpt2: "自己脂肪培養幹細胞 — 肝障害再生プログラム (届出・受理 PB7200020)",
      programOpt3: "自己脂肪培養幹細胞 — 慢性疼痛再生プログラム (届出・受理 PB7230008)",
      programOpt4: "自己真皮線維芽細胞 — 肌再生プログラム (届出・受理 PB7210002)",
      programOpt5: "自己NK細胞 — がん免疫治療 (届出・受理 PC7220013)",
      programOpt6: "VVIP 複合全身幹細胞 & NK統合再生パッケージ",
      dateLabel: "ご希望の事前相談日",
      timeLabel: "ご希望の時間帯",
      timeOpt1: "午前 10:00 - ソウルVIPプライベートルーム",
      timeOpt2: "午後 02:00 - ソウルVIPプライベートルーム",
      timeOpt3: "午後 04:00 - ソウルVIPプライベートルーム",
      timeOpt4: "午後 06:30 - 夜間非公開VVIPセッション",
      notesLabel: "現在の健康状態および主な既往歴 (任意)",
      notesPlaceholder: "現在診断されている疾患（糖尿病、肝機能異常、免疫低下など）、服薬中の薬剤、ご希望の治療目標をご記入いただくと、金応錫会長専任チームが1:1事前分析資料を準備いたします。",
      privacyLabel: "[必須] 個人情報の収集およびVIP専任医療コンシェルジュ相談案内のための利用に同意します。(収集項目: 氏名、連絡先、希望相談日程。目的: 1:1個別医療相談および日程調整)",
      submitBtn: "VIP 1:1 非公開相談を申し込む"
    },
    modal: {
      authLabel: "MHLW Official Authorized",
      biomarkerHeader: "主要臨床バイオマーカー (Biomarkers)",
      improvementHeader: "臨床改善数値",
      protocolHeader: "詳細施術プロトコルおよび特徴",
      reserveBtn: "このプログラムで相談予約",
      closeBtn: "閉じる",
      confirmTitle: "相談予約が完了いたしました",
      confirmSubtitle: "金応錫会長専任VIPコンシェルジュマネージャーより、ご記載いただいた連絡先へ2時間以内にお電話にてご連絡いたします。",
      confirmBadge: "VIP RESERVATION CONFIRMED",
      codeLabel: "VIP予約固有コード",
      copyBtn: "コードをコピー",
      copiedBtn: "コピー完了!",
      nameRow: "お申込者名",
      phoneRow: "ご予約連絡先",
      programRow: "選択プログラム",
      doneBtn: "確認完了"
    },
    footer: {
      brandTitle: "RaphaCell The Private (Regenerative Precision Medicine)",
      brandSub: "日本厚生労働省 第2種認可 天神ホリスティックビューティークリニック & AS Medical Support CPC 提携",
      privacy: "プライバシーポリシー",
      medicalLaw: "医療法遵守告知",
      mhlwCheck: "厚労省認可コード照会",
      rights: "© 2026 RaphaCell The Private. All rights reserved.",
      disclaimer: "本ウェブサイトの臨床データおよび認可コードは、日本厚生労働省再生医療審議結果に基づいています。"
    }
  },

  en: {
    nav: {
      authority: "Medical Leadership",
      technology: "96% 이상 Live Cell Tech",
      programs: "Programs",
      globalLoop: "Global Loop",
      clinicalCases: "Clinical Cases",
      vipReservation: "VIP Inquiry",
      mhlwBadge: "Japan MHLW Class 2 Certified",
      ctaBtn: "1:1 Private Inquiry",
      mobileCta: "VIP 1:1 Confidential Reservation"
    },
    hero: {
      badge: "Partnered with Tenjin Holistic Beauty Clinic — Japan MHLW Class 2 Certified",
      titleLine1: "In Just 4 Hours, 96% 이상 Live Cell Miracle —",
      titleLine2: "Premier VVIP Regenerative Medicine Endorsed by Top Authorities",
      subtitle: "With zero frozen cell loss, fresh 96%+ live cells extracted via AS Medical Support CPC are administered on the same day. Directed by Dr. Kim Eung-seok, President of Korean Society for Stem Cell Therapy, via the 1:1 Pre-screening Dual-Gate System.",
      primaryCta: "Book VIP 1:1 Private Consultation",
      secondaryCta: "Explore 3 Authorized Programs",
      stat1Label: "Live Cell Viability (Non-frozen 3D)",
      stat2Label: "MHLW Class 2 Official Approval",
      stat3Label: "KR-JP Dual-Gate Pre-screening",
      stat4Label: "AS Medical CPC Global Bio-Partner"
    },
    authority: {
      pill: "Academic & Clinical Authority",
      title: "World-Class Academic Leaders in Regenerative Medicine",
      desc: "Seamless integration between Dr. Kim Eung-seok's 1:1 Pre-screening in Seoul and Japan MHLW Class 2 certified Tenjin Holistic Beauty Clinic.",
      doc1Badge: "Chief Pre-Screening Physician",
      doc1Name: "Dr. Kim Eung-seok (M.D., Ph.D.)",
      doc1Title: "Internal Medicine Specialist · President, Korean Society for Stem Cell Therapy",
      doc1Quote: '"Creator of the 1:1 Pre-screening Dual-Gate System"',
      doc1Points: [
        "President, Korean Society for Stem Cell Therapy (Incumbent)",
        "Comprehensive 1:1 internal medicine pre-screening for metabolic, cardiac & immune biomarkers",
        "Customized dosage & targeted delivery route design per patient",
        "Dedicated post-treatment follow-up biomarker analysis at 1, 3 & 6 months"
      ],
      doc1FieldLabel: "Specialty",
      doc1FieldValue: "Internal Medicine / Stem Cell Medicine",
      doc2Badge: "Clinical Treatment Facility in Japan",
      doc2Name: "Tenjin Holistic Beauty Clinic",
      doc2Title: "Fukuoka Tenjin · Japan MHLW Class 2 Officially Certified",
      doc2Quote: "MHLW Plan Codes: PB7230009 / PB7200020",
      doc2Points: [
        "Officially licensed under Japan's Act on the Safety of Regenerative Medicine (Class 2)",
        "Equipped with world-class aseptic surgical suites & VVIP private recovery suites",
        "Direct 4-hour completion from autologous fat harvest to targeted intravenous infusion",
        "Direct airport VVIP limousine transfer & dedicated bilingual medical concierges"
      ],
      doc2FieldLabel: "Location",
      doc2FieldValue: "Tenjin, Fukuoka, Japan",
      doc3Badge: "Official CPC Bio-Partner",
      doc3Name: "AS Medical Support CPC",
      doc3Title: "Japan MHLW Licensed Cell Processing Facility",
      doc3Quote: "Patented: High-Purity Live Cell Extraction",
      doc3Points: [
        "96% 이상 Average Live Cell Viability certified via flow cytometry (FACS)",
        "Equipped with Class 100 GMP cleanroom cell culture facilities",
        "100% DMSO-free fresh live cell immediate separation protocol",
        "International ISO 14644-1 certified cell processing center"
      ],
      doc3FieldLabel: "Quality Standard",
      doc3FieldValue: "GMP Class 100 / ISO 5",
      dualGateTitle: "What is Dr. Kim Eung-seok's 1:1 Pre-screening Dual-Gate System?",
      dualGateDesc: "Eliminating indiscriminate procedures, [Gate 1] rigorously screens internal medicine & immune biomarkers in Seoul for patient eligibility, followed by [Gate 2] safe, bespoke administration at Tenjin Clinic in Japan.",
      gate1Badge: "Gate 1: Seoul Internal Medicine Screening",
      gate2Badge: "Gate 2: Japan Tenjin 96% 이상 Live Cell Procedure"
    },
    technology: {
      pill: "AS Medical Support CPC Bio-Technology",
      title: "Why Fresh ",
      titleHighlight: "96% 이상 Live Cells",
      desc: "AS Medical Support CPC's advanced cell culture technology eliminates mechanical cell destruction and toxic DMSO cryo-preservative damage.",
      feat1Title: "High-Purity Damage-Free Cell Isolation",
      feat1Desc: "Prevents shear stress cell rupture from harsh centrifugation, gently harvesting pristine undifferentiated stem cells via a 3D porous matrix.",
      feat2Title: "96% 이상 Certified Viability (FACS)",
      feat2Desc: "Administered within 4 hours without freezing at -196°C, preserving mitochondrial respiration and telomere integrity.",
      feat3Title: "3.8x Paracrine Growth Factor Output",
      feat3Desc: "Fresh live cells actively home to damaged tissues, immediately releasing vital regenerative factors (VEGF, HGF, IGF-1).",
      leftBadge: "RPC Premium Standard",
      leftTitle: "AS Medical 96% 이상 Fresh Live Cells",
      leftSubtitle: "High-Purity Isolation & 4-Hour Non-Frozen Protocol",
      leftPoint1Title: "96% 이상 Mean Cell Viability Preserved",
      leftPoint1Desc: "Zero cell membrane rupture or mitochondrial damage with non-frozen processing",
      leftPoint2Title: "100% DMSO Chemical Cryo-Protectant Free",
      leftPoint2Desc: "No toxic preservative exposure, eliminating intravenous inflammation, chills & side effects",
      leftPoint3Title: "Maximized SVF Purity via 3D Filter",
      leftPoint3Desc: "Completely filters out blood debris, enhancing active stem cell density by 3.2x",
      rightTitle: "Conventional Frozen Cryo-Preserved Cells",
      rightSubtitle: "Liquid Nitrogen Storage & Thawing Process",
      rightPoint1Title: "Viability Drops to 40–60% Upon Thawing",
      rightPoint1Desc: "High risk of cellular rupture and micro-genomic mutations during freezing/thawing shock",
      rightPoint2Title: "Residual Chemical Cryoprotectant (DMSO)",
      rightPoint2Desc: "Trace chemical toxins may remain, potentially triggering vascular spasm and fatigue",
      rightPoint3Title: "Marked Decline in Cellular Potency",
      rightPoint3Desc: "Over 70% of thawed cells are cleared by macrophages prior to reaching target organs",
      timelineTitle: "The 4-Hour Non-Frozen One-Stop Protocol",
      step1Title: "Minimally Invasive Harvest",
      step1Desc: "Dedicated surgeon safely collects autologous micro-fat in 15 minutes at Tenjin Clinic",
      step2Title: "High-Purity Precision Isolation",
      step2Desc: "Isolated cleanly inside AS Medical CPC Class 100 cleanrooms without cell stress",
      step3Title: "96% 이상 Viability FACS Verification",
      step3Desc: "Real-time FACS flow cytometry confirms 96% 이상 live cell viability on site",
      step4Title: "Targeted Precision Infusion",
      step4Desc: "100% fresh live cells infused directly via intravenous and localized routes"
    },
    programs: {
      pill: "MHLW Authorized Programs",
      title: "3 Japan MHLW Officially Approved Regenerative Therapies",
      desc: "Click each card to inspect official approval codes, clinical biomarker results, and protocol specifications.",
      cardDetailBtn: "View Clinical Biomarker Details",
      card1Badge: "Approval PB7230009",
      card1Type: "Class 2 Regenerative Medicine",
      card1Title: "Metabolic, Diabetic & Hepatic Therapy",
      card1Desc: "Reverses insulin resistance, normalizes NAFLD & liver enzymes, and restores pancreatic beta-cell function.",
      card2Badge: "Approval PB7200020",
      card2Type: "Class 3 Regenerative Medicine",
      card2Title: "Dermal Stem Cell Anti-Aging",
      card2Desc: "Reconstructs autologous dermal fibroblasts, restores 3D collagen matrix density, and rejuvenates deep structural skin layers.",
      card3Badge: "Approval PB7230008",
      card3Type: "Class 3 Regenerative Medicine",
      card3Title: "Ultra-Activated NK Immunotherapy",
      card3Desc: "Expands 2–5 billion autologous NK cells over 2 weeks in aseptic GMP culture, increasing abnormal cell cytotoxicity by 8x."
    },
    globalLoop: {
      pill: "Global VIP Concierge Loop",
      title: "Seoul–Fukuoka Tenjin One-Stop Premium Loop",
      desc: "Seamless full-itinerary accompaniment from Dr. Kim Eung-seok's pre-screening in Seoul to Tenjin Clinic in Japan and post-treatment monitoring.",
      step1Tag: "STEP 01 (SEOUL)",
      step1Title: "1:1 Consultation with Dr. Kim",
      step1Desc: "Internal medicine & biomarker assessment to determine precise treatment eligibility.",
      step1Meta: "Seoul VIP Consultation Suite (1–2 hrs)",
      step2Tag: "STEP 02 (VIP TRANSIT)",
      step2Title: "Fast-Track & VIP Escort",
      step2Desc: "Direct airport limousine transfer & dedicated bilingual medical concierge escort.",
      step2Meta: "Direct transfer to Tenjin Clinic",
      step3Tag: "STEP 03 (TENJIN CLINIC)",
      step3Title: "96% 이상 Live Cell Same-Day Treatment",
      step3Desc: "AS Medical CPC 3D-isolated 96% 이상 live cells infused in non-frozen state within 4 hours.",
      step3Meta: "Completed in 4 hours & same-day recovery",
      step4Tag: "STEP 04 (SEOUL FOLLOW-UP)",
      step4Title: "Follow-up Biomarker Reports",
      step4Desc: "Comprehensive cellular vitality & blood biomarker reports issued at 1, 3, and 6 months.",
      step4Meta: "Dedicated care by Dr. Kim Eung-seok"
    },
    clinicalCases: {
      pill: "Evidence-Based Clinical Records",
      title: "Real Patient Clinical Case Records & Biomarkers",
      desc: "Objective clinical evidence verified by verifiable blood and tissue biomarkers at RaphaCell The Private.",
      tab1: "Case 1: Severe Diabetes & Liver",
      tab2: "Case 2: Facial Dermal Rejuvenation",
      tab3: "Case 3: Ultra-Activated NK Immunity",
      case1Tag: "CASE RECORD #M-2025-081",
      case1Title: "58-year-old Male | 10-year Refractory Type 2 Diabetes & NASH",
      case1Subtitle: "120M autologous fresh live cells infused for insulin sensitivity & liver regeneration",
      case1Badge: "70% Reduction in Insulin & Oral Medications at 12 Weeks",
      case1Metric1Label: "HbA1c (Glycated Hemoglobin)",
      case1Metric1Note: "Near-normal range (<5.7%) achieved",
      case1Metric2Label: "AST / ALT (Liver Enzymes)",
      case1Metric2Note: "Full normalization (Steatohepatitis resolved)",
      case1Metric3Label: "HOMA-IR (Insulin Resistance)",
      case1Metric3Note: "62% Improvement in Pancreatic Sensitivity",
      case2Tag: "CASE RECORD #D-2025-114",
      case2Title: "47-year-old Female | Severe Loss of Facial Elasticity & Dermal Atrophy",
      case2Subtitle: "3D multilayer micro-infusion of autologous fibroblasts & live stem cells",
      case2Badge: "Ultrasound Confirms +42% Dermal Thickness Increase",
      case2Metric1Label: "Ultrasound Dermal Density",
      case2Metric1Note: "Full restoration of collagen & elastin matrix",
      case2Metric2Label: "VAS Elasticity Satisfaction Score",
      case2Metric2Note: "Top tier (9.4/10) subjective patient rating",
      case2Metric3Label: "Transepidermal Water Loss (TEWL)",
      case2Metric3Note: "Skin barrier moisture retention improved by 59%",
      case3Tag: "CASE RECORD #NK-2025-209",
      case3Title: "62-year-old Male | Chronic Immunodeficiency & Severe Chronic Fatigue",
      case3Subtitle: "3.8 billion ultra-activated autologous NK cells infused via lymphatic route",
      case3Badge: "NK Cytotoxic Activity 3.5x Above Normal Baseline",
      case3Metric1Label: "NK Cell Activity",
      case3Metric1Note: "Cytotoxic killing capability multiplied by 10.4x",
      case3Metric2Label: "IFN-γ (Interferon-Gamma) Output",
      case3Metric2Note: "Immediate systemic immune defense activation",
      case3Metric3Label: "Fatigue Assessment Scale (FAS)",
      case3Metric3Note: "Physical vitality & sleep quality improved by 80%"
    },
    reservation: {
      pill: "Private VIP Reservation",
      title: "VIP 1:1 Confidential Private Consultation",
      desc: "All personal information is 100% encrypted in compliance with medical privacy laws and routed exclusively to Dr. Kim Eung-seok's clinical team.",
      nameLabel: "Full Name",
      namePlaceholder: "John Doe (or full legal name)",
      phoneLabel: "Mobile Phone",
      programLabel: "Preferred Treatment Program",
      programPlaceholder: "Please select your program of interest",
      programOpt1: "Cultured Adipose Stem Cells — Diabetes (PB7230009)",
      programOpt2: "Cultured Adipose Stem Cells — Hepatic Disorders (PB7200020)",
      programOpt3: "Cultured Adipose Stem Cells — Chronic Pain (PB7230008)",
      programOpt4: "Dermal Fibroblasts — Skin Regeneration (PB7210002)",
      programOpt5: "Autologous NK Cells — Oncology & Immunity (PC7220013)",
      programOpt6: "VVIP Whole-Body Stem Cell & NK Integrated Package",
      dateLabel: "Preferred Consultation Date",
      timeLabel: "Preferred Time Slot",
      timeOpt1: "10:00 AM - Seoul VIP Private Suite",
      timeOpt2: "02:00 PM - Seoul VIP Private Suite",
      timeOpt3: "04:00 PM - Seoul VIP Private Suite",
      timeOpt4: "06:30 PM - Evening Confidential VVIP Session",
      notesLabel: "Current Health Condition & Medical History (Optional)",
      notesPlaceholder: "Please share any diagnosed conditions (diabetes, hepatic dysfunction, immune fatigue, etc.), current medications, or therapy goals for personalized pre-analysis.",
      privacyLabel: "[Required] I agree to the collection and use of personal data for 1:1 VIP medical concierge consultation. (Items: Name, Contact, Preferred Date. Purpose: Personalized medical inquiry & scheduling)",
      submitBtn: "Submit VIP 1:1 Private Consultation Request"
    },
    modal: {
      authLabel: "MHLW Official Authorized",
      biomarkerHeader: "Primary Clinical Biomarkers",
      improvementHeader: "Clinical Improvement",
      protocolHeader: "Detailed Treatment Protocol & Highlights",
      reserveBtn: "Book Consultation for This Program",
      closeBtn: "Close",
      confirmTitle: "VIP Reservation Received",
      confirmSubtitle: "A dedicated VIP medical concierge manager will reach out to you via phone within 2 hours.",
      confirmBadge: "VIP RESERVATION CONFIRMED",
      codeLabel: "Encrypted VIP Reservation Code",
      copyBtn: "Copy Code",
      copiedBtn: "Copied!",
      nameRow: "Applicant Name",
      phoneRow: "Contact Phone",
      programRow: "Selected Program",
      doneBtn: "Done"
    },
    footer: {
      brandTitle: "RaphaCell The Private (Regenerative Precision Medicine)",
      brandSub: "Partnered with Tenjin Holistic Beauty Clinic (Japan MHLW Class 2 Certified) & AS Medical Support CPC",
      privacy: "Privacy Policy",
      medicalLaw: "Medical Compliance Notice",
      mhlwCheck: "Verify MHLW Approval Codes",
      rights: "© 2026 RaphaCell The Private. All rights reserved.",
      disclaimer: "All clinical biomarkers and approval codes on this site are based on official Japan MHLW regenerative medicine filings."
    }
  }
};
