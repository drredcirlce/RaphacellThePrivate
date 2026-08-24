// Multilingual Dictionary & Reactive i18n Engine for RaphaCell The Private

const TRANSLATIONS_DATA = {
  ko: {
    langLabel: '한국어',
    nav: {
      authority: '의료진/권위',
      technology: '96.8% 생세포 기술',
      programs: '치료 프로그램',
      globalLoop: '글로벌 루프',
      clinicalCases: '임상 증례',
      vipReservation: 'VIP 상담',
      mhlwBadge: '일본 후생성 제2종 인가',
      ctaBtn: '1:1 프라이빗 상담',
      mobileAuthority: '의료진 및 학술적 권위 (김응석 학회장)',
      mobileTech: '96.8% 생세포 기술 (AS Medical CPC)',
      mobilePrograms: '치료 프로그램 (후생성 인가)',
      mobileLoop: '한·일 글로벌 원스톱 루프',
      mobileCases: '임상 증례 & 바이오마커',
      mobileReserve: 'VIP 비공개 상담 예약',
      mobileCtaBtn: 'VIP 1:1 비공개 상담 신청'
    },
    hero: {
      badge: '일본 후생노동성 제2종 공식 인가 텐진 홀리스틱 뷰티 클리닉 파트너십',
      title1: '단 4시간, 96.8% 생세포의 기적 —',
      title2: '한·일 최고 권위가 보증하는<br />VVIP 재생의학',
      desc: '동결로 인한 세포 손실 없이, <strong class="text-brand-goldLight font-semibold">AS Medical Support CPC의 3D 부직포 추출법</strong>으로 살아있는 <strong class="text-brand-goldLight font-semibold">96.8% 신선 생세포</strong>를 당일 정밀 투여합니다.<br class="hidden sm:inline" />대한줄기세포치료학회장 김응석 원장의 1:1 사전 정밀 스크리닝 듀얼 게이트 시스템.',
      primaryCta: 'VIP 1:1 비공개 상담 신청',
      secondaryCta: '3대 핵심 치료 프로그램 보기',
      stat1Val: '96.8%',
      stat1Lbl: '생세포 생존율 (무동결 3D)',
      stat2Val: 'Class 2',
      stat2Lbl: '후생성 제2종 정식 인가',
      stat3Val: 'Dual-Gate',
      stat3Lbl: '한·일 2중 정밀 사전 스크리닝',
      stat4Val: 'AS Medical',
      stat4Lbl: 'CPC 글로벌 세포가공 배양 파트너'
    },
    authority: {
      pill: 'Academic & Clinical Authority',
      title: '한·일 최고 권위의 재생의학 석학 의료진',
      desc: '대한줄기세포치료학회 회장 김응석 원장의 1:1 사전 정밀 스크리닝과 일본 후생노동성 인가 텐진 홀리스틱 뷰티 클리닉의 완벽한 융합.',
      doc1Role: '한국 사전 총괄의',
      doc1Name: '김응석 원장 (Dr. Kim Eung-seok)',
      doc1Title: '내과 전문의 · 대한줄기세포치료학회 회장',
      doc1Quote: '"1:1 Pre-screening Dual-Gate System 창안"',
      doc1P1: '대한줄기세포치료학회 회장 (현직)',
      doc1P2: '내과 전문의로서 대사·심혈관·자가면역 바이오마커 1:1 사전 정밀 스크리닝',
      doc1P3: '환자별 최적 세포 투여량 및 표적 경로 사전 맞춤 설계',
      doc1P4: '시술 후 1·3·6개월 바이오마커 추적 분석 리포트 전담',
      doc2Role: '일본 현지 시술 클리닉',
      doc2Name: '텐진 홀리스틱 뷰티 클리닉',
      doc2Title: '후쿠오카 텐진 · 일본 후생노동성 제2종 정식 인가',
      doc2Quote: '후생성 계획번호: PB7230009 / PB7200020',
      doc2P1: '일본 재생의료등 안전성확보법 제2종 공식 인가',
      doc2P2: '일본 최고 수준의 무균 수술실 및 VVIP 프라이빗 회복 스위트 룸 완비',
      doc2P3: '자가 지방 추출부터 정맥·국소 정밀 투여까지 4시간 다이렉트 완료',
      doc2P4: '후쿠오카 공항 직결 VIP 전담 리무진 의전 및 1:1 한국인 의료 통역',
      doc3Role: '공식 CPC 배양 파트너',
      doc3Name: 'AS Medical Support CPC',
      doc3Title: '일본 후생노동성 특정세포가공물 제조허가 시설',
      doc3Quote: '특허 기술: 3D 부직포 고순도 생세포 추출법',
      doc3P1: '96.8% 평균 생세포 생존율 공인 FACS 계측 보증',
      doc3P2: 'Class 100 무균 클린룸 GMP 배양 시설 완비',
      doc3P3: '동결제(DMSO) 없는 100% 신선 생세포 즉각 분리 공정',
      doc3P4: '국제 표준 ISO 14644-1 인증 세포 가공 센터',
      dualGateTitle: '김응석 회장의 1:1 Pre-screening 듀얼 게이트(Dual-Gate) 시스템이란?',
      dualGateDesc: '무분별한 시술을 지양하고, [Gate 1] 한국 내과 정밀 혈액·면역 스크리닝을 통해 시술 적합성을 엄격히 판정 후 [Gate 2] 일본 텐진 클리닉에서 1:1 맞춤 프로토콜로 안전하게 시술하는 국내 유일의 최고 안전 검증 체계입니다.',
      gate1Badge: 'Gate 1: 서울 정밀 내과 스크리닝',
      gate2Badge: 'Gate 2: 일본 텐진 96.8% 생세포 시술'
    },
    technology: {
      pill: 'AS Medical Support CPC Bio-Technology',
      title: '왜 동결 세포가 아닌 <span class="text-gold-gradient">96.8% 신선 생세포</span>인가?',
      desc: 'AS Medical Support CPC의 특허받은 3D 부직포 추출법(3D Non-woven Fabric Extraction)으로 세포 파괴와 화학 동결제(DMSO) 손상을 완전히 극복했습니다.',
      feat1Title: '3D 부직포 입체 추출 기술',
      feat1Desc: '원심분리의 물리적 전단 응력으로 인한 세포 파괴를 방지하고, 3차원 다공성 부직포 필터 매트릭스를 통해 고활성 미분화 줄기세포만을 온전하게 분리합니다.',
      feat2Title: '96.8% 공인 생존율 (FACS 검증)',
      feat2Desc: '영하 196도로 얼리지 않고 4시간 이내 즉시 환자에게 투여하여 미토콘드리아 호흡 활성 및 텔로미어 손상을 원천적으로 보존합니다.',
      feat3Title: '파라크라인 성장인자 3.8배',
      feat3Desc: '살아있는 신선 생세포가 혈관 및 타겟 조직에 도달하는 즉시 고농도 재생 인자(VEGF, HGF, IGF-1)를 분비하여 빠른 자가 치유를 유도합니다.',
      compLeftBadge: 'RPC 프리미엄 표준',
      compLeftTitle: 'AS Medical 96.8% 신선 생세포',
      compLeftSub: '3D 부직포 추출 & 4시간 무동결 다이렉트 이식',
      compLeftP1T: '평균 세포 생존율 96.8% 보존',
      compLeftP1D: '추출 직후 무동결 상태로 배양하여 세포막 파열 및 미토콘드리아 손상 0%',
      compLeftP2T: '화학 동결제 (DMSO) 100% 무사용',
      compLeftP2D: '독성 보존제 노출이 없어 혈관 내 주입 시 염증, 오한 및 부작용 원천 배제',
      compLeftP3T: '3D 부직포 필터로 SVF 순도 극대화',
      compLeftP3D: '혈구 불순물을 완벽히 정제하여 고활성 줄기세포 밀도 3.2배 향상',
      compRightTitle: '일반 시중 동결 보존 줄기세포',
      compRightSub: '질소탱크 보존 후 해동 방식',
      compRightP1T: '해동 시 생존율 40~60%로 급감',
      compRightP1D: '동결-해동 충격으로 인한 세포막 파괴 및 유전체 미세 변성 위험',
      compRightP2T: '화학 동결제 (DMSO) 잔류 가능성',
      compRightP2D: '세포 세척 과정에서도 미량 잔류하여 혈관 수축 및 피로 유발 가능',
      compRightP3T: '세포 활성도 및 분화력 현저한 저하',
      compRightP3D: '체내 투여 후 70% 이상의 세포가 타겟 장기에 도달 전 대식세포에 의해 소멸',
      timelineTitle: '단 4시간 무동결 원스톱 프로세스 (4-Hour Live Protocol)',
      time1T: '최소 침습 추출',
      time1D: '텐진 클리닉 전담 집도의가 15분 내 고품질 자가 지방 안전 채취',
      time2T: '3D 부직포 초정밀 분리',
      time2D: 'AS Medical CPC 무균 클린룸에서 SVF 및 생세포 손상 없이 분리',
      time3T: '96.8% 활성화 검증',
      time3D: '유세포 분석기(FACS)를 통해 실시간 생존율 96.8% 즉시 확인',
      time4T: '표적 정밀 투여',
      time4D: '정맥 및 국소 타겟 부위로 100% 신선 생세포 즉각 주입 및 회복'
    },
    programs: {
      pill: 'MHLW Authorized Programs',
      title: '일본 후생노동성 인가 3대 정밀 재생 치료',
      desc: '카드를 클릭하시면 공인 인가번호, 주요 바이오마커 임상 데이터, 세부 프로토콜 명세를 확인하실 수 있습니다.',
      cardDetailBtn: '상세 바이오마커 데이터 보기',
      card1Code: '인가 PB7230009',
      card1Type: '제2종 재생의료',
      card1Title: '대사질환 당뇨·간기능 재생',
      card1Desc: '인슐린 저항성 개선, 비알코올성 지방간(NAFLD) 및 간경변 수치 정상화, 췌장 베타세포 회복.',
      card1Snip1Lbl: 'HbA1c (당화혈색소)',
      card1Snip2Lbl: 'AST / ALT 간수치',
      card2Code: '인가 PB7200020',
      card2Type: '제3종 재생의료',
      card2Title: '진피 줄기세포 피부 안티에이징',
      card2Desc: '자가 진피 섬유아세포 재건, 콜라겐 3중 밀도 복원, 깊은 주름 및 노화 피부 장벽의 근본적 재생.',
      card2Snip1Lbl: 'VAS 탄력 만족도',
      card2Snip2Lbl: '진피 치밀도 향상',
      card3Code: '인가 PB7230008',
      card3Type: '제3종 재생의료',
      card3Title: '초고활성 NK 면역세포 치료',
      card3Desc: '자가 NK세포 20억~50억 개 2주 무균 고순도 대량 증식, 암세포 및 변이세포 살상능 8배 극대화.',
      card3Snip1Lbl: 'NK 세포 활성도',
      card3Snip2Lbl: 'IFN-γ 분비능'
    },
    globalLoop: {
      pill: 'Global VIP Concierge Loop',
      title: '서울-후쿠오카 텐진 원스톱 프리미엄 루프',
      desc: '한국 김응석 원장의 사전 정밀 문진부터 일본 텐진 홀리스틱 클리닉 시술, 귀국 후 사후 모니터링까지 전 일정을 완벽히 동행합니다.',
      s1Tag: 'STEP 01 (SEOUL)',
      s1Title: '김응석 원장 1:1 사전 문진',
      s1Desc: '혈액 바이오마커 분석 및 내과적 스크리닝을 통한 최적 시술 적합성 판정.',
      s1Meta: '서울 VIP 상담실 (1~2시간)',
      s2Tag: 'STEP 02 (VIP TRANSIT)',
      s2Title: '패스트트랙 & 전담 의전',
      s2Desc: '후쿠오카 공항 직결 VIP 리무진 픽업 및 전담 한국인 의료 통역관 1:1 에스코트.',
      s2Meta: '후쿠오카 텐진 클리닉 직행',
      s3Tag: 'STEP 03 (TENJIN CLINIC)',
      s3Title: '96.8% 생세포 당일 시술',
      s3Desc: 'AS Medical CPC 3D 분리 96.8% 생세포를 무동결 상태로 4시간 내 표적 투여.',
      s3Meta: '당일 4시간 내 완료 & 당일 회복',
      s4Tag: 'STEP 04 (SEOUL FOLLOW-UP)',
      s4Title: '정기 바이오마커 추적 리포트',
      s4Desc: '귀국 후 1개월, 3개월, 6개월 주기적 혈액 및 세포 활성도 개선 리포트 전담 발행.',
      s4Meta: '김응석 회장 전담 사후 케어'
    },
    clinicalCases: {
      pill: 'Evidence-Based Clinical Records',
      title: '실제 환자 임상 증례 및 바이오마커 개선 데이터',
      desc: '추측이 아닌 객관적인 혈액 및 조직 바이오마커 수치로 증명된 RaphaCell The Private의 독보적 치료 결과입니다.',
      tab1: '증례 1: 중증 당뇨 & 간기능',
      tab2: '증례 2: 안면 진피 노화 복원',
      tab3: '증례 3: 초고활성 NK 면역재건',
      c1Tag: 'CASE RECORD #M-2025-081',
      c1Title: '58세 남성 | 10년 난치성 제2형 당뇨 및 지방간염',
      c1Sub: '인슐린 저항성 극복 및 간기능 정상화를 위한 자가 생세포 1억 2천만 개 표적 투여',
      c1Badge: '치료 12주 후 인슐린 주사제 및 약물 70% 감축',
      c1M1L: 'HbA1c (당화혈색소)',
      c1M1N: '정상 범위(5.7% 미만) 근접 도달',
      c1M2L: 'AST / ALT (간 손상 지표)',
      c1M2N: '완전 정상 수치 회복 (지방간염 소실)',
      c1M3L: 'HOMA-IR (인슐린 저항성)',
      c1M3N: '췌장 인슐린 민감도 62% 개선',
      c2Tag: 'CASE RECORD #D-2025-114',
      c2Title: '47세 여성 | 급격한 안면 탄력 상실 및 심부 진피 위축',
      c2Sub: '자가 섬유아세포 및 미분화 생세포 안면 전층 3D 정밀 멀티레이어 주입',
      c2Badge: '초음파 진피 두께 42% 증가 확인',
      c2M1L: '초음파 진피 치밀도 (Density)',
      c2M1N: '콜라겐·엘라스틴 기질층 완벽 복원',
      c2M2L: 'VAS 시각통증/탄력 지수',
      c2M2N: '환자 주관적 탄력 만족도 최상위',
      c2M3L: '경피 수분 손실도 (TEWL)',
      c2M3N: '피부 장벽 보습력 59% 강화',
      c3Tag: 'CASE RECORD #NK-2025-209',
      c3Title: '62세 남성 | 만성 면역 저하증 및 잦은 감염·만성 피로',
      c3Sub: '자가 NK세포 38억 개 2주 초고활성 배양 후 정맥 전신 림프순환 투여',
      c3Badge: 'NK 활성도 정상치 대비 3.5배 상회',
      c3M1L: 'NK세포 활성도 (NK Activity)',
      c3M1N: '면역 살상 활성도 10.4배 극대화',
      c3M2L: 'IFN-γ (인터페론 감마) 분비',
      c3M2N: '전신 면역 방어체계 즉각 가동',
      c3M3L: '만성 피로도 지수 (FAS)',
      c3M3N: '신체 활력도 및 수면의 질 80% 향상'
    },
    reservation: {
      pill: 'Private VIP Reservation',
      title: 'VIP 1:1 비공개 프라이빗 상담 예약',
      desc: '모든 정보는 철저한 의료법 및 개인정보보호 규정에 따라 100% 암호화되어 김응석 회장 전담 의료팀에게만 안전하게 전달됩니다.',
      nameLabel: '성함 (Name)',
      namePlaceholder: '홍길동 (또는 영문 실명)',
      phoneLabel: '연락처 (Mobile Phone)',
      programLabel: '희망 치료 프로그램',
      programPlaceholder: '상담을 희망하시는 프로그램을 선택해주세요',
      programOpt1: '대사질환 당뇨·간기능 재생 프로그램 (인가 PB7230009)',
      programOpt2: '진피 줄기세포 & 피부 안티에이징 프로그램 (인가 PB7200020)',
      programOpt3: '초고활성 자가 NK 면역세포 치료 (인가 PB7230008)',
      programOpt4: 'VVIP 복합 전신 줄기세포 & NK 통합 재생 패키지',
      dateLabel: '희망 사전 상담 일자',
      timeLabel: '희망 시간대',
      timeOpt1: '오전 10:00 - 서울 VIP 프라이빗 룸',
      timeOpt2: '오후 02:00 - 서울 VIP 프라이빗 룸',
      timeOpt3: '오후 04:00 - 서울 VIP 프라이빗 룸',
      timeOpt4: '오후 06:30 - 야간 비공개 VVIP 세션',
      notesLabel: '현재 건강 상태 및 주요 병력 (선택)',
      notesPlaceholder: '현재 진단받으신 질환(당뇨, 간기능 이상, 면역 저하 등), 복용 약물, 또는 원하시는 치료 목표를 남겨주시면 김응석 회장 전담팀이 1:1 사전 정밀 분석 자료를 준비합니다.',
      nameError: '최소 2글자 이상의 성함을 입력해주세요.',
      phoneError: '정확한 휴대폰 번호(010-XXXX-XXXX)를 입력해주세요.',
      privacyLabel: '[필수] 개인정보 수집 및 VIP 전담 의료 컨시어지 상담 안내를 위한 이용에 동의합니다. (수집 항목: 성명, 연락처, 희망 상담 일정. 수집 목적: 1:1 맞춤 의료 상담 및 일정 조율)',
      submitBtn: 'VIP 1:1 비공개 상담 신청 완료하기'
    },
    modal: {
      authLabel: 'MHLW Official Authorized',
      biomarkerHeader: '주요 임상 바이오마커 (Biomarkers)',
      protocolHeader: '세부 시술 프로토콜 및 특징',
      reserveBtn: '이 프로그램으로 상담 예약',
      closeBtn: '닫기',
      confirmTitle: '상담 예약이 접수되었습니다',
      confirmSubtitle: '김응석 회장 전담 VIP 의전 매니저가 기재해주신 연락처로 2시간 이내에 개별 유선 연락을 드립니다.',
      confirmBadge: 'VIP RESERVATION CONFIRMED',
      codeLabel: 'VIP 예약 고유 코드',
      copyBtn: '코드 복사',
      copiedBtn: '복사 완료!',
      nameRow: '신청자 성함',
      phoneRow: '예약 연락처',
      programRow: '선택 프로그램',
      doneBtn: '확인 완료'
    },
    footer: {
      brandSub: '일본 후생노동성 제2종 인가 텐진 홀리스틱 뷰티 클리닉 & AS Medical Support CPC 제휴',
      privacy: '개인정보처리방침',
      medicalLaw: '의료법 준수고지',
      mhlwCheck: '후생노동성 인가코드 조회',
      rights: '© 2026 RaphaCell The Private. All rights reserved.',
      disclaimer: '본 웹사이트의 임상 데이터 및 인가 코드는 일본 후생노동성 재생의료 심의 결과에 기반합니다.'
    }
  },

  ja: {
    langLabel: '日本語',
    nav: {
      authority: '医師団・権威',
      technology: '96.8% 生細胞技術',
      programs: '治療プログラム',
      globalLoop: 'グローバルループ',
      clinicalCases: '臨床症例',
      vipReservation: 'VIP相談',
      mhlwBadge: '厚生労働省 第2種認可',
      ctaBtn: '1:1 プライベート相談',
      mobileAuthority: '医師団および学術的権威（金応錫 学会長）',
      mobileTech: '96.8% 生細胞技術（AS Medical CPC）',
      mobilePrograms: '治療プログラム（厚労省認可）',
      mobileLoop: '日韓グローバルワンストップループ',
      mobileCases: '臨床症例 & バイオマーカー',
      mobileReserve: 'VIP非公開相談予約',
      mobileCtaBtn: 'VIP 1:1 非公開相談予約'
    },
    hero: {
      badge: '日本厚生労働省 第2種公式認可 天神ホリスティックビューティークリニック 提携',
      title1: 'わずか4時間、96.8% 生細胞の奇跡 —',
      title2: '日韓最高峰の権威が保証する<br />VVIP再生医療',
      desc: '凍結による細胞損失なく、<strong class="text-brand-goldLight font-semibold">AS Medical Support CPCの3D不織布抽出法</strong>により、生きたままの<strong class="text-brand-goldLight font-semibold">96.8%新鮮生細胞</strong>を当日精密投与。<br class="hidden sm:inline" />大韓幹細胞治療学会長 金応錫（キム・ウンソク）院長による1:1事前精密スクリーニング・デュアルゲートシステム。',
      primaryCta: 'VIP 1:1 非公開相談予約',
      secondaryCta: '3大主力治療プログラムを見る',
      stat1Val: '96.8%',
      stat1Lbl: '生細胞生存率 (無凍結 3D)',
      stat2Val: 'Class 2',
      stat2Lbl: '厚労省 第2種正式認可',
      stat3Val: 'Dual-Gate',
      stat3Lbl: '日韓 2重精密事前スクリーニング',
      stat4Val: 'AS Medical',
      stat4Lbl: 'CPC グローバル細胞加工培養パートナー'
    },
    authority: {
      pill: 'Academic & Clinical Authority',
      title: '日韓最高峰の権威を誇る再生医学碩学医師団',
      desc: '大韓幹細胞治療学会長 金応錫院長の1:1事前精密スクリーニングと、日本厚生労働省認可 天神ホリスティックビューティークリニックの最高峰融合。',
      doc1Role: '韓国事前統括医',
      doc1Name: '金応錫 院長 (Dr. Kim Eung-seok)',
      doc1Title: '内科専門医 · 大韓幹細胞治療学会 会長',
      doc1Quote: '「1:1 Pre-screening Dual-Gate System 創案」',
      doc1P1: '大韓幹細胞治療学会 会長（現職）',
      doc1P2: '内科専門医として代謝・心血管・自己免疫バイオマーカーを1:1事前精密スクリーニング',
      doc1P3: '患者別の最適細胞投与量および標的経路を事前オーダーメイド設計',
      doc1P4: '施術後1・3・6ヶ月のバイオマーカー追跡分析レポート専任',
      doc2Role: '日本現地施術クリニック',
      doc2Name: '天神ホリスティックビューティークリニック',
      doc2Title: '福岡天神 · 日本厚生労働省 第2種正式認可',
      doc2Quote: '厚労省 計画番号: PB7230009 / PB7200020',
      doc2P1: '日本 再生医療等安全性確保法 第2種 正式認可',
      doc2P2: '日本最高峰の無菌手術室およびVVIP専用プライベートリカバリスイート完備',
      doc2P3: '自己脂肪採取から静脈・局所精密投与まで4時間ダイレクト完了',
      doc2P4: '福岡空港直結 VIP専用リムジン送迎および専任通訳完全同行',
      doc3Role: '公式CPC培養パートナー',
      doc3Name: 'AS Medical Support CPC',
      doc3Title: '日本厚生労働省 特定細胞加工物製造許可施設',
      doc3Quote: '特許技術: 3D不織布高純度生細胞抽出法',
      doc3P1: '96.8% 平均生細胞生存率 公認FACS計測保証',
      doc3P2: 'Class 100 無菌クリーンルーム GMP培養施設完備',
      doc3P3: '凍結剤（DMSO）不使用の100%新鮮生細胞即時分離プロセス',
      doc3P4: '国際標準 ISO 14644-1 認証 細胞加工センター',
      dualGateTitle: '金応錫 会長の1:1 Pre-screening デュアルゲート(Dual-Gate)システムとは？',
      dualGateDesc: '無分別な施術を排し、[Gate 1] 韓国での精密内科血液・免疫スクリーニングで適格性を厳格判定後、[Gate 2] 日本天神クリニックで1:1カスタムプロトコルにより安全に施術を行う国内唯一の最高峰安全検証システムです。',
      gate1Badge: 'Gate 1: ソウル精密内科スクリーニング',
      gate2Badge: 'Gate 2: 日本天神 96.8%生細胞施術'
    },
    technology: {
      pill: 'AS Medical Support CPC Bio-Technology',
      title: 'なぜ凍結細胞ではなく <span class="text-gold-gradient">96.8% 新鮮生細胞</span>なのか？',
      desc: 'AS Medical Support CPCの特許技術である3D不織布抽出法（3D Non-woven Fabric Extraction）により、細胞破壊と化学凍結剤（DMSO）による損傷を完全に克服しました。',
      feat1Title: '3D不織布 立体抽出技術',
      feat1Desc: '遠心分離の物理的せん断応力による細胞損傷を防ぎ、3次元多孔性不織布フィルターマトリックスにより高活性未分化幹細胞のみを無傷で抽出。',
      feat2Title: '96.8% 公認生存率 (FACS検証)',
      feat2Desc: 'マイナス196度で凍結せず4時間以内に即時投与し、ミトコンドリア呼吸活性およびテロメア損傷を根本的に保全。',
      feat3Title: 'パラクライン成長因子 3.8倍',
      feat3Desc: '生きた新鮮生細胞が血流および標的組織に到達後、高濃度再生因子（VEGF, HGF, IGF-1）を放出し自己修復を促進。',
      compLeftBadge: 'RPC プレミアム基準',
      compLeftTitle: 'AS Medical 96.8% 新鮮生細胞',
      compLeftSub: '3D不織布抽出 & 4時間無凍結ダイレクト移植',
      compLeftP1T: '平均細胞生存率 96.8% 保全',
      compLeftP1D: '抽出直後、無凍結のまま培養し細胞膜破裂およびミトコンドリア損傷ゼロ',
      compLeftP2T: '化学凍結剤 (DMSO) 100% 不使用',
      compLeftP2D: '毒性保存剤への暴露がなく、血管内投与時の炎症や悪寒、副作用を完全排除',
      compLeftP3T: '3D不織布フィルターでSVF純度を最大化',
      compLeftP3D: '血球不純物を完全に除去し、高活性幹細胞密度を3.2倍向上',
      compRightTitle: '一般的な市販 凍結保存幹細胞',
      compRightSub: '液体窒素保存後の解凍方式',
      compRightP1T: '解凍時 生存率が40〜60%へ急減',
      compRightP1D: '凍結・解凍ショックによる細胞膜破壊および遺伝子微小変異のリスク',
      compRightP2T: '化学凍結剤 (DMSO) 残留リスク',
      compRightP2D: '細胞洗浄後も微量残留し血管収縮や倦怠感を引き起こす可能性',
      compRightP3T: '細胞活性度および分化能力の著しい低下',
      compRightP3D: '体内投与後、70%以上の細胞が標的臓器到達前にマクロファージにより消滅',
      timelineTitle: 'わずか4時間の無凍結ワンストッププロセス (4-Hour Live Protocol)',
      time1T: '低侵襲 脂肪採取',
      time1D: '天神クリニック専任執刀医が15分以内に高品質自己脂肪を安全採取',
      time2T: '3D不織布 超精密分離',
      time2D: 'AS Medical CPC無菌クリーンルームにてSVFおよび生細胞を無傷で分離',
      time3T: '96.8% 活性検証',
      time3D: 'フローサイトメーター（FACS）によりリアルタイム生存率96.8%を即時確認',
      time4T: '標的精密投与',
      time4D: '静脈および局所標的部位へ100%新鮮生細胞を即時投与しリカバリ'
    },
    programs: {
      pill: 'MHLW Authorized Programs',
      title: '日本厚生労働省 認可 3大精密再生医療',
      desc: 'カードをクリックすると、公認認可番号、主要バイオマーカー臨床データ、詳細プロトコルをご確認いただけます。',
      cardDetailBtn: '詳細バイオマーカーデータを見る',
      card1Code: '認可 PB7230009',
      card1Type: '第2種 再生医療',
      card1Title: '代謝疾患 糖尿病・肝機能再生',
      card1Desc: 'インスリン抵抗性改善、非アルコール性脂肪肝（NAFLD）および肝機能数値の正常化、膵臓ベータ細胞修復。',
      card1Snip1Lbl: 'HbA1c (糖化ヘモグロビン)',
      card1Snip2Lbl: 'AST / ALT 肝機能数値',
      card2Code: '認可 PB7200020',
      card2Type: '第3種 再生医療',
      card2Title: '真皮幹細胞 肌アンチエイジング',
      card2Desc: '自己真皮線維芽細胞再建、コラーゲン3重密度復元、深いシワおよび老化肌バリアの根本再生。',
      card2Snip1Lbl: 'VAS 弾力満足度',
      card2Snip2Lbl: '真皮密度向上',
      card3Code: '認可 PB7230008',
      card3Type: '第3種 再生医療',
      card3Title: '超高活性 NK免疫細胞治療',
      card3Desc: '自己NK細胞20億〜50億個を2週間無菌高純度大量増殖、変異細胞殺傷能力を8倍極大化。',
      card3Snip1Lbl: 'NK細胞活性度',
      card3Snip2Lbl: 'IFN-γ 分泌能'
    },
    globalLoop: {
      pill: 'Global VIP Concierge Loop',
      title: 'ソウル-福岡天神 ワンストッププレミアムループ',
      desc: '韓国・金応錫院長の事前精密問診から、日本・天神ホリスティッククリニックでの施術、帰国後のアフターモニタリングまで全行程を完全サポート。',
      s1Tag: 'STEP 01 (SEOUL)',
      s1Title: '金応錫 院長 1:1事前問診',
      s1Desc: '血液バイオマーカー分析および内科的スクリーニングによる最適施術適格性判定。',
      s1Meta: 'ソウルVIP相談室 (1〜2時間)',
      s2Tag: 'STEP 02 (VIP TRANSIT)',
      s2Title: 'ファストトラック & 専任エスコート',
      s2Desc: '福岡空港直結VIPリムジン送迎および専任通訳による1:1同行。',
      s2Meta: '福岡天神クリニック直行',
      s3Tag: 'STEP 03 (TENJIN CLINIC)',
      s3Title: '96.8% 生細胞 当日施術',
      s3Desc: 'AS Medical CPC 3D分離 96.8%生細胞を無凍結状態で4時間以内に標的投与。',
      s3Meta: '当日4時間以内に完了 & 当日回復',
      s4Tag: 'STEP 04 (SEOUL FOLLOW-UP)',
      s4Title: '定期バイオマーカー追跡レポート',
      s4Desc: '帰国後1ヶ月、3ヶ月、6ヶ月の定期血液および細胞活性改善レポートを発行。',
      s4Meta: '金応錫 会長専任アフターケア'
    },
    clinicalCases: {
      pill: 'Evidence-Based Clinical Records',
      title: '実際の患者臨床症例 & バイオマーカー改善データ',
      desc: '推測ではなく、客観的な血液・生体バイオマーカー数値で証明されたRaphaCell The Privateの独歩的治療結果です。',
      tab1: '症例 1: 重症糖尿病 & 肝機能',
      tab2: '症例 2: 顔面真皮老化復元',
      tab3: '症例 3: 超高活性NK免疫再建',
      c1Tag: 'CASE RECORD #M-2025-081',
      c1Title: '58歳 男性 | 10年難治性2型糖尿病および脂肪肝炎',
      c1Sub: 'インスリン抵抗性克服および肝機能正常化のため自己生細胞1億2千万個を標的投与',
      c1Badge: '治療12週後 インスリン注射・内服薬 70%減量',
      c1M1L: 'HbA1c (糖化ヘモグロビン)',
      c1M1N: '正常範囲(5.7%未満)近傍へ到達',
      c1M2L: 'AST / ALT (肝障害指標)',
      c1M2N: '完全正常値回復 (脂肪肝炎消失)',
      c1M3L: 'HOMA-IR (インスリン抵抗性)',
      c1M3N: '膵臓インスリン感受性 62%改善',
      c2Tag: 'CASE RECORD #D-2025-114',
      c2Title: '47歳 女性 | 急激な顔面弾力喪失および深部真皮萎縮',
      c2Sub: '自己線維芽細胞および未分化生細胞を顔面全層へ3D精密マルチレイヤー注入',
      c2Badge: '超音波 真皮厚 42%増加を確認',
      c2M1L: '超音波 真皮密度 (Density)',
      c2M1N: 'コラーゲン・エラスチン基質層 完全復元',
      c2M2L: 'VAS 視覚弾力満足度指数',
      c2M2N: '患者主観的弾力満足度 最高評価',
      c2M3L: '経表皮水分蒸散量 (TEWL)',
      c2M3N: '皮膚バリア保湿力 59%強化',
      c3Tag: 'CASE RECORD #NK-2025-209',
      c3Title: '62歳 男性 | 慢性免疫低下症および易感染・慢性疲労',
      c3Sub: '自己NK細胞38億個を2週間超高活性培養後、静脈全身リンパ循環投与',
      c3Badge: 'NK活性度 正常値比 3.5倍超過',
      c3M1L: 'NK細胞活性度 (NK Activity)',
      c3M1N: '免疫殺傷活性 10.4倍極大化',
      c3M2L: 'IFN-γ (インターフェロンγ) 分泌',
      c3M2N: '全身免疫防衛機構 即時活性化',
      c3M3L: '慢性疲労度指数 (FAS)',
      c3M3N: '身体活力および睡眠の質 80%向上'
    },
    reservation: {
      pill: 'Private VIP Reservation',
      title: 'VIP 1:1 非公開プライベート相談予約',
      desc: 'すべての情報は医療法および個人情報保護法に則り100%暗号化され、金応錫会長専任医療チームにのみ安全に伝達されます。',
      nameLabel: 'お名前 (Name)',
      namePlaceholder: '山田 太郎 (またはローマ字氏名)',
      phoneLabel: 'ご連絡先 (Mobile Phone)',
      programLabel: 'ご希望の治療プログラム',
      programPlaceholder: '相談をご希望のプログラムを選択してください',
      programOpt1: '代謝疾患 糖尿病・肝機能再生プログラム (認可 PB7230009)',
      programOpt2: '真皮幹細胞 肌アンチエイジングプログラム (認可 PB7200020)',
      programOpt3: '超高活性 自己NK免疫細胞治療 (認可 PB7230008)',
      programOpt4: 'VVIP 複合全身幹細胞 & NK統合再生パッケージ',
      dateLabel: 'ご希望の事前相談日',
      timeLabel: 'ご希望の時間帯',
      timeOpt1: '午前 10:00 - ソウルVIPプライベートルーム',
      timeOpt2: '午後 02:00 - ソウルVIPプライベートルーム',
      timeOpt3: '午後 04:00 - ソウルVIPプライベートルーム',
      timeOpt4: '午後 06:30 - 夜間非公開VVIPセッション',
      notesLabel: '現在の健康状態および主な既往歴 (任意)',
      notesPlaceholder: '現在診断されている疾患（糖尿病、肝機能異常、免疫低下など）、服薬中の薬剤、ご希望の治療目標をご記入いただくと、金応錫会長専任チームが1:1事前分析資料を準備いたします。',
      nameError: 'お名前を2文字以上で入力してください。',
      phoneError: '正確な携帯電話番号を入力してください。',
      privacyLabel: '[必須] 個人情報の収集およびVIP専任医療コンシェルジュ相談案内のための利用に同意します。(収集項目: 氏名、連絡先、希望相談日程。目的: 1:1個別医療相談および日程調整)',
      submitBtn: 'VIP 1:1 非公開相談を申し込む'
    },
    modal: {
      authLabel: 'MHLW Official Authorized',
      biomarkerHeader: '主要臨床バイオマーカー (Biomarkers)',
      protocolHeader: '詳細施術プロトコルおよび特徴',
      reserveBtn: 'このプログラムで相談予約',
      closeBtn: '閉じる',
      confirmTitle: '相談予約が完了いたしました',
      confirmSubtitle: '金応錫会長専任VIPコンシェルジュマネージャーより、ご記載いただいた連絡先へ2時間以内にお電話にてご連絡いたします。',
      confirmBadge: 'VIP RESERVATION CONFIRMED',
      codeLabel: 'VIP予約固有コード',
      copyBtn: 'コードをコピー',
      copiedBtn: 'コピー完了!',
      nameRow: 'お申込者名',
      phoneRow: 'ご予約連絡先',
      programRow: '選択プログラム',
      doneBtn: '確認完了'
    },
    footer: {
      brandSub: '日本厚生労働省 第2種認可 天神ホリスティックビューティークリニック & AS Medical Support CPC 提携',
      privacy: 'プライバシーポリシー',
      medicalLaw: '医療法遵守告知',
      mhlwCheck: '厚労省認可コード照会',
      rights: '© 2026 RaphaCell The Private. All rights reserved.',
      disclaimer: '本ウェブサイトの臨床データおよび認可コードは、日本厚生労働省再生医療審議結果に基づいています。'
    }
  },

  en: {
    langLabel: 'English',
    nav: {
      authority: 'Medical Leadership',
      technology: '96.8% Live Cell Tech',
      programs: 'Programs',
      globalLoop: 'Global Loop',
      clinicalCases: 'Clinical Cases',
      vipReservation: 'VIP Inquiry',
      mhlwBadge: 'Japan MHLW Class 2 Certified',
      ctaBtn: '1:1 Private Inquiry',
      mobileAuthority: 'Medical Leadership (Dr. Kim Eung-seok)',
      mobileTech: '96.8% Live Cell Tech (AS Medical CPC)',
      mobilePrograms: 'Authorized Programs (MHLW Approved)',
      mobileLoop: 'KR-JP Global Concierge Loop',
      mobileCases: 'Clinical Cases & Biomarkers',
      mobileReserve: 'VIP Confidential Reservation',
      mobileCtaBtn: 'Book VIP 1:1 Private Consultation'
    },
    hero: {
      badge: 'Partnered with Tenjin Holistic Beauty Clinic — Japan MHLW Class 2 Certified',
      title1: 'In Just 4 Hours, 96.8% Live Cell Miracle —',
      title2: 'Premier VVIP Regenerative Medicine<br />Endorsed by Top Authorities',
      desc: 'With zero frozen cell loss, <strong class="text-brand-goldLight font-semibold">fresh 96.8% live cells extracted via AS Medical Support CPC\'s 3D non-woven method</strong> are administered on the same day.<br class="hidden sm:inline" />Directed by Dr. Kim Eung-seok, President of Korean Society for Stem Cell Therapy, via the 1:1 Pre-screening Dual-Gate System.',
      primaryCta: 'Book VIP 1:1 Private Consultation',
      secondaryCta: 'Explore 3 Authorized Programs',
      stat1Val: '96.8%',
      stat1Lbl: 'Live Cell Viability (Non-frozen 3D)',
      stat2Val: 'Class 2',
      stat2Lbl: 'MHLW Class 2 Official Approval',
      stat3Val: 'Dual-Gate',
      stat3Lbl: 'KR-JP Dual-Gate Pre-screening',
      stat4Val: 'AS Medical',
      stat4Lbl: 'CPC Global Bio-Partner'
    },
    authority: {
      pill: 'Academic & Clinical Authority',
      title: 'World-Class Academic Leaders in Regenerative Medicine',
      desc: 'Seamless integration between Dr. Kim Eung-seok\'s 1:1 Pre-screening in Seoul and Japan MHLW Class 2 certified Tenjin Holistic Beauty Clinic.',
      doc1Role: 'Chief Pre-Screening Physician',
      doc1Name: 'Dr. Kim Eung-seok (M.D., Ph.D.)',
      doc1Title: 'Internal Medicine Specialist · President, Korean Society for Stem Cell Therapy',
      doc1Quote: '"Creator of the 1:1 Pre-screening Dual-Gate System"',
      doc1P1: 'President, Korean Society for Stem Cell Therapy (Incumbent)',
      doc1P2: 'Comprehensive 1:1 internal medicine pre-screening for metabolic, cardiac & immune biomarkers',
      doc1P3: 'Customized dosage & targeted delivery route design per patient',
      doc1P4: 'Dedicated post-treatment follow-up biomarker analysis at 1, 3 & 6 months',
      doc2Role: 'Clinical Treatment Facility in Japan',
      doc2Name: 'Tenjin Holistic Beauty Clinic',
      doc2Title: 'Fukuoka Tenjin · Japan MHLW Class 2 Officially Certified',
      doc2Quote: 'MHLW Plan Codes: PB7230009 / PB7200020',
      doc2P1: 'Officially licensed under Japan\'s Act on the Safety of Regenerative Medicine (Class 2)',
      doc2P2: 'Equipped with world-class aseptic surgical suites & VVIP private recovery suites',
      doc2P3: 'Direct 4-hour completion from autologous fat harvest to targeted intravenous infusion',
      doc2P4: 'Direct airport VVIP limousine transfer & dedicated bilingual medical concierges',
      doc3Role: 'Official CPC Bio-Partner',
      doc3Name: 'AS Medical Support CPC',
      doc3Title: 'Japan MHLW Licensed Cell Processing Facility',
      doc3Quote: 'Patented: 3D Non-woven Fabric High-Purity Live Cell Extraction',
      doc3P1: '96.8% Average Live Cell Viability certified via flow cytometry (FACS)',
      doc3P2: 'Equipped with Class 100 GMP cleanroom cell culture facilities',
      doc3P3: '100% DMSO-free fresh live cell immediate separation protocol',
      doc3P4: 'International ISO 14644-1 certified cell processing center',
      dualGateTitle: 'What is Dr. Kim Eung-seok\'s 1:1 Pre-screening Dual-Gate System?',
      dualGateDesc: 'Eliminating indiscriminate procedures, [Gate 1] rigorously screens internal medicine & immune biomarkers in Seoul for patient eligibility, followed by [Gate 2] safe, bespoke administration at Tenjin Clinic in Japan.',
      gate1Badge: 'Gate 1: Seoul Internal Medicine Screening',
      gate2Badge: 'Gate 2: Japan Tenjin 96.8% Live Cell Procedure'
    },
    technology: {
      pill: 'AS Medical Support CPC Bio-Technology',
      title: 'Why Fresh <span class="text-gold-gradient">96.8% Live Cells</span> over Cryo-Preserved Cells?',
      desc: 'AS Medical Support CPC\'s patented 3D Non-woven Fabric Extraction method eliminates mechanical cell destruction and toxic DMSO cryo-preservative damage.',
      feat1Title: '3D Non-Woven Fabric Extraction',
      feat1Desc: 'Prevents shear stress cell rupture from harsh centrifugation, gently harvesting pristine undifferentiated stem cells via a 3D porous matrix.',
      feat2Title: '96.8% Certified Viability (FACS)',
      feat2Desc: 'Administered within 4 hours without freezing at -196°C, preserving mitochondrial respiration and telomere integrity.',
      feat3Title: '3.8x Paracrine Growth Factor Output',
      feat3Desc: 'Fresh live cells actively home to damaged tissues, immediately releasing vital regenerative factors (VEGF, HGF, IGF-1).',
      compLeftBadge: 'RPC Premium Standard',
      compLeftTitle: 'AS Medical 96.8% Fresh Live Cells',
      compLeftSub: '3D Non-woven Extraction & 4-Hour Non-Frozen Protocol',
      compLeftP1T: '96.8% Mean Cell Viability Preserved',
      compLeftP1D: 'Zero cell membrane rupture or mitochondrial damage with non-frozen processing',
      compLeftP2T: '100% DMSO Chemical Cryo-Protectant Free',
      compLeftP2D: 'No toxic preservative exposure, eliminating intravenous inflammation, chills & side effects',
      compLeftP3T: 'Maximized SVF Purity via 3D Filter',
      compLeftP3D: 'Completely filters out blood debris, enhancing active stem cell density by 3.2x',
      compRightTitle: 'Conventional Frozen Cryo-Preserved Cells',
      compRightSub: 'Liquid Nitrogen Storage & Thawing Process',
      compRightP1T: 'Viability Drops to 40–60% Upon Thawing',
      compRightP1D: 'High risk of cellular rupture and micro-genomic mutations during freezing/thawing shock',
      compRightP2T: 'Residual Chemical Cryoprotectant (DMSO)',
      compRightP2D: 'Trace chemical toxins may remain, potentially triggering vascular spasm and fatigue',
      compRightP3T: 'Marked Decline in Cellular Potency',
      compRightP3D: 'Over 70% of thawed cells are cleared by macrophages prior to reaching target organs',
      timelineTitle: 'The 4-Hour Non-Frozen One-Stop Protocol',
      time1T: 'Minimally Invasive Harvest',
      time1D: 'Dedicated surgeon safely collects autologous micro-fat in 15 minutes at Tenjin Clinic',
      time2T: '3D Non-Woven Precision Isolation',
      time2D: 'Isolated cleanly inside AS Medical CPC Class 100 cleanrooms without cell stress',
      time3T: '96.8% Viability FACS Verification',
      time3D: 'Real-time FACS flow cytometry confirms 96.8% live cell viability on site',
      time4T: 'Targeted Precision Infusion',
      time4D: '100% fresh live cells infused directly via intravenous and localized routes'
    },
    programs: {
      pill: 'MHLW Authorized Programs',
      title: '3 Japan MHLW Officially Approved Regenerative Therapies',
      desc: 'Click each card to inspect official approval codes, clinical biomarker results, and protocol specifications.',
      cardDetailBtn: 'View Clinical Biomarker Details',
      card1Code: 'Approval PB7230009',
      card1Type: 'Class 2 Regenerative Medicine',
      card1Title: 'Metabolic, Diabetic & Hepatic Therapy',
      card1Desc: 'Reverses insulin resistance, normalizes NAFLD & liver enzymes, and restores pancreatic beta-cell function.',
      card1Snip1Lbl: 'HbA1c (Glycated Hemoglobin)',
      card1Snip2Lbl: 'AST / ALT Liver Enzymes',
      card2Code: 'Approval PB7200020',
      card2Type: 'Class 3 Regenerative Medicine',
      card2Title: 'Dermal Stem Cell Anti-Aging',
      card2Desc: 'Reconstructs autologous dermal fibroblasts, restores 3D collagen matrix density, and rejuvenates deep structural skin layers.',
      card2Snip1Lbl: 'VAS Elasticity Rating',
      card2Snip2Lbl: 'Dermal Density Increase',
      card3Code: 'Approval PB7230008',
      card3Type: 'Class 3 Regenerative Medicine',
      card3Title: 'Ultra-Activated NK Immunotherapy',
      card3Desc: 'Expands 2–5 billion autologous NK cells over 2 weeks in aseptic GMP culture, increasing abnormal cell cytotoxicity by 8x.',
      card3Snip1Lbl: 'NK Cell Activity',
      card3Snip2Lbl: 'IFN-γ Secretion'
    },
    globalLoop: {
      pill: 'Global VIP Concierge Loop',
      title: 'Seoul–Fukuoka Tenjin One-Stop Premium Loop',
      desc: 'Seamless full-itinerary accompaniment from Dr. Kim Eung-seok\'s pre-screening in Seoul to Tenjin Clinic in Japan and post-treatment monitoring.',
      s1Tag: 'STEP 01 (SEOUL)',
      s1Title: '1:1 Consultation with Dr. Kim',
      s1Desc: 'Internal medicine & biomarker assessment to determine precise treatment eligibility.',
      s1Meta: 'Seoul VIP Consultation Suite (1–2 hrs)',
      s2Tag: 'STEP 02 (VIP TRANSIT)',
      s2Title: 'Fast-Track & VIP Escort',
      s2Desc: 'Direct airport limousine transfer & dedicated bilingual medical concierge escort.',
      s2Meta: 'Direct transfer to Tenjin Clinic',
      s3Tag: 'STEP 03 (TENJIN CLINIC)',
      s3Title: '96.8% Live Cell Same-Day Treatment',
      s3Desc: 'AS Medical CPC 3D-isolated 96.8% live cells infused in non-frozen state within 4 hours.',
      s3Meta: 'Completed in 4 hours & same-day recovery',
      s4Tag: 'STEP 04 (SEOUL FOLLOW-UP)',
      s4Title: 'Follow-up Biomarker Reports',
      s4Desc: 'Comprehensive cellular vitality & blood biomarker reports issued at 1, 3, and 6 months.',
      s4Meta: 'Dedicated care by Dr. Kim Eung-seok'
    },
    clinicalCases: {
      pill: 'Evidence-Based Clinical Records',
      title: 'Real Patient Clinical Case Records & Biomarkers',
      desc: 'Objective clinical evidence verified by verifiable blood and tissue biomarkers at RaphaCell The Private.',
      tab1: 'Case 1: Severe Diabetes & Liver',
      tab2: 'Case 2: Facial Dermal Rejuvenation',
      tab3: 'Case 3: Ultra-Activated NK Immunity',
      c1Tag: 'CASE RECORD #M-2025-081',
      c1Title: '58-year-old Male | 10-year Refractory Type 2 Diabetes & NASH',
      c1Sub: '120M autologous fresh live cells infused for insulin sensitivity & liver regeneration',
      c1Badge: '70% Reduction in Insulin & Oral Medications at 12 Weeks',
      c1M1L: 'HbA1c (Glycated Hemoglobin)',
      c1M1N: 'Near-normal range (<5.7%) achieved',
      c1M2L: 'AST / ALT (Liver Enzymes)',
      c1M2N: 'Full normalization (Steatohepatitis resolved)',
      c1M3L: 'HOMA-IR (Insulin Resistance)',
      c1M3N: '62% Improvement in Pancreatic Sensitivity',
      c2Tag: 'CASE RECORD #D-2025-114',
      c2Title: '47-year-old Female | Severe Loss of Facial Elasticity & Dermal Atrophy',
      c2Sub: '3D multilayer micro-infusion of autologous fibroblasts & live stem cells',
      c2Badge: 'Ultrasound Confirms +42% Dermal Thickness Increase',
      c2M1L: 'Ultrasound Dermal Density',
      c2M1N: 'Full restoration of collagen & elastin matrix',
      c2M2L: 'VAS Elasticity Satisfaction Score',
      c2M2N: 'Top tier (9.4/10) subjective patient rating',
      c2M3L: 'Transepidermal Water Loss (TEWL)',
      c2M3N: 'Skin barrier moisture retention improved by 59%',
      c3Tag: 'CASE RECORD #NK-2025-209',
      c3Title: '62-year-old Male | Chronic Immunodeficiency & Severe Chronic Fatigue',
      c3Sub: '3.8 billion ultra-activated autologous NK cells infused via lymphatic route',
      c3Badge: 'NK Cytotoxic Activity 3.5x Above Normal Baseline',
      c3M1L: 'NK Cell Activity',
      c3M1N: 'Cytotoxic killing capability multiplied by 10.4x',
      c3M2L: 'IFN-γ (Interferon-Gamma) Output',
      c3M2N: 'Immediate systemic immune defense activation',
      c3M3L: 'Fatigue Assessment Scale (FAS)',
      c3M3N: 'Physical vitality & sleep quality improved by 80%'
    },
    reservation: {
      pill: 'Private VIP Reservation',
      title: 'VIP 1:1 Confidential Private Consultation',
      desc: 'All personal information is 100% encrypted in compliance with medical privacy laws and routed exclusively to Dr. Kim Eung-seok\'s clinical team.',
      nameLabel: 'Full Name',
      namePlaceholder: 'John Doe (or full legal name)',
      phoneLabel: 'Mobile Phone',
      programLabel: 'Preferred Treatment Program',
      programPlaceholder: 'Please select your program of interest',
      programOpt1: 'Metabolic, Diabetes & Liver Program (Approval PB7230009)',
      programOpt2: 'Dermal Stem Cell Anti-Aging Program (Approval PB7200020)',
      programOpt3: 'Ultra-Activated NK Immunotherapy (Approval PB7230008)',
      programOpt4: 'VVIP Whole-Body Stem Cell & NK Integrated Package',
      dateLabel: 'Preferred Consultation Date',
      timeLabel: 'Preferred Time Slot',
      timeOpt1: '10:00 AM - Seoul VIP Private Suite',
      timeOpt2: '02:00 PM - Seoul VIP Private Suite',
      timeOpt3: '04:00 PM - Seoul VIP Private Suite',
      timeOpt4: '06:30 PM - Evening Confidential VVIP Session',
      notesLabel: 'Current Health Condition & Medical History (Optional)',
      notesPlaceholder: 'Please share any diagnosed conditions (diabetes, hepatic dysfunction, immune fatigue, etc.), current medications, or therapy goals for personalized pre-analysis.',
      nameError: 'Please enter a name with at least 2 characters.',
      phoneError: 'Please enter a valid mobile phone number.',
      privacyLabel: '[Required] I agree to the collection and use of personal data for 1:1 VIP medical concierge consultation. (Items: Name, Contact, Preferred Date. Purpose: Personalized medical inquiry & scheduling)',
      submitBtn: 'Submit VIP 1:1 Private Consultation Request'
    },
    modal: {
      authLabel: 'MHLW Official Authorized',
      biomarkerHeader: 'Primary Clinical Biomarkers',
      protocolHeader: 'Detailed Treatment Protocol & Highlights',
      reserveBtn: 'Book Consultation for This Program',
      closeBtn: 'Close',
      confirmTitle: 'VIP Reservation Received',
      confirmSubtitle: 'A dedicated VIP medical concierge manager will reach out to you via phone within 2 hours.',
      confirmBadge: 'VIP RESERVATION CONFIRMED',
      codeLabel: 'Encrypted VIP Reservation Code',
      copyBtn: 'Copy Code',
      copiedBtn: 'Copied!',
      nameRow: 'Applicant Name',
      phoneRow: 'Contact Phone',
      programRow: 'Selected Program',
      doneBtn: 'Done'
    },
    footer: {
      brandSub: 'Partnered with Tenjin Holistic Beauty Clinic (Japan MHLW Class 2 Certified) & AS Medical Support CPC',
      privacy: 'Privacy Policy',
      medicalLaw: 'Medical Compliance Notice',
      mhlwCheck: 'Verify MHLW Approval Codes',
      rights: '© 2026 RaphaCell The Private. All rights reserved.',
      disclaimer: 'All clinical biomarkers and approval codes on this site are based on official Japan MHLW regenerative medicine filings.'
    }
  }
};

// Program Data with multilingual support
const MULTI_PROGRAM_DATA = {
  ko: {
    metabolic: {
      code: 'PB7230009',
      type: '일본 후생노동성 제2종 재생의료계획 인가',
      title: '대사질환 당뇨·간기능 재생 솔루션',
      subtitle: 'Autologous Mesenchymal Stem Cell Therapy for Metabolic & Hepatic Regeneration',
      biomarkers: [
        { name: 'HbA1c (당화혈색소)', value: '8.8% → 6.1% (평균 -2.7%p 강하)' },
        { name: 'AST / ALT (간 효소 수치)', value: '78/84 → 24/22 U/L (완전 정상화)' },
        { name: 'HOMA-IR (인슐린 저항성)', value: '3.8 → 1.9 (48% 대폭 개선)' },
        { name: '공복 혈당 (Fasting Glucose)', value: '168 mg/dL → 104 mg/dL' }
      ],
      protocols: [
        'AS Medical Support CPC 3D 부직포 추출법으로 신선 미분화 줄기세포(SVF) 1억 개 이상 분리',
        '4시간 이내 무동결 상태로 텐진 클리닉에서 표적 정맥 주입 (Homing Effect 극대화)',
        '췌장 베타세포 인슐린 분비능 회복 및 간세포 재생 촉진 파라크라인 인자 방출',
        '김응석 회장 전담: 1회 집중 투여 후 1·3·6개월 바이오마커 추적 검진'
      ]
    },
    dermal: {
      code: 'PB7200020',
      type: '일본 후생노동성 제3종 재생의료계획 인가',
      title: '진피 줄기세포 & 피부 안티에이징',
      subtitle: 'Autologous Dermal Fibroblast & Stem Cell 3D Skin Matrix Regeneration',
      biomarkers: [
        { name: 'VAS 탄력 만족도 지표', value: '9.4 / 10.0 점 (최상위 만족도)' },
        { name: '초음파 진피 치밀도', value: '+340% 증가 (콜라겐 망상층 복원)' },
        { name: '경피 수분 손실도 (TEWL)', value: '62% 대폭 개선 (장벽 재건)' },
        { name: '피부 미세 주름 깊이', value: '평균 -43.5% 축소' }
      ],
      protocols: [
        '귀 뒤 미세 진피 조직에서 고활성 섬유아세포 및 줄기세포 선택적 분리',
        '콜라겐 Type I, III, VII 3중 합성 유도 무균 배양 프로토콜',
        '안면 진피 전층에 미세 타겟팅 3D 마이크로 주입 기술 적용',
        '추천 주기: 3회 프리미엄 사이클 권장 (반영구적 진피 재생)'
      ]
    },
    nk: {
      code: 'PB7230008',
      type: '일본 후생노동성 제3종 재생의료계획 인가',
      title: '초고활성 자가 NK 면역세포 치료',
      subtitle: 'Ultra-Activated Autologous NK Cell Immunotherapy & Systemic Boosting',
      biomarkers: [
        { name: 'NK 세포 활성도 (NK Activity)', value: '210 → 1,850 pg/mL (8.8배 초고활성)' },
        { name: 'IFN-γ (인터페론 감마) 분비', value: '7.2배 폭발적 증가' },
        { name: 'CD56+ CD16+ 발현 순도', value: '98.1% (고순도 표적 살상능)' },
        { name: '변이 및 비정상세포 살상능', value: '기존 대비 8.4배 증강' }
      ],
      protocols: [
        '환자 자가 말초혈액 50cc 채혈 후 2주간 AS Medical CPC 무균 환경에서 특수 활성화 증식',
        '단 2주 만에 20억~50억 개의 초고활성 NK세포로 1,000배 이상 대량 증폭',
        '체내 주입 시 전신 림프순환계를 통해 미세 변이세포 및 노화세포 즉각 탐색·제거',
        '추천 주기: 1사이클 3~6회 집중 면역 부스팅 프로토콜'
      ]
    }
  },
  ja: {
    metabolic: {
      code: 'PB7230009',
      type: '日本厚生労働省 第2種再生医療計画認可',
      title: '代謝疾患 糖尿病・肝機能再生ソリューション',
      subtitle: 'Autologous Mesenchymal Stem Cell Therapy for Metabolic & Hepatic Regeneration',
      biomarkers: [
        { name: 'HbA1c (糖化ヘモグロビン)', value: '8.8% → 6.1% (平均 -2.7%p 低下)' },
        { name: 'AST / ALT (肝機能数値)', value: '78/84 → 24/22 U/L (完全正常化)' },
        { name: 'HOMA-IR (インスリン抵抗性)', value: '3.8 → 1.9 (48% 大幅改善)' },
        { name: '空腹時血糖 (Fasting Glucose)', value: '168 mg/dL → 104 mg/dL' }
      ],
      protocols: [
        'AS Medical Support CPC 3D不織布抽出法により新鮮未分化幹細胞(SVF)1億個以上を分離',
        '4時間以内、無凍結状態で天神クリニックにて標的静脈投与（ホーミング効果最大化）',
        '膵臓ベータ細胞インスリン分泌能回復および肝細胞再生促進パラクライン因子放出',
        '金応錫会長専任: 1回集中投与後、1・3・6ヶ月のバイオマーカー追跡診断'
      ]
    },
    dermal: {
      code: 'PB7200020',
      type: '日本厚生労働省 第3種再生医療計画認可',
      title: '真皮幹細胞 & 肌アンチエイジング',
      subtitle: 'Autologous Dermal Fibroblast & Stem Cell 3D Skin Matrix Regeneration',
      biomarkers: [
        { name: 'VAS 弾力満足度指数', value: '9.4 / 10.0 点 (最高満足度)' },
        { name: '超音波 真皮密度', value: '+340% 増加 (コラーゲン網状層復元)' },
        { name: '経表皮水分蒸散量 (TEWL)', value: '62% 大幅改善 (バリア再建)' },
        { name: '皮膚微細小ジワ深さ', value: '平均 -43.5% 縮小' }
      ],
      protocols: [
        '耳裏の微細真皮組織から高活性線維芽細胞および幹細胞を選択的分離',
        'コラーゲン Type I, III, VII 3重合成誘導 無菌培養プロトコル',
        '顔面真皮全層へ微細ターゲティング3Dマイクロ注入技術適用',
        '推奨サイクル: 3回プレミアムサイクル推奨（半永久的真皮再生）'
      ]
    },
    nk: {
      code: 'PB7230008',
      type: '日本厚生労働省 第3種再生医療計画認可',
      title: '超高活性 自己NK免疫細胞治療',
      subtitle: 'Ultra-Activated Autologous NK Cell Immunotherapy & Systemic Boosting',
      biomarkers: [
        { name: 'NK細胞活性度 (NK Activity)', value: '210 → 1,850 pg/mL (8.8倍 超高活性)' },
        { name: 'IFN-γ (インターフェロンγ) 分泌', value: '7.2倍 爆発的増加' },
        { name: 'CD56+ CD16+ 発現純度', value: '98.1% (高純度 標的殺傷能)' },
        { name: '変異細胞および異常細胞殺傷能', value: '従来比 8.4倍 増強' }
      ],
      protocols: [
        '患者自己末梢血50cc採血後、2週間AS Medical CPC無菌環境で特殊活性化増殖',
        'わずか2週間で20億〜50億個の超高活性NK細胞へ1,000倍以上大量増幅',
        '体内投与時、全身リンパ循環を通じて微細変異細胞および老化細胞を即時探索・除去',
        '推奨サイクル: 1サイクル3〜6回 集中免疫ブーストプロトコル'
      ]
    }
  },
  en: {
    metabolic: {
      code: 'PB7230009',
      type: 'Japan MHLW Class 2 Regenerative Plan Approved',
      title: 'Metabolic, Diabetes & Liver Regeneration Solution',
      subtitle: 'Autologous Mesenchymal Stem Cell Therapy for Metabolic & Hepatic Regeneration',
      biomarkers: [
        { name: 'HbA1c (Glycated Hemoglobin)', value: '8.8% → 6.1% (Mean -2.7%p reduction)' },
        { name: 'AST / ALT (Liver Enzymes)', value: '78/84 → 24/22 U/L (Full normalization)' },
        { name: 'HOMA-IR (Insulin Resistance)', value: '3.8 → 1.9 (48% Significant Improvement)' },
        { name: 'Fasting Glucose', value: '168 mg/dL → 104 mg/dL' }
      ],
      protocols: [
        'Isolation of over 100 million fresh undifferentiated live stem cells (SVF) via 3D method',
        'Targeted IV infusion within 4 hours in non-frozen state at Tenjin Clinic (Maximized Homing Effect)',
        'Restores pancreatic beta-cell insulin secretion & secretes paracrine factors for hepatocyte regeneration',
        'Directed by Dr. Kim Eung-seok: Follow-up biomarker tracking at 1, 3 & 6 months'
      ]
    },
    dermal: {
      code: 'PB7200020',
      type: 'Japan MHLW Class 3 Regenerative Plan Approved',
      title: 'Dermal Stem Cell & Skin Anti-Aging',
      subtitle: 'Autologous Dermal Fibroblast & Stem Cell 3D Skin Matrix Regeneration',
      biomarkers: [
        { name: 'VAS Elasticity Satisfaction', value: '9.4 / 10.0 (Top-tier satisfaction)' },
        { name: 'Ultrasound Dermal Density', value: '+340% increase (Collagen matrix restored)' },
        { name: 'Transepidermal Water Loss (TEWL)', value: '62% Significant Improvement (Barrier rebuilt)' },
        { name: 'Micro-Wrinkle Depth', value: 'Mean -43.5% reduction' }
      ],
      protocols: [
        'Selective isolation of highly active fibroblasts & stem cells from post-auricular tissue',
        'Aseptic culture protocol inducing triple synthesis of Collagen Type I, III, and VII',
        'High-precision 3D multilayer micro-infusion across all facial dermal layers',
        'Recommended cycle: 3-session premium series (Semi-permanent dermal rejuvenation)'
      ]
    },
    nk: {
      code: 'PB7230008',
      type: 'Japan MHLW Class 3 Regenerative Plan Approved',
      title: 'Ultra-Activated Autologous NK Immunotherapy',
      subtitle: 'Ultra-Activated Autologous NK Cell Immunotherapy & Systemic Boosting',
      biomarkers: [
        { name: 'NK Cell Activity', value: '210 → 1,850 pg/mL (8.8x Ultra-activated)' },
        { name: 'IFN-γ Secretion', value: '7.2x explosive surge' },
        { name: 'CD56+ CD16+ Purity', value: '98.1% (High-purity cytotoxic killing)' },
        { name: 'Mutant & Abnormal Cell Cytotoxicity', value: '8.4x augmented killing capacity' }
      ],
      protocols: [
        '50cc autologous peripheral blood harvested & expanded for 2 weeks in AS Medical CPC cleanroom',
        'Massive 1,000x proliferation into 2–5 billion ultra-active NK cells in just 2 weeks',
        'Upon IV infusion, circulates through systemic lymphatics to target and destroy abnormal cells',
        'Recommended cycle: 1 cycle of 3–6 intensive immune-boosting sessions'
      ]
    }
  }
};

let currentLanguage = 'ko';

function setLanguage(lang) {
  if (!['ko', 'ja', 'en'].includes(lang)) return;
  currentLanguage = lang;
  document.documentElement.lang = lang;
  try {
    localStorage.setItem('raphacell_lang', lang);
  } catch (e) {
    console.warn('localStorage not accessible:', e);
  }

  // Update language buttons visual active state
  ['ko', 'ja', 'en'].forEach(l => {
    const btn = document.getElementById(`lang-btn-${l}`);
    const mobileBtn = document.getElementById(`mobile-lang-btn-${l}`);
    
    if (btn) {
      if (l === lang) {
        btn.classList.add('bg-brand-gold', 'text-brand-dark', 'font-bold');
        btn.classList.remove('text-slate-300', 'hover:text-white');
      } else {
        btn.classList.remove('bg-brand-gold', 'text-brand-dark', 'font-bold');
        btn.classList.add('text-slate-300', 'hover:text-white');
      }
    }

    if (mobileBtn) {
      if (l === lang) {
        mobileBtn.classList.add('bg-brand-gold', 'text-brand-dark', 'font-bold');
        mobileBtn.classList.remove('text-slate-300', 'hover:text-white');
      } else {
        mobileBtn.classList.remove('bg-brand-gold', 'text-brand-dark', 'font-bold');
        mobileBtn.classList.add('text-slate-300', 'hover:text-white');
      }
    }
  });

  // Apply translations to all DOM elements with data-i18n
  const t = TRANSLATIONS_DATA[lang];
  if (!t) return;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const keyPath = el.getAttribute('data-i18n').split('.');
    let value = t;
    for (const k of keyPath) {
      if (value && value[k] !== undefined) {
        value = value[k];
      } else {
        value = null;
        break;
      }
    }
    if (value !== null) {
      if (el.hasAttribute('data-i18n-html')) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  });

  // Apply placeholder translations
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const keyPath = el.getAttribute('data-i18n-placeholder').split('.');
    let value = t;
    for (const k of keyPath) {
      if (value && value[k] !== undefined) {
        value = value[k];
      } else {
        value = null;
        break;
      }
    }
    if (value !== null) {
      el.setAttribute('placeholder', value);
    }
  });

  // Re-render open modal if active
  const programModal = document.getElementById('program-modal');
  if (programModal && !programModal.classList.contains('hidden') && typeof window.openProgramModal === 'function' && window.currentSelectedProgramKey) {
    window.openProgramModal(window.currentSelectedProgramKey);
  }

  // Re-render icons if needed
  if (window.lucide) {
    lucide.createIcons();
  }
}

// Auto-initialize saved or default language
function initI18n() {
  let savedLang = 'ko';
  try {
    savedLang = localStorage.getItem('raphacell_lang') || 'ko';
  } catch (e) {
    savedLang = 'ko';
  }
  setLanguage(savedLang);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initI18n);
} else {
  initI18n();
}

// Export for global access in index.html
window.TRANSLATIONS_DATA = TRANSLATIONS_DATA;
window.MULTI_PROGRAM_DATA = MULTI_PROGRAM_DATA;
window.setLanguage = setLanguage;
window.getCurrentLanguage = () => currentLanguage;
