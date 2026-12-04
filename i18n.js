// Multilingual Dictionary & Reactive i18n Engine for RaphaCell The Private

const TRANSLATIONS_DATA = {
  ko: {
    langLabel: '한국어',
    nav: {
      authority: "의료진",
      technology: "세포배양기술",
      programs: "재생의료프로그램",
      globalLoop: "한일연계프로그램",
      clinicalCases: "임상증례",
      vipReservation: "VIP상담",
      mhlwBadge: "일본 후생노동성 제2종 신고·수리",
      ctaBtn: "1:1 프라이빗 상담",
    },
    hero: {
      badge: '일본 후생노동성(MHLW) 제2종 신고·수리 후쿠오카 홀리스틱뷰티클리닉(HBC)',
      title1: '단 4시간, 96%이상 생세포시술 기술적용 —',
      title2: '라파셀 더 프라이빗: 체계적인 국내 진료와<br />일본 첨단 배양 기술이 함께하는 VVIP 재생의학',
      desc: '<span class="block text-[22px] leading-relaxed mb-2.5 break-keep text-slate-200" style="font-size: 22px;">일본의 세포배양가공시설 AS메디컬서포트(CPC*)에서 부직포로 추출·배양한 줄기세포를, 동결하지 않은 생세포 상태(생존율 96% 이상)로 받아 정맥 점적으로 투여합니다.</span><span class="block text-xs sm:text-[13px] text-slate-400 font-normal leading-relaxed break-keep mt-2 opacity-85" style="font-size: 13px;">*CPC는 Cell Processing Center(세포배양가공시설)로, 줄기세포나 면역세포를 무균 환경에서 분리·배양·가공하는 시설입니다.</span>',
      primaryCta: 'VVIP 1:1 비공개 상담 예약',
      secondaryCta: '세포배양기술',
      stat1Val: '96%이상',
      stat1Lbl: '생세포 생존율 (3D 무동결)',
      stat2Val: '제2종 재생의료',
      stat2Lbl: '일본 후생노동성 신고·수리',
      stat3Val: 'Dual-Gate',
      stat3Lbl: '한·일 듀얼게이트 안전 프로토콜',
      stat4Val: '자가지방 배양줄기세포',
      stat4Lbl: '글로벌 세포가공 CPC 제휴'
    },
    authority: {
      pill: 'ACADEMIC & CLINICAL AUTHORITY',
      title: '한일 재생의료 원스톱 라인업',
      desc: '사전 정밀 스크리닝부터 국내 자가활성세포 시술, 일본 후생노동성 신고·수리 배양줄기세포 투여까지',
      // Row 1 - Card 1: 김응석 원장
      doc1Role: '한국 사전 총괄의',
      doc1Name: '김응석 원장 (내과 전문의)',
      doc1Title: '대한줄기세포치료학회 회장',
      doc1Quote: '1:1 사전 정밀 스크리닝 글로벌 시스템 제공',
      doc1P1: '현) 대한줄기세포치료학회 회장',
      doc1P2: '내과 전문의 / 대사·면역질환 활성세포 재생치료 권위자',
      doc1P3: '재생의료 임상 평가 및 치료 가이드라인 수립 주도',
      doc1P4: '환자 맞춤형 정밀 스크리닝 프로토콜 제공',
      doc1MetaLbl: '전문 분과',
      doc1MetaVal: '내과 / 줄기세포재생의학',
      // Row 1 - Card 2: 마쓰오 신지로 이사장
      doc2Role: '일본 현지 총괄 책임의',
      doc2Name: '마쓰오 신지로 이사장 (피부과 전문의)',
      doc2Title: '의료법인 히마와리회 이사장 (2000년 설립, 7개 의료시설 운영)',
      doc2Quote: '후쿠오카·도쿄 양원 재생의료 총괄 책임의',
      doc2P1: '가나자와 의과대학 졸업 / 규슈대학 피부과·국립 후쿠오카 중앙병원(현 규슈 의료센터) 근무',
      doc2P2: '일본재생의료학회·일본항노화의학회·재생의료항노화학회 소속',
      doc2P3: '텐진 HBC·R CLINIC 쇼토 양원 직접 진료 및 치료계획 총괄',
      doc2P4: '줄기세포 배양·피부 및 항노화 재생치료 임상 가이드라인 주도',
      doc2MetaLbl: '전문 분과',
      doc2MetaVal: '피부과 / 재생의료·항노화의학',
      // Row 2 - Card 3: 라파셀의원
      clinic1Role: '한국 시너지 재생치료',
      clinic1Name: '라파셀의원',
      clinic1Title: '자가활성세포 재생치료',
      clinic1Quote: '활성 자가세포 시술 및 재생치료 극대화',
      clinic1P1: '특허기술 기반 자가활성세포 시술',
      clinic1P2: '자가혈 추출후 복합세포 활성화 즉시 투여',
      clinic1P3: '자가 재생환경을 유도하여 배양줄기세포 생착률 상승목표',
      clinic1P4: '신체면역밸런스 강화와 재생 치료 반응률 극대화',
      clinic1MetaLbl: '핵심 역할',
      clinic1MetaVal: '자가활성세포 재생치료',
      // Row 2 - Card 4: 텐진 홀리스틱 뷰티 클리닉 (Tenjin HBC)
      clinic2Role: '일본 후생노동성 제2종·제3종 신고·수리',
      clinic2Name: '텐진 홀리스틱 뷰티 클리닉 (Tenjin HBC)',
      clinic2Title: '후쿠오카 텐진 · 세포채취 및 배양세포시술 재생의료기관',
      clinic2Quote: '세포채취 및 배양세포시술',
      clinic2P1: '일본 후생노동성 제2종(줄기세포·섬유아세포)·제3종(NK세포) 신고·수리',
      clinic2P2: '사전 진단·환자 관리 및 세포채취·투여 전담',
      clinic2P3: '세포채취(1차방문) 후 배양일정 및 시술일정 안내 후 2차 방문 시술',
      clinic2P4: '전문 배양 연계: 줄기세포(AS메디컬)·NK세포(메디넷)·섬유아세포(셀뱅크)',
      clinic2MetaLbl: '핵심 역할',
      clinic2MetaVal: '세포채취·투여 (후쿠오카 텐진)',
      // Dual-Gate process strings
      dualGateTitle: '한·일 3-Step 안전 연계 프로토콜이란?',
      dualGateDesc: '[Step 1] 한국에서 김응석 원장의 정밀 검진으로 치료 적합성을 판정하고, [Step 2] 라파셀의원에서 자가활성세포 시술을 받은 뒤, [Step 3] 일본 후쿠오카 텐진HBC에서 1회차 지방 채취 후 AS메디컬서포트에서 약 6주간 배양을 거쳐 2회차 이후 정맥 점적으로 투여하는 3단계 연계 체계입니다. (일본 방문 최소 2회)',
      gate1Scope: '한국 사전 총괄',
      gate1Badge: 'Step 1: 사전 정밀검진 및 시술안내',
      gate1Desc: '한국 김응석 원장의 1:1 정밀 내과 검진으로 치료 적합성을 판정하고 환자 맞춤형 치료 프로토콜을 수립합니다.',
      gate1Loc: '한국 서울',
      gate1Tag: '사전 정밀 스크리닝',
      gate2Scope: '국내 시너지 시술',
      gate2Badge: 'Step 2: 라파셀 자가활성세포 재생치료',
      gate2Desc: '라파셀의원에서 자가활성세포 시술을 통해 체내 환경을 정돈합니다.',
      gate2Loc: '한국 라파셀의원',
      gate2Tag: '체내 환경 최적화 부스팅',
      gate3Scope: '일본 현지 본시술',
      gate3Badge: 'Step 3: 일본 텐진HBC 지방 채취 및 배양줄기세포 투여',
      gate3Desc: '텐진HBC에서 1회차 내원 시 피하지방을 채취하고 약 6주간 AS메디컬서포트 무균 배양 후, 2회차 이후 내원 시 정맥 점적으로 안전하게 투여합니다. (일본 방문 최소 2회)',
      gate3Loc: '일본 후쿠오카 텐진',
      gate3Tag: '방일 최소 2회 (채취→6주배양→점적)'
    },
    technology: {
      pill: "JAPAN'S TOP 3 CELL PROCESSING CENTERS",
      title: '일본 세포배양 CPC전문기관',
      desc: '줄기세포 배양은 AS메디컬서포트, NK세포는 메디넷, 섬유아세포는 셀뱅크 — 모두 일본 재생의료등안전성확보법에 따른 「특정세포가공물 제조 허가」를 받은 시설입니다.',
      coreTechHeader: '핵심 기술력',
      
      // Company 1: AS Medical Support
      c1Tag: '지방유래 줄기세포 배양 기술',
      c1License: '특정세포가공물 제조 허가 (FA7210002)',
      c1Name: 'AS MEDICAL SUPPORT',
      c1Subtitle: '지방유래 줄기세포를 위한 정밀 세포배양 기술',
      c1Stat1: '연간 1,000건+ 배양 실적',
      c1Stat2: '생존율 96%+ (48시간 기준)',
      c1Stat3: 'Class 100 클린벤치',
      c1Overview: '지방조직에서 줄기세포를 분리하고 안정적으로 증식·회수하는 세포배양 기술을 보유하고 있습니다. 회사 자료에 따르면 연간 1,000건 이상의 배양 실적이 있습니다.',
      c1Feat1T: '분리 및 단계별 확대배양',
      c1Feat1D: '지방유래 줄기세포의 안전한 분리 및 단계별 확대배양 공정 확립',
      c1Feat2T: '세포 크기 & 생존율 선별 관리',
      c1Feat2D: '세포 생존율과 혈관 통과에 최적화된 세포 크기의 엄격한 선별 관리',
      c1Feat3T: '클린룸 등급 관리',
      c1Feat3D: '전실 Class 10,000 · 세포가공실 Class 1,000 · 바이오클린벤치 내부 Class 100',
      c1Feat4T: '48시간 이내 생존율 96%+ 유지',
      c1Feat4D: '배양 종료 후 48시간 이내 투여 기준 세포 생존율 96% 이상 유지 (회사 공개 자료)',
      c1Feat5T: '출하 전 품질관리 (3중 검증)',
      c1Feat5D: '회수 전 무균시험, 엔도톡신 부정시험, 마이코플라스마 부정시험을 거친 철저한 출하 전 품질관리',
      c1Badge: '자가지방 줄기세포 배양 전담 · 후생노동성 제2종 신고·수리',
      c1Tech: '자가지방 줄기세포 (당뇨병 PB7230009 / 간장애 PB7200020 / 만성통증 PB7230008)',
      c1Desc: '일본 자가지방 유래 중간엽 줄기세포(ADSC) 배양 전문기관입니다. 텐진HBC에서 채취된 피하지방 조직을 고순도로 분리하여 약 6주간 안전 배양한 후, 냉동 손상이 없는 96%이상 신선 생세포를 출하합니다.',

      // Company 2: CellBank
      c2Tag: '피부 섬유아세포 배양 기술',
      c2License: '특정세포가공물 제조 허가 (FA3150017)',
      c2Name: 'CELLBANK',
      c2Subtitle: '자가유래 진피섬유 아세포의 정밀 배양과 장기간 보관기술',
      c2Stat1: 'Animal-Free (100% 자기혈청)',
      c2Stat2: '-196℃ 세포은행',
      c2Stat3: '품질검사 증명서 발행',
      c2Overview: '피부조직에서 진피 섬유아세포를 분리하고, 환자 본인의 혈청을 사용해 배양하는 세포가공 기술을 보유하고 있습니다.',
      c2Feat1T: '분리 및 증식배양',
      c2Feat1D: '진피 섬유아세포의 안전 분리 및 고밀도 증식배양',
      c2Feat2T: 'Animal-Free 배양 공정',
      c2Feat2D: '환자 본인의 혈청(자기혈청 100%)을 사용하는 아니말프리 공정',
      c2Feat3T: '동물성 혈청·효소 배제',
      c2Feat3D: '동물 유래 혈청·효소를 일체 사용하지 않는 안전 배양 관리',
      c2Feat4T: '계대배양 횟수 엄격 제한',
      c2Feat4D: '진피 섬유아세포 최대 5회, 지방유래 줄기세포 최대 3회 제한',
      c2Feat5T: '품질검사 증명서 발행',
      c2Feat5D: '세포 생존율·세포 수 등을 정밀 측정한 공식 품질검사 증명서 발행',
      c2Feat6T: '비냉동(생세포) 수송',
      c2Feat6D: '세포 고유 상태 유지를 위한 비냉동(신선 생세포) 상태의 안전 수송',
      c2Feat7T: '시료 혼동 방지 3중 체계',
      c2Feat7D: '바코드 관리, 이중 확인, 유전자 기반 개인식별 검사 시료 혼동 방지',
      c2Feat8T: '-196℃ 장기 세포보관',
      c2Feat8D: '액체질소(-196℃) 탱크를 활용한 초저온 장기 안전 세포보관',
      c2Badge: '자가진피 섬유아세포 피부재생 배양 전담 · 후생노동성 제2종',
      c2Tech: '피부 재생 (섬유아세포) 배양 · 후생노동성 계획번호 PB7210002',
      c2Desc: '2014년 일본 재생의료법 제정 후 2015년 후생노동성 정식 허가를 획득한 피부 재생의료 선도 기업입니다. 도쿄 300㎡ 대규모 독립공조 바이오 클린룸(CPC)을 운영하며 전국 100여 개 의료기관과 제휴하고 있습니다.',

      // Company 3: MEDINET
      c3Tag: '면역세포 배양 기술',
      c3License: '특정세포가공물 제조 허가 (FA3150001)',
      c3Name: 'MEDINET',
      c3Subtitle: '면역세포의 증식부터 제조·품질관리까지',
      c3Stat1: '세포 가공 실적 누적 약 20만 건',
      c3Stat2: '도쿄증시 상장 (2370)',
      c3Stat3: '글로벌 QC·QA 체계',
      c3Overview: 'NK세포를 비롯한 다양한 면역세포의 배양과 가공 경험을 바탕으로 세포치료 제조공정을 개발하고 운영하는 기술력을 보유하고 있습니다.',
      c3Feat1T: '다각적 면역세포 배양·가공',
      c3Feat1D: 'NK세포, NKT세포, 수지상세포(DC), γδT세포, αβT세포 등 면역세포의 배양·가공',
      c3Feat2T: '면역세포 활성화 & 증식 공정',
      c3Feat2D: 'NKT세포 활성화 수지상세포 등 면역세포 활성화 및 증식 공정',
      c3Feat3T: '환자별 제조공정 관리',
      c3Feat3D: '환자별 세포 특성을 고려한 전담 맞춤 세포 처리 및 제조공정 관리',
      c3Feat4T: '세포 동결 및 보존 공정',
      c3Feat4D: '세포 고유의 면역 활성 손실을 최소화하는 정밀 세포 동결 및 보존 공정',
      c3Feat5T: 'QC / QA 통합 체계 운영',
      c3Feat5D: '국제 임상 수준의 품질관리(QC) 및 품질보증(QA) 체계 운영',
      c3Feat6T: '공정 개발 & 기술이전 & 설계',
      c3Feat6D: '제조공정 개발, 공정이전(기술이전), 시설 설계 역량 보유',
      c3Badge: '자가 NK 암 면역세포 배양 전담 · 후생노동성 제3종',
      c3Tech: '암 NK세포 배양 치료 · 후생노동성 계획번호 PC7220013',
      c3Desc: '1995년 설립되어 일본 도쿄증권거래소에 상장된 암 면역세포치료의 최고 권위 기업입니다. 도쿄 시나가와·요코하마 등 첨단 세포배양가공시설(CPF)을 통해 세포 가공 실적 누적 약 20만 건의 압도적 임상 실적을 보유하고 있습니다.',

      // Supporting comparison and timeline (AS Medical Support Proprietary)
      asSectionPill: 'AS MEDICAL SUPPORT CPC PROPRIETARY TECHNOLOGY',
      asSectionTitle: 'AS메디컬서포트 CPC: 왜 <span class="text-gold-gradient font-serif font-bold">「살아 있는 세포」</span>로 투여하는가?',
      asSectionDesc: 'AS메디컬서포트는 배양한 줄기세포를 동결하지 않고 살아 있는 세포 상태로 의료기관에 전달합니다. 배양 종료 후 48시간 이내에 투여하여 생존율 96% 이상을 유지합니다.',
      feat1Title: '고순도 무손상 세포 분리 기술',
      feat1Desc: '원심분리의 물리적 전단 응력으로 인한 세포 파괴를 방지하고, 고활성 미분화 줄기세포만을 온전하게 분리합니다.',
      feat2Title: '96%이상 공인 생존율 (FACS 검증)',
      feat2Desc: '영하 196도로 얼리지 않고 4시간 이내 즉시 환자에게 투여하여 미토콘드리아 호흡 활성 및 텔로미어 손상을 원천적으로 보존합니다.',
      feat3Title: '파라크라인 성장인자 3.8배',
      feat3Desc: '살아있는 신선 생세포가 혈관 및 타겟 조직에 도달하는 즉시 고농도 재생 인자(VEGF, HGF, IGF-1)를 분비하여 빠른 자가 치유를 유도합니다.',
      compLeftBadge: '프리미엄 표준',
      compLeftTitle: 'AS MEDICAL SUPPORT 96%이상 신선 생세포',
      compLeftSub: '부직포를 이용한 추출 & 배양 후 바로 도착하는 생세포',
      compLeftP1T: '생존율 96% 이상',
      compLeftP1D: '배양 종료 후 48시간 이내에 투여하여 높은 생존율을 유지합니다.',
      compLeftP2T: '해동 손상 없음',
      compLeftP2D: '투여일에 맞춰 배양하고 동결하지 않은 채 전달하므로 해동에 의한 세포 손상이 없습니다. 동결 보존액(DMSO)도 잔존시키지 않습니다.',
      compLeftP3T: '부직포를 이용한 추출',
      compLeftP3D: '효소로 분해하는 방법이 아니라 부직포를 이용해 줄기세포를 추출하여 세포의 부담을 줄입니다.',
      compRightTitle: '일반 시중 동결 보존 줄기세포',
      compRightSub: '질소탱크 보존 후 해동 방식',
      compRightP1T: '해동 시 손상',
      compRightP1D: '해동하면 50% 이상의 줄기세포가 사멸한다고 알려져 있습니다.',
      compRightP2T: '세포 활성 저하',
      compRightP2D: '해동 직후의 세포는 회복 배양한 세포에 비해 대사 활성(NAD 활성)이 3분의 1 이하였다는 보고가 있습니다.(고무라 외, 2022년 일본항가령의학회 총회)',
      compRightP3T: '호밍 효과 저하',
      compRightP3D: '동결·해동한 세포는 생세포에 비해 호밍 효과(손상 부위로 이동하는 성질)가 낮다고 보고되어 있습니다. (Cottle et al., 2022)',
      timelineTitle: '자가지방 줄기세포 치료 프로토콜: 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후) [방일 최소 2회]',
      time1T: '지방 채취 (1회차 내원)',
      time1D: '후쿠오카 텐진HBC 내원, 사전 진단 및 국소마취 하에 15~30분 내 피하지방 조직 소량 채취 후 당일 귀국',
      time2T: 'AS메디컬서포트 6주 배양',
      time2D: '전문 CPC AS메디컬서포트 무균 클린룸에서 약 6주간 자가지방 줄기세포 안전 고순도 배양',
      time3T: '생세포 상태로 도착',
      time3D: '동결하지 않은 생세포 상태로 텐진HBC에 도착합니다.(배양 종료 후 48시간 이내 투여 시 생존율 96% 이상)',
      time4T: '정맥 점적 (2회차 이후 내원)',
      time4D: '2회차 방일 내원, 텐진HBC에서 전담의 관리 하에 무균 배양된 신선 생세포 정맥 점적 투여 및 회복 (방일 최소 2회)'
    },
    programs: {
      pill: 'MHLW Authorized Programs',
      title: '자가세포 배양 재생치료프로그램',
      desc: '',
      cardDetailBtn: '상세 바이오마커 데이터 보기',
      card1Code: '신고·수리 PB7230009 / PB7200020 / PB7230008',
      card1Type: '제2종 재생의료 (AS메디컬서포트 배양)',
      card1Title: '자가지방 배양줄기세포<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">당뇨병 · 간장애 · 만성통증 (제2종)</span>',
      card1Desc: '당뇨병(PB7230009, 인슐린 저항성 개선 및 췌도 보호) · 간장애(PB7200020, 간수치 정상화 및 간세포 재생) · 만성통증(PB7230008, 관절·척추 만성 염증 및 신경 통증 완화). 텐진HBC 채취·투여 & AS메디컬서포트 약 6주 배양 (방일 최소 2회).',
      card1Snip1Lbl: 'HbA1c (당화혈색소)',
      card1Snip2Lbl: 'AST / ALT 간수치',
      card2Code: '신고·수리 PB7210002',
      card2Type: '제2종 재생의료 (셀뱅크 배양)',
      card2Title: '자가진피 섬유아세포<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">피부 재생 (섬유아세포) 이식, 피부 노화 개선</span>',
      card2Desc: '귀 뒤 미세 피부에서 채취한 자가 섬유아세포를 셀뱅크(CellBank)에서 10,000배 고배율 증식 배양, 콜라겐 3중 밀도 복원, 깊은 주름 및 노화 피부 장벽의 근본적 재생.',
      card2Snip1Lbl: 'VAS 탄력 만족도',
      card2Snip2Lbl: '진피 치밀도 향상',
      card3Code: '신고·수리 PC7220013',
      card3Type: '제3종 재생의료 (메디넷 배양)',
      card3Title: '자가NK 배양세포<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">암 NK세포 치료, 면역 증진</span>',
      card3Desc: '자가 말초혈액에서 선별한 NK세포를 메디넷(MEDINET)에서 20억~50억 개 무균 고순도 대량 증식, 암세포 및 변이세포 살상능 8배 극대화.',
      card3Snip1Lbl: 'NK 세포 활성도',
      card3Snip2Lbl: 'IFN-γ 분비능',
      badgeDiabetes: '당뇨병',
      badgeDiabetesCode: '수리 PB7230009',
      badgeLiver: '간장애 (지방간·간경변)',
      badgeLiverCode: '수리 PB7200020',
      badgePain: '만성통증 (관절·척추)',
      badgePainCode: '수리 PB7230008',
      badgeCpcLabel: '전담 배양기관',
      badgeCpcAs: 'AS Medical Support (AS메디컬서포트)',
      badgeDermal: '피부 재생 (섬유아세포)',
      badgeDermalCode: '수리 PB7210002 (제2종)',
      badgeCpcCellbank: 'CellBank (셀뱅크)',
      badgeNk: '암 NK세포 면역치료',
      badgeNkCode: '수리 PC7220013 (제3종)',
      badgeCpcMedinet: 'MEDINET (도쿄증시 상장사)'
    },
    globalLoop: {
      pill: 'Global VIP Concierge Loop',
      title: '한일연계 재생치료 맞춤형 프로그램',
      desc: '1:1 사전 문진부터 일본 현지 시술, 귀국 후 추적 관리까지 전담 코디네이터가 함께합니다.',
      s1Tag: 'STEP 01 (SEOUL)',
      s1Title: '김응석 원장 1:1 재생의료상담(비급여) 및 필요 검사 및 진료',
      s1Desc: '서울 VIP상담을 통해 혈액바이오마커와 대사, 면역지표를 내과전문의인 김응석원장님이 직접 정밀 분석하여, 일본 의료진과 협진으로 맞춤형 치료계획을 수립',
      s1Meta: '서울 VIP 상담실 (1~2시간)',
      s2Tag: 'STEP 02 (방일 1회차)',
      s2Title: '방일 1회차: 텐진HBC 내원 및 피하지방 채취',
      s2Desc: '후쿠오카 텐진HBC 내원, 의료진 1:1 진단 후 국소마취 하에 소량의 피하지방 조직을 안전하게 채취(15~30분 소요)하고 당일 귀국',
      s2Meta: '방일 1회차 내원 (지방 채취 소요시간 1~2시간)',
      s3Tag: 'STEP 03 (방일 2회차)',
      s3Title: '방일 2회차: 약 6주 배양 후 정맥 점적 투여',
      s3Desc: 'AS메디컬서포트에서 약 6주간 안전 배양된 96%이상 신선 생세포를 2회차 내원 시 텐진HBC에서 정맥 점적으로 안전하게 투여 (일본 방문 최소 2회)',
      s3Meta: '방일 2회차 내원 (정맥 점적 & VVIP 회복)',
      s4Tag: 'STEP 04 (SEOUL FOLLOW-UP)',
      s4Title: '정기 바이오마커 추적 리포트',
      s4Desc: '귀국 후 1개월, 3개월, 6개월 주기로 정밀 추가 검사를 실시하여 김응석원장이 객관적인 개선 지표 리포트를 직접 제공',
      s4Meta: '김응석 학회장 전담 사후 케어'
    },
    clinicalCases: {
      pill: 'CLINICAL CASE PROFILES',
      title: '환자별 임상 증례 및 치료 프로토콜 안내',
      desc: '자가지방 배양줄기세포 치료를 받은 당뇨병 환자의 증례 프로필과 일본 텐진HBC의 적용 프로토콜 안내입니다. (*개별 치료 결과 및 전후 비교 수치는 온라인에 게시하지 않으며, 1:1 비공개 상담 시 확인하실 수 있습니다.)',
      tab1: '증례 1: 54세 남성 (15년 경과 2형 당뇨병)',
      tab2: '증례 2: 62세 남성 (7년 경과 당뇨병)',
      tab3: '증례 3: 51세 여성 (5년 경과 당뇨병)',
      tab4: '증례 4: 42세 남성 (10년 경과 당뇨병)',
      
      // Case 1
      c1Tag: 'CASE RECORD #M-2026-001',
      c1Title: '54세 남성 | 15년 경과 2형 당뇨병',
      c1Sub: '다중 약물 저항성 극복 및 췌장 베타세포 기능 관리를 위한 자가지방배양줄기세포 3회 정밀 투여',
      c1Badge: '적용 재생치료 : 자가지방 배양줄기세포 3회 정맥 점적 투여',
      
      // Case 2
      c2Tag: 'CASE RECORD #M-2026-002',
      c2Title: '62세 남성 | 7년 경과 당뇨병',
      c2Sub: '심혈관 합병증 예방 및 전신 혈관·췌도 미세환경 관리를 위한 자가지방배양줄기세포 3회 표적 투여',
      c2Badge: '적용 재생치료 : 자가지방 배양줄기세포 3회 정맥 점적 투여',
      
      // Case 3
      c3Tag: 'CASE RECORD #M-2026-003',
      c3Title: '51세 여성 | 5년 경과 당뇨병',
      c3Sub: '인슐린 저항성 완화 및 대사 밸런스 관리를 위한 자가지방배양줄기세포 3회 세포 재생 요법',
      c3Badge: '적용 재생치료 : 자가지방 배양줄기세포 3회 정맥 점적 투여',

      // Case 4
      c4Tag: 'CASE RECORD #M-2026-004',
      c4Title: '42세 남성 | 10년 경과 당뇨병',
      c4Sub: '췌장 내분비 세포 보호 및 만성 당뇨 합병증 사전 관리를 위한 자가지방배양줄기세포 3회 집중 투여',
      c4Badge: '적용 재생치료 : 자가지방 배양줄기세포 3회 정맥 점적 투여',
      protocolDesc: '<strong>임상 프로토콜</strong>: AS Medical Support CPC 자가지방배양줄기세포 3회 정밀 시술',
      protocolBadge: '후쿠오카 텐진 HBC · 일본 후생노동성 제2종 신고·수리',

      findingsHeading: '환자 병력 및 내원 당시 임상 소견',
      diagLabel: '진단',
      symptomLabel: '내원 주소견',
      focusLabel: '중점 관리사항',
      screeningText: '한국 내과 전문의 1:1 사전 정밀 스크리닝 시행',
      
      protocolHeading: '적용 프로그램 및 처방 프로토콜',
      programLabel: '처방 프로그램',
      programVal: '자가지방 배양줄기세포 (일본 후생노동성 제2종 신고·수리 PB7230009)',
      cpcLabel: '세포 배양시설',
      cpcVal: 'AS Medical Support CPC 무동결 신선 생세포',
      adminLabel: '투여 프로토콜',
      adminVal: '일본 후쿠오카 텐진HBC 정맥 점적 투여 (총 3회)',
      dayCareText: '후쿠오카 텐진 HBC 4시간 무균 당일 투여 완료',
      
      complianceNotice: '환자의 치료전후 구체적 치료결과는 홈페이지에 규정상 공개할수 없으며, 일본측 치료내용이므로 최종확인은 일본측 의료기관에서 가능합니다.',
      consultBtn: '1:1 상담 예약',

      c1Diag: '2010년 2형 당뇨병 진단',
      c1Symptom: '혈당 조절 불량. 식사·운동요법에 더해 주사·내복약으로 치료했으나 완치는 어려움',
      c1Focus: '',

      c2Diag: '2018년 당뇨병 진단',
      c2Symptom: '혈당 조절 불량. 식사·운동요법에 더해 주사·내복약으로 치료했으나 완치는 어려움',
      c2Focus: '',

      c3Diag: '2020년 당뇨병 진단',
      c3Symptom: '혈당 조절 불량. 식사·운동요법에 더해 주사·내복약으로 치료했으나 완치는 어려움',
      c3Focus: '',

      c4Diag: '2015년 당뇨병 진단',
      c4Symptom: '혈당 조절 불량. 식사·운동요법에 더해 주사·내복약으로 치료했으나 완치는 어려움',
      c4Focus: ''
    },
    reservation: {
      pill: 'Private VIP Reservation',
      title: 'VIP 1:1 비공개 프라이빗 상담 예약',
      desc: '모든 정보는 철저한 의료법 및 개인정보보호 규정에 따라 안전하게 취급됩니다.',
      nameLabel: '성함 (Name)',
      namePlaceholder: '홍길동 (또는 영문 실명)',
      phoneLabel: '연락처 (Mobile Phone)',
      emailLabel: '이메일 (Email, 선택)',
      programLabel: '희망 치료 프로그램',
      programOptDefault: '상담을 희망하시는 프로그램을 선택해주세요',
      programPlaceholder: '상담을 희망하시는 프로그램을 선택해주세요',
      programOpt1: '자가지방 배양줄기세포 — 당뇨병 재생치료 (제2종 신고·수리 PB7230009 / AS메디컬서포트 배양)',
      programOpt2: '자가지방 배양줄기세포 — 간장애(간경변·지방간) 재생치료 (제2종 신고·수리 PB7200020 / AS메디컬서포트 배양)',
      programOpt3: '자가지방 배양줄기세포 — 만성통증(관절·척추) 재생치료 (제2종 신고·수리 PB7230008 / AS메디컬서포트 배양)',
      programOpt4: '자가진피 섬유아세포 — 피부 재생(섬유아세포) 이식 (제2종 신고·수리 PB7210002 / 셀뱅크 배양)',
      programOpt5: '자가NK 배양세포 — 암 NK세포 면역치료 (제3종 신고·수리 PC7220013 / 메디넷 배양)',
      dateLabel: '희망 사전 상담일자',
      clinicNotice: '(* 라파셀의원은 수요일 휴진으로 방문상담 예약시 참고바랍니다)',
      timeLabel: '상담 내용',
      timeOpt1: '방문 상담 (오전 10시~12시)',
      timeOpt2: '방문 상담 (오후 2시~5시)',
      timeOpt3: '비대면 온라인 상담',
      timeOpt4: '비의료적 문의를 위한 전화상담',
      notesLabel: '현재 건강 상태 및 주요 병력 (선택)',
      notesPlaceholder: '현재 진단받으신 질환(당뇨, 간기능 이상, 면역 저하 등), 복용 약물, 또는 원하시는 치료 목표를 남겨주시면 김응석원장이 1:1 사전 정밀 분석 자료를 준비합니다.',
      nameError: '최소 2글자 이상의 성함을 입력해주세요.',
      phoneError: '정확한 휴대폰 번호(010-XXXX-XXXX)를 입력해주세요.',
      agreeAllLabel: '[전체 동의] 개인정보 수집·이용, 민감정보 처리 및 ㈜케이메디플러스 처리 위탁(제3자 제공/국외이전 포함)에 모두 동의합니다.',
      privacyLabel: '[필수] 상담 예약을 위한 개인정보 수집·이용에 동의합니다.',
      privacyDetails: '<div>· <strong>수집 항목</strong>: 성명, 연락처, 이메일(선택), 희망 상담일정, 희망 프로그램</div><div>· <strong>수집 목적</strong>: 상담 접수, 본인 확인, 일정 조율 및 VIP 맞춤 상담 안내</div><div>· <strong>보유 기간</strong>: 상담 접수 및 예약 목적 달성 시까지 (관계 법령 준수)</div>',
      sensitiveLabel: '[필수] 건강정보(민감정보) 수집·이용에 별도 동의합니다.',
      sensitiveDetails: '<div>· <strong>수집 항목</strong>: 현재 건강상태, 주요 병력, 복용약, 검사자료 등 환자가 제출한 건강정보</div><div>· <strong>수집 목적</strong>: 의료상담 사전 준비 및 일본 의료기관의 진료예약 지원</div><div>· <strong>보유 기간</strong>: 의료상담 및 진료지원 목적 달성 시까지 (의료법령 준수)</div>',
      transferLabel: '[필수] 개인정보 제3자 제공 동의 (운영사 포함) 및 국외(일본) 이전에 동의합니다.',
      transferDetails: '<div>· <strong>제공받는 자 (이전받는 자)</strong>: <span class="text-brand-goldLight font-semibold">(주)케이메디플러스</span>(사이트 위탁운영사) 및 협력 의료기관 (<span class="text-brand-goldLight font-semibold">라파셀 의원</span>, 일본 후쿠오카 <span class="text-brand-goldLight font-semibold">텐진 홀리스틱뷰티클리닉</span> 등 일본 현지 파트너사)</div><div>· <strong>제공 목적 (이전 목적)</strong>: 라파셀 더 프라이빗 VVIP 재생의학 상담, 예약 대행 및 맞춤형 서비스 제공, 일본 현지 진료·시술 예약 지원</div><div>· <strong>제공 항목 (이전 항목)</strong>: 성명, 연락처, 건강 관련 민감정보 및 상담 내용 (희망 일정, 사전 검사자료 포함)</div><div>· <strong>이전 국가</strong>: 일본 (후쿠오카)</div><div>· <strong>이전 시점 및 방법</strong>: 예약 확정 후, 진료 예약에 필요한 정보를 텐진HBC에 별도로 전달합니다.</div><div>· <strong>보유 및 이용 기간</strong>: 상담 및 예약 대행 서비스 목적 달성 시까지 (관련 법령 및 의료기록 보존 규정에 따름)</div>',
      submitBtn: 'VIP 1:1 상담신청 완료하기',
      submitNotice: '상담예약 신청접수후 전담 매니저가 개별연락 드립니다.'
    },
    modal: {
      authLabel: 'MHLW Official Authorized',
      biomarkerHeader: '주요 임상 바이오마커 (Biomarkers)',
      protocolHeader: '세부 시술 프로토콜 및 특징',
      reserveBtn: '이 프로그램으로 상담 예약',
      closeBtn: '닫기',
      confirmTitle: '상담 예약이 접수되었습니다',
      confirmSubtitle: '담당자가 기재해주신 연락처로 개별연락을 드립니다.',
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
      brandTitle: 'RaphaCell The Private (한일재생의료 한국센터)',
      brandSub: '',
      supportDesk: 'VIP 전담 직통 상담: 라파셀 더 프라이빗 지원센터 (사전 예약제 운영)',
      privacy: '개인정보처리방침',
      medicalLaw: '의료법 준수고지',
      mhlwCheck: '후생노동성 재생의료 제공계획 공개 목록',
      opTitle: '사이트 운영관리자 (위탁운영)',
      opCompany: '<strong class="text-slate-300">상호명:</strong> (주)케이메디플러스',
      opBizNum: '<strong class="text-slate-300">사업자등록번호:</strong> 431-81-03267',
      opAddress: '<strong class="text-slate-300">사업장 소재지:</strong> 서울특별시 중구 세종대로20길 19, 2층(태평로1가, 유성빌딩)',
      opContact: '<strong class="text-slate-300">대표전화:</strong> 02-734-1075 &nbsp;|&nbsp; <strong class="text-slate-300">이메일:</strong> contact@kmediplus.com',
      opNote: '※ 본 사이트는 국내 이용자 대상 예약 상담 및 정보 제공을 위해 (주)케이메디플러스가 위탁운영하고 있습니다.',
      clientTitle: '의뢰업체 및 현지 의료기관',
      clientEntity: '<strong class="text-slate-300">의뢰업체:</strong> 일본 의료법인 히마와리회 (텐진 홀리스틱뷰티클리닉)',
      clientAddress: '<strong class="text-slate-300">의료기관 소재지:</strong> 일본 후쿠오카현 후쿠오카시 주오구 다이묘 1-14-45 QizTENJIN 3층 (〒810-0041)',
      clientPhone: '<strong class="text-slate-300">의료기관 연락처:</strong> +81-92-791-6116 (092-791-6116)',
      clientPlan: '<strong class="text-slate-300">일본 후생노동성 신고·수리 계획:</strong> 제2종 자가지방줄기세포 [당뇨병(PB7230009), 간장애(PB7200020), 만성통증(PB7230008)], 제2종 피부 재생(섬유아세포 PB7210002), 제3종 암 NK세포(PC7220013)',
      clientPartner: '<strong class="text-slate-300">국내 협력클리닉:</strong> 라파셀 의원 (1:1 사전 정밀 스크리닝 및 적격성 검토)',
      rights: '© 2026 RaphaCell The Private. All rights reserved. 위탁운영: (주)케이메디플러스',
      disclaimer: '본 웹사이트의 임상 데이터 및 신고·수리 계획번호는 일본 후생노동성 재생의료 제공계획 수리 결과에 기반하며, 실제 치료 효과는 개인의 건강 상태와 기저질환에 따라 차이가 있을 수 있습니다. 모든 시술은 김응석 원장의 1:1 사전 정밀 문진을 거쳐 적합성이 판정된 분에 한하여 진행됩니다.'
    }
  },

  ja: {
    langLabel: '日本語',
    nav: {
      authority: '医療陣',
      technology: '核心培養技術',
      programs: '再生医療プログラム',
      globalLoop: 'グローバルループ',
      clinicalCases: '臨床症例',
      vipReservation: 'VIP相談',
      mhlwBadge: '厚労省第2種計画届出・受理',
      ctaBtn: '1:1 プライベート相談'
    },
    hero: {
      badge: '日本厚生労働省 第2種届出・受理 天神ホリスティックビューティークリニック 提携',
      title1: 'わずか4時間、96%以上 生細胞の奇跡 —',
      title2: 'ラファセル・ザ・プライベート：韓国での体系的な診療と<br />日本の先端培養技術による VVIP再生医療',
      desc: '<span class="block text-[22px] leading-relaxed mb-2.5 break-keep text-slate-200" style="font-size: 22px;">日本の細胞培養加工施設ASメディカルサポート（CPC*）で不織布を用いて抽出・培養した幹細胞を、凍結しない生細胞の状態（生存率96％以上）で受け取り、静脈点滴で投与します。</span><span class="block text-xs sm:text-[13px] text-slate-400 font-normal leading-relaxed break-keep mt-2 opacity-85" style="font-size: 13px;">*CPCはCell Processing Center（細胞培養加工施設）の略で、幹細胞や免疫細胞を無菌環境で分離・培養・加工する施設です。</span>',
      primaryCta: 'VIP 1:1 非公開相談予約',
      secondaryCta: '細胞培養技術',
      stat1Val: '96%以上',
      stat1Lbl: '生細胞生存率 (無凍結 3D)',
      stat2Val: '第2種再生医療',
      stat2Lbl: '厚労省 第2種届出・受理',
      stat3Val: 'Dual-Gate',
      stat3Lbl: '日韓 2重精密事前スクリーニング',
      stat4Val: 'AS Medical',
      stat4Lbl: 'CPC グローバル細胞加工培養パートナー'
    },
    authority: {
      pill: 'ACADEMIC & CLINICAL AUTHORITY',
      title: '日韓再生医療 ワンストップラインナップ',
      desc: '事前精密スクリーニングから国内での自家活性細胞施術、日本厚労省届出・受理の培養幹細胞投与まで',
      // Row 1 - Card 1: 金応錫 院長
      doc1Role: '韓国 事前総括医',
      doc1Name: '金応錫 院長（内科専門医）',
      doc1Title: '大韓幹細胞治療学会 会長',
      doc1Quote: '1:1 事前精密スクリーニング グローバル体制提供',
      doc1P1: '現）大韓幹細胞治療学会 会長',
      doc1P2: '内科専門医 / 代謝・免疫疾患 活性細胞再生治療の権威',
      doc1P3: '再生医療の臨床評価および治療ガイドライン策定を主導',
      doc1P4: '患者オーダーメイド型 精密スクリーニングプロトコル提供',
      doc1MetaLbl: '専門分科',
      doc1MetaVal: '内科 / 幹細胞再生医学',
      // Row 1 - Card 2: 松尾 眞二郎 理事長 (공식 원문 표기법 준수)
      doc2Role: '日本 現地総括責任医師',
      doc2Name: '松尾 眞二郎 理事長（皮膚科専門医）',
      doc2Title: '医療法人ひまわり会 理事長（2000年設立、7医療施設を運営）',
      doc2Quote: '福岡・東京 両院の再生医療を統括する責任医師',
      doc2P1: '金沢医科大学卒業／九州大学皮膚科・国立福岡中央病院（現 九州医療センター）勤務',
      doc2P2: '日本再生医療学会・日本抗加齢医学会・再生医療抗加齢学会 所属',
      doc2P3: '天神HBC・R CLINIC 松濤 両院で自ら直接診療および治療計画を統括',
      doc2P4: '幹細胞培養・肌および抗加齢再生治療の臨床ガイドライン策定を主導',
      doc2MetaLbl: '専門分野',
      doc2MetaVal: '皮膚科／再生医療・抗加齢医学',
      // Row 2 - Card 3: ラファセル医院
      clinic1Role: '自家活性細胞 再生治療クリニック',
      clinic1Name: 'ラファセル医院',
      clinic1Title: '自家活性細胞 再生治療',
      clinic1Quote: '活性自家細胞施術および再生治療の最大化',
      clinic1P1: '特許技術に基づく自家活性細胞施術',
      clinic1P2: '自己血抽出後の複合細胞活性化・即時投与',
      clinic1P3: '自家再生環境の誘導による培養幹細胞の生着率向上を目指します',
      clinic1P4: '生体免疫バランス強化と再生治療反応率の最大化',
      clinic1MetaLbl: '核心役割',
      clinic1MetaVal: '自家活性細胞 再生治療',
      // Row 2 - Card 4: 天神ホリスティックビューティークリニック (Tenjin HBC)
      clinic2Role: '日本現地施術クリニック',
      clinic2Name: '天神ホリスティックビューティークリニック (Tenjin HBC)',
      clinic2Title: '福岡天神 · 事前診断および脂肪採取・投与専任医療機関',
      clinic2Quote: '事前診断・患者管理＆脂肪採取・点滴投与専任医療機関',
      clinic2P1: '日本厚生労働省 第2種(脂肪幹細胞/線維芽細胞)・第3種(NK) 届出・受理医療機関',
      clinic2P2: '事前診断・患者管理および細胞採取・投与を担当',
      clinic2P3: '細胞採取（1回目来院）後、培養日程と施術日程をご案内し、2回目来院時に施術',
      clinic2P4: '専門培養機関と連携：幹細胞（ASメディカル）・NK細胞（メディネット）・線維芽細胞（セルバンク）',
      clinic2MetaLbl: '位置',
      clinic2MetaVal: '福岡市天神 (Fukuoka Tenjin)',
      // Dual-Gate process strings
      dualGateTitle: '日韓 3-Step 安全連携プロトコルとは？',
      dualGateDesc: '[Step 1] 韓国で金応錫院長の精密検診により治療の適格性を判定し、[Step 2] ラファセル医院で自家活性細胞施術を受けた後、[Step 3] 日本・福岡の天神HBCで1回目に脂肪を採取し、ASメディカルサポートで約6週間培養したうえで、2回目以降に静脈点滴で投与する3段階の連携体制です。（来日は最低2回）',
      gate1Scope: '韓国 事前総括',
      gate1Badge: 'Step 1: 事前精密検診および施術案内',
      gate1Desc: '韓国 金応錫院長による1:1精密内科検診で治療適格性を判定し、患者オーダーメイドの治療プロトコルを策定します。',
      gate1Loc: '韓国 ソウル',
      gate1Tag: '事前精密スクリーニング',
      gate2Scope: '国内 シナジー施術',
      gate2Badge: 'Step 2: ラファセル 自家活性細胞再生治療',
      gate2Desc: 'ラファセル医院にて自家活性細胞施術を行い、体内環境を整えます。',
      gate2Loc: '韓国 ラファセル医院',
      gate2Tag: '体内環境最適化ブースティング',
      gate3Scope: '日本 現地本施術',
      gate3Badge: 'Step 3: 日本 天神HBC 脂肪採取および培養幹細胞投与',
      gate3Desc: '天神HBCにて1回目の来院時に皮下脂肪を採取し、ASメディカルサポートで約6週間無菌培養した後、2回目以降の来院時に静脈点滴で安全に投与します。（来日は最低2回）',
      gate3Loc: '日本 福岡 天神',
      gate3Tag: '来日最低2回（採取→約6週間培養→点滴）'
    },
    technology: {
      pill: "JAPAN'S TOP 3 CELL PROCESSING CENTERS",
      title: '日本の細胞培養CPC専門機関',
      desc: '幹細胞の培養はASメディカルサポート、NK細胞はメディネット、線維芽細胞はセルバンク — いずれも日本の再生医療等安全性確保法に基づく「特定細胞加工物製造許可」を受けた施設です。',
      coreTechHeader: '中核技術力',
      
      // Company 1: AS Medical Support
      c1Tag: '脂肪由来幹細胞 培養技術',
      c1License: '特定細胞加工物製造許可 (FA7210002)',
      c1Name: 'AS MEDICAL SUPPORT',
      c1Subtitle: '脂肪由来幹細胞のための精密細胞培養技術',
      c1Stat1: '年間1,000件+ 培養実績',
      c1Stat2: '生存率96%+ (48時間基準)',
      c1Stat3: 'Class 100 クリーンベンチ',
      c1Overview: '脂肪組織から幹細胞を分離し、安定的に増殖・回収する細胞培養技術を保有しています。企業公開資料によると年間1,000件以上の培養実績を誇ります。',
      c1Feat1T: '分離および段階的拡大培養',
      c1Feat1D: '脂肪由来幹細胞の安全な分離と段階的拡大培養プロセスの確立',
      c1Feat2T: '細胞サイズ＆生存率の選別管理',
      c1Feat2D: '細胞生存率と血管通過性に最適化された細胞サイズの厳格な選別管理',
      c1Feat3T: 'クリーンルーム等級管理',
      c1Feat3D: '前室 Class 10,000 · 細胞加工室 Class 1,000 · バイオクリーンベンチ内 Class 100',
      c1Feat4T: '48時間以内 生存率96%+維持',
      c1Feat4D: '培養終了後48時間以内の投与基準で細胞生存率96%以上を維持（公開資料）',
      c1Feat5T: '出荷前品質管理（3重検証）',
      c1Feat5D: '回収前無菌試験、エンドトキシン否定試験、マイコプラズマ否定試験を経た徹底した出荷前品質管理',
      c1Badge: '日本第1位 自家脂肪培養CPC · 厚労省認定',
      c1Tech: '自家脂肪由来幹細胞（ADSC）3D無凍結 新鮮培養技術',
      c1Desc: '日本国内の自家脂肪由来間葉系幹細胞（ADSC）培養分野において確固たる第1位の実績を誇り、凍結損失を克服した96%以上新鮮生細胞当日無菌投与システムを確立。',

      // Company 2: CellBank
      c2Tag: '肌真皮線維芽細胞 培養技術',
      c2License: '特定細胞加工物製造許可 (FA3150017)',
      c2Name: 'CELLBANK',
      c2Subtitle: '自家真皮線維芽細胞の精密培養と長期間保管技術',
      c2Stat1: 'Animal-Free (100% 自己血清)',
      c2Stat2: '-196℃ 細胞バンク',
      c2Stat3: '品質検査証明書の発行',
      c2Overview: '皮膚組織から真皮線維芽細胞を分離し、患者様ご本人の血清を用いて培養する細胞加工技術を確立しています。',
      c2Feat1T: '分離および増殖培養',
      c2Feat1D: '真皮線維芽細胞の安全な分離と高密度増殖培養',
      c2Feat2T: 'Animal-Free 培養プロセス',
      c2Feat2D: '患者様ご本人の血清（自己血清100%）を使用するアニマルフリー工程',
      c2Feat3T: '動物由来血清・酵素の徹底排除',
      c2Feat3D: '動物由来の血清や酵素を一切使用しない安全培養管理',
      c2Feat4T: '継代培養回数の厳格な制限',
      c2Feat4D: '真皮線維芽細胞は最大5回、脂肪由来幹細胞は最大3回までに制限',
      c2Feat5T: '品質検査証明書の発行',
      c2Feat5D: '細胞生存率・細胞数等を精密測定した公式品質検査証明書を発行',
      c2Feat6T: '非凍結（生細胞）輸送',
      c2Feat6D: '細胞固有の状態維持のための非凍結（新鮮生細胞）状態での安全輸送',
      c2Feat7T: '検体取り違え防止 3重体制',
      c2Feat7D: 'バーコード管理、二重確認、遺伝子に基づく個人識別検査による取り違え防止',
      c2Feat8T: '-196℃ 長期細胞保管',
      c2Feat8D: '液体窒素（-196℃）タンクを活用した超低温長期安全細胞保管',
      c2Badge: '日本肌再生医療第1位 · 厚労省特定細胞加工物製造許可',
      c2Tech: '肌再生（線維芽細胞）培養 · 厚労省計画番号 PB7210002（第2種）',
      c2Desc: '2014年再生医療法制定後、2015年に厚労省特定細胞加工物製造許可を取得した肌再生医療のパイオニア。東京に300㎡の大規模独立空調CPCを保有し全国100以上の医療機関と提携。',

      // Company 3: MEDINET
      c3Tag: '免疫細胞培養技術',
      c3License: '特定細胞加工物製造許可 (FA3150001)',
      c3Name: 'MEDINET',
      c3Subtitle: '免疫細胞の増殖から製造・品質管理まで',
      c3Stat1: '細胞加工実績 累計約20万件',
      c3Stat2: '東証上場 (2370)',
      c3Stat3: 'グローバルQC・QA体制',
      c3Overview: 'NK細胞をはじめとする多様な免疫細胞の培養・加工実績をもとに、細胞治療製造プロセスの開発・運用技術を保有しています。',
      c3Feat1T: '多角的な免疫細胞培養・加工',
      c3Feat1D: 'NK細胞、NKT細胞、樹状細胞(DC)、γδT細胞、αβT細胞など多様な免疫細胞の培養・加工',
      c3Feat2T: '免疫細胞の活性化＆増殖プロセス',
      c3Feat2D: 'NKT細胞活性化樹状細胞など、免疫細胞の活性化および増殖プロセス',
      c3Feat3T: '患者様ごとの製造工程管理',
      c3Feat3D: '患者様ごとの細胞特性を考慮した専任・個別最適化細胞処理および製造工程管理',
      c3Feat4T: '細胞凍結および保存プロセス',
      c3Feat4D: '細胞固有の免疫活性損失を最小限に抑える精密細胞凍結および保存工程',
      c3Feat5T: 'QC / QA 統合体制の運用',
      c3Feat5D: '国際臨床基準に準拠した品質管理(QC)および品質保証(QA)体制の運用',
      c3Feat6T: '工程開発＆技術移転＆施設設計',
      c3Feat6D: '製造工程の開発、工程移転（技術移転）、施設設計の卓越した専門能力',
      c3Badge: '東証上場（TSE Growth 2370） · 日本初のがん免疫細胞治療',
      c3Tech: 'がんNK細胞培養治療 · 厚労省計画番号 PC7220013（第3種）',
      c3Desc: '1995年設立、東京証券取引所に上場するがん免疫細胞治療の最高権威企業。東京品川・横浜などの先端細胞加工施設（CPF）を通じ累計18万件以上の圧倒的臨床実績を保有。',

      // Supporting comparison and timeline (AS Medical Support Proprietary)
      asSectionPill: 'AS MEDICAL SUPPORT CPC PROPRIETARY TECHNOLOGY',
      asSectionTitle: 'ASメディカルサポートCPC: なぜ<span class="text-gold-gradient font-serif font-bold">「生きた細胞」</span>で投与するのか？',
      asSectionDesc: 'ASメディカルサポートは培養した幹細胞を凍結せず、生きた細胞の状態で医療機関へお届けします。培養終了後48時間以内に投与し、生存率96%以上を維持します。',
      feat1Title: '高純度無損傷細胞分離技術',
      feat1Desc: '遠心分離の物理的せん断応力による細胞損傷を防ぎ、高活性未分化幹細胞のみを無傷で抽出。',
      feat2Title: '96%以上 公認生存率 (FACS検証)',
      feat2Desc: 'マイナス196度で凍結せず4時間以内に即時投与し、ミトコンドリア呼吸活性およびテロメア損傷を根本的に保全。',
      feat3Title: 'パラクライン成長因子 3.8倍',
      feat3Desc: '生きた新鮮生細胞が血流および標的組織に到達後、高濃度再生因子（VEGF, HGF, IGF-1）を放出し自己修復を促進。',
      compLeftBadge: 'プレミアム基準',
      compLeftTitle: 'AS MEDICAL SUPPORT 96%以上 新鮮生細胞',
      compLeftSub: '不織布を用いた抽出 & 培養後ダイレクトに届く生細胞',
      compLeftP1T: '生存率96%以上',
      compLeftP1D: '培養終了後48時間以内に投与し、高い生存率を維持します。',
      compLeftP2T: '解凍ダメージなし',
      compLeftP2D: '投与日に合わせて培養し凍結せずにお届けするため、解凍による細胞損傷がありません。凍結保存液（DMSO）も残留しません。',
      compLeftP3T: '不織布を用いた抽出',
      compLeftP3D: '酵素で分解する方法ではなく、不織布を用いて幹細胞を抽出することで細胞への負担を軽減します。',
      compRightTitle: '一般的な市販 凍結保存幹細胞',
      compRightSub: '液体窒素保存後の解凍方式',
      compRightP1T: '解凍時の細胞損傷',
      compRightP1D: '解凍すると50%以上の幹細胞が死滅することが知られています。',
      compRightP2T: '細胞活性の低下',
      compRightP2D: '解凍直後の細胞は回復培養した細胞に比べ、代謝活性（NAD活性）が3分の1以下であったとの報告があります（小村ら、2022年 日本抗加齢医学会総会）。',
      compRightP3T: 'ホーミング効果の低下',
      compRightP3D: '凍結・解凍した細胞は生細胞に比べてホーミング効果（損傷部位へ遊走する性質）が低いと報告されています（Cottle et al., 2022）。',
      timelineTitle: '自家脂肪幹細胞治療プロトコル：脂肪採取（1回目）→ 約6週間培養 → 静脈点滴（2回目以降）［来日は最低2回］',
      time1T: '脂肪採取（1回目来院）',
      time1D: '福岡の天神HBCに来院し、事前診断のうえ局所麻酔下で15〜30分ほどで皮下脂肪組織を少量採取し、当日帰国',
      time2T: 'ASメディカルサポートで約6週間培養',
      time2D: '専門CPCであるASメディカルサポートの無菌クリーンルームで、自家脂肪幹細胞を約6週間、安全に高純度培養',
      time3T: '生細胞の状態で到着',
      time3D: '凍結しない生細胞の状態で天神HBCに到着します（培養終了後48時間以内の投与で生存率96％以上）',
      time4T: '静脈点滴（2回目以降の来院）',
      time4D: '2回目の来日時に天神HBCにて、担当医の管理のもと、無菌培養した新鮮な生細胞を静脈点滴で投与し、回復（来日は最低2回）'
    },
    programs: {
      pill: 'MHLW Authorized Programs',
      title: '自家細胞培養 再生治療プログラム',
      desc: 'カードをクリックすると、公認計画番号(届出・受理)、主要バイオマーカー臨床データ、詳細プロトコルをご確認いただけます。',
      cardDetailBtn: '詳細バイオマーカーデータを見る',
      card1Code: '届出・受理 PB7230009 / PB7200020 / PB7230008',
      card1Type: '第2種 再生医療 (ASメディカル培養)',
      card1Title: '自家脂肪 培養幹細胞<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">糖尿病・肝障害・慢性疼痛 (第2種)</span>',
      card1Desc: '糖尿病(PB7230009、インスリン抵抗性改善および膵島保護)・肝障害(PB7200020、肝機能数値の正常化および肝細胞再生)・慢性疼痛(PB7230008、関節・脊椎の慢性炎症および神経疼痛緩和)。天神HBC採取・投与 & ASメディカルサポート約6週間培養 (訪日最低2回)。',
      card1Snip1Lbl: 'HbA1c (糖化ヘモグロビン)',
      card1Snip2Lbl: 'AST / ALT 肝機能数値',
      card2Code: '届出・受理 PB7210002',
      card2Type: '第2種 再生医療 (セルバンク培養)',
      card2Title: '自家真皮 線維芽細胞<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">肌再生(線維芽細胞)移植、肌老化改善</span>',
      card2Desc: '耳の後ろの微細皮膚から採取した自家線維芽細胞をセルバンク(CellBank)にて10,000倍高倍率増殖培養、コラーゲン3重密度復元、深いシワおよび老化肌バリアの根本再生。',
      card2Snip1Lbl: 'VAS 弾力満足度',
      card2Snip2Lbl: '真皮密度向上',
      card3Code: '届出・受理 PC7220013',
      card3Type: '第3種 再生医療 (メディネット培養)',
      card3Title: '自家NK 培養細胞<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">がんNK細胞治療、免疫増進</span>',
      card3Desc: '自家末梢血から選別したNK細胞をメディネット(MEDINET)にて20億〜50億個無菌高純度大量増殖、変異細胞殺傷能力を8倍極大化。',
      card3Snip1Lbl: 'NK細胞活性度',
      card3Snip2Lbl: 'IFN-γ 分泌能',
      badgeDiabetes: '糖尿病',
      badgeDiabetesCode: '受理 PB7230009',
      badgeLiver: '肝障害 (脂肪肝・肝硬変)',
      badgeLiverCode: '受理 PB7200020',
      badgePain: '慢性疼痛 (関節・脊椎)',
      badgePainCode: '受理 PB7230008',
      badgeCpcLabel: '専任培養機関',
      badgeCpcAs: 'AS Medical Support (ASメディカルサポート)',
      badgeDermal: '肌再生 (線維芽細胞)',
      badgeDermalCode: '受理 PB7210002 (第2種)',
      badgeCpcCellbank: 'CellBank (セルバンク)',
      badgeNk: 'がんNK細胞 免疫治療',
      badgeNkCode: '受理 PC7220013 (第3種)',
      badgeCpcMedinet: 'MEDINET (東証上場企業)'
    },
    globalLoop: {
      pill: 'Global VIP Concierge Loop',
      title: '日韓連携 再生治療オーダーメイドプログラム',
      desc: '1:1の事前問診から日本現地での施術、帰国後のフォローアップまで、専任コーディネーターがサポートいたします。',
      s1Tag: 'STEP 01 (SEOUL)',
      s1Title: '金応錫 院長 1:1事前問診',
      s1Desc: '血液バイオマーカー分析および内科的スクリーニングによる最適施術適格性判定。',
      s1Meta: 'ソウルVIP相談室 (1〜2時間)',
      s2Tag: 'STEP 02 (방일 1회차)',
      s2Title: '来日1回目：天神HBC来院および皮下脂肪採取',
      s2Desc: '福岡の天神HBCに来院し、医師による1:1の診察後、局所麻酔下で少量の皮下脂肪組織を安全に採取（15〜30分）し、当日帰国',
      s2Meta: '来日1回目の来院（脂肪採取の所要時間 1〜2時間）',
      s3Tag: 'STEP 03 (TENJIN CLINIC)',
      s3Title: '来日2回目：約6週間の培養後、静脈点滴で投与',
      s3Desc: 'ASメディカルサポートで約6週間安全に培養した生存率96％以上の新鮮な生細胞を、2回目の来院時に天神HBCにて静脈点滴で安全に投与（来日は最低2回）',
      s3Meta: '来日2回目の来院（静脈点滴＆VVIP回復）',
      s4Tag: 'STEP 04 (SEOUL FOLLOW-UP)',
      s4Title: '定期バイオマーカー追跡レポート',
      s4Desc: '帰国後1ヶ月、3ヶ月、6ヶ月の定期血液および細胞活性改善レポートを発行。',
      s4Meta: '金応錫 会長専任アフターケア'
    },
    clinicalCases: {
      pill: 'CLINICAL CASE PROFILES',
      title: '患者別 臨床症例 & 処方プロトコル案内',
      desc: '自家脂肪培養幹細胞治療を受けられた糖尿病患者様の症例プロフィールと、日本・天神HBCにおける適用プロトコルのご案内です。（※個別の治療結果および治療前後の比較数値はウェブサイト上には掲載しておりません。1:1プライベートカウンセリングにてご確認いただけます。）',
      tab1: '症例 1: 54歳 男性 (15年経過 2型糖尿病)',
      tab2: '症例 2: 62歳 男性 (7年経過 糖尿病)',
      tab3: '症例 3: 51歳 女性 (5年経過 糖尿病)',
      tab4: '症例 4: 42歳 男性 (10年経過 糖尿病)',
      
      c1Tag: 'CASE RECORD #M-2026-001',
      c1Title: '54歳 男性 | 15年経過 2型糖尿病',
      c1Sub: '多剤抵抗性克服および膵臓ベータ細胞機能管理のための自己脂肪培養幹細胞3回精密投与',
      c1Badge: '適用再生医療: 自家脂肪培養幹細胞 3回静脈点滴投与',
      
      c2Tag: 'CASE RECORD #M-2026-002',
      c2Title: '62歳 男性 | 7年経過 糖尿病',
      c2Sub: '心血管合併症予防および微小血管環境管理のための自己脂肪培養幹細胞3回標的投与',
      c2Badge: '適用再生医療: 自家脂肪培養幹細胞 3回静脈点滴投与',
      
      c3Tag: 'CASE RECORD #M-2026-003',
      c3Title: '51歳 女性 | 5年経過 糖尿病',
      c3Sub: 'インスリン抵抗性緩和および代謝バランス管理のための自己脂肪培養幹細胞3回再生療法',
      c3Badge: '適用再生医療: 自家脂肪培養幹細胞 3回静脈点滴投与',

      c4Tag: 'CASE RECORD #M-2026-004',
      c4Title: '42歳 男性 | 10年経過 糖尿病',
      c4Sub: '膵内分泌細胞保護および慢性合併症事前管理のための自己脂肪培養幹細胞3回集中投与',
      c4Badge: '適用再生医療: 自家脂肪培養幹細胞 3回静脈点滴投与',
      protocolDesc: '<strong>臨床プロトコル</strong>: AS Medical Support CPC 自己脂肪培養幹細胞 3回精密施術',
      protocolBadge: '福岡天神 HBC · 日本厚生労働省 第2種届出・受理',

      findingsHeading: '患者の病歴および来院時の臨床所見',
      diagLabel: '診断',
      symptomLabel: '来院時の主訴',
      focusLabel: '重点管理事項',
      screeningText: '韓国 内科専門医による1:1事前精密スクリーニング実施',
      
      protocolHeading: '適用プログラムおよび処方プロトコル',
      programLabel: '処方プログラム',
      programVal: '自家脂肪培養幹細胞 (日本 厚生労働省 第2種届出・受理 PB7230009)',
      cpcLabel: '細胞培養施設',
      cpcVal: 'AS Medical Support CPC 無凍結新鮮生細胞',
      adminLabel: '投与プロトコル',
      adminVal: '日本 福岡 天神HBC 静脈点滴投与 (全3回)',
      dayCareText: '福岡 天神HBC 4時間無菌 当日投与完了',
      
      complianceNotice: '患者様の治療前後の具体的な治療結果は規定によりウェブサイト上には公開できず、日本国内での治療内容となるため、最終確認は日本の医療機関にて可能です。',
      consultBtn: '1:1 相談予約',

      c1Diag: '2010年 2型糖尿病診断',
      c1Symptom: '血糖コントロール不良。食事・運動療法に加え注射・内服薬で治療するも完治は困難',
      c1Focus: '',

      c2Diag: '2018年 糖尿病診断',
      c2Symptom: '血糖コントロール不良。食事・運動療法に加え注射・内服薬で治療するも完治は困難',
      c2Focus: '',

      c3Diag: '2020年 糖尿病診断',
      c3Symptom: '血糖コントロール不良。食事・運動療法に加え注射・内服薬で治療するも完治は困難',
      c3Focus: '',

      c4Diag: '2015年 糖尿病診断',
      c4Symptom: '血糖コントロール不良。食事・運動療法に加え注射・内服薬で治療するも完治は困難',
      c4Focus: ''
    },
    reservation: {
      pill: 'Private VIP Reservation',
      title: 'VIP 1:1 非公開プライベート相談予約',
      desc: 'すべての情報は、医療法および個人情報保護関連の規定に従い、安全に取り扱われます。',
      nameLabel: 'お名前 (Name)',
      namePlaceholder: '山田 太郎 (またはローマ字氏名)',
      phoneLabel: 'ご連絡先 (Mobile Phone)',
      emailLabel: 'メールアドレス (Email, 任意)',
      programLabel: 'ご希望の治療プログラム',
      programOptDefault: 'ご希望の治療プログラムを選択してください',
      programPlaceholder: '相談をご希望のプログラムを選択してください',
      programOpt1: '自家脂肪培養幹細胞 — 糖尿病 再生治療（第2種 届出・受理 PB7230009／ASメディカルサポート培養）',
      programOpt2: '自家脂肪培養幹細胞 — 肝障害（肝硬変・脂肪肝）再生治療（第2種 届出・受理 PB7200020／ASメディカルサポート培養）',
      programOpt3: '自家脂肪培養幹細胞 — 慢性疼痛（関節・脊椎）再生治療（第2種 届出・受理 PB7230008／ASメディカルサポート培養）',
      programOpt4: '自家真皮線維芽細胞 — 肌再生（線維芽細胞）移植（第2種 届出・受理 PB7210002／セルバンク培養）',
      programOpt5: '自家NK培養細胞 — がんNK細胞免疫治療（第3種 届出・受理 PC7220013／メディネット培養）',
      dateLabel: 'ご希望の事前相談日',
      clinicNotice: '(* ラファセル医院は水曜休診のため来院相談予約時はご留意ください)',
      timeLabel: '相談内容',
      timeOpt1: '来院相談 (午前 10:00~12:00)',
      timeOpt2: '来院相談 (午後 14:00~17:00)',
      timeOpt3: 'オンライン非対面相談',
      timeOpt4: '非医療的問い合わせ（電話相談）',
      notesLabel: '現在の健康状態および主な既往歴 (任意)',
      notesPlaceholder: '現在診断されている疾患（糖尿病、肝機能異常、免疫低下など）、服用中のお薬、ご希望の治療目標をご記入いただくと、金応錫院長が1:1の事前精密分析資料を準備いたします。',
      nameError: 'お名前を2文字以上で入力してください。',
      phoneError: '正確な携帯電話番号を入力してください。',
      agreeAllLabel: '【全同意】個人情報の収集・利用、要配慮個人情報（機微情報）の処理および㈱K-MediPlusへの委託（第三者提供・国外移転を含む）にすべて同意します。',
      privacyLabel: '[必須] 相談予約のための個人情報の収集・利用に同意します。',
      privacyDetails: '<div>· <strong>収集項目</strong>: 氏名、連絡先、メールアドレス(任意)、ご希望の相談日程、ご希望のプログラム</div><div>· <strong>収集目的</strong>: 相談受付、ご本人確認、日程調整およびVIP個別相談のご案内</div><div>· <strong>保有期間</strong>: 相談受付および予約目的達成時まで (関係法令を遵守)</div>',
      sensitiveLabel: '[必須] 健康情報（要配慮個人情報・機微情報）の収集・利用に別途同意します。',
      sensitiveDetails: '<div>· <strong>収集項目</strong>: 現在の健康状態、主な既往歴、服薬中の薬剤、検査資料等、患者様が提出された健康情報</div><div>· <strong>収集目的</strong>: 医療相談の事前準備および日本の医療機関の診療予約支援</div><div>· <strong>保有期間</strong>: 医療相談および診療支援の目的達成時まで (医療関係法令を遵守)</div>',
      transferLabel: '[必須] 個人情報の第三者提供への同意（運営会社を含む）および国外（日本）移転に同意します。',
      transferDetails: '<div>· <strong>提供先（移転先）</strong>: <span class="text-brand-goldLight font-semibold">㈱K-MediPlus</span>（サイト委託運営会社）および提携医療機関（<span class="text-brand-goldLight font-semibold">ラファセル医院</span>、日本福岡 <span class="text-brand-goldLight font-semibold">天神ホリスティックビューティークリニック</span> 等の日本現地パートナー）</div><div>· <strong>提供目的（移転目的）</strong>: ラファセル・ザ・プライベート VVIP再生医療相談、予約代行およびオーダーメイドサービスの提供、日本現地での診療・施術予約支援</div><div>· <strong>提供項目（移転項目）</strong>: 氏名、連絡先、健康に関する機微情報および相談内容（希望日程、事前検査資料を含む）</div><div>· <strong>移転先国</strong>: 日本（福岡）</div><div>· <strong>移転時点および方法</strong>: 予約確定後、診療予約に必要な情報を天神HBCへ別途伝達します。</div><div>· <strong>保有および利用期間</strong>: 相談および予約代行サービスの目的達成時まで（関連法令および医療記録保存規定に準拠）</div>',
      submitBtn: 'VIP 1:1 相談申込を完了する',
      submitNotice: '相談予約のお申し込み受付後、専任マネージャーより個別にご連絡差し上げます。'
    },
    modal: {
      authLabel: 'MHLW Official Authorized',
      biomarkerHeader: '主要臨床バイオマーカー (Biomarkers)',
      protocolHeader: '詳細施術プロトコルおよび特徴',
      reserveBtn: 'このプログラムで相談予約',
      closeBtn: '閉じる',
      confirmTitle: '相談予約が完了いたしました',
      confirmSubtitle: 'ご記入いただいた連絡先へ、担当者より個別にご連絡いたします。',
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
      brandTitle: 'RaphaCell The Private (日韓再生医療 韓国センター)',
      brandSub: '日本厚生労働省 第2種届出・受理 天神ホリスティックビューティークリニック & AS Medical Support CPC 提携',
      supportDesk: 'VIP専用直通相談: ラファセル・ザ・プライベート 支援センター（事前予約制）',
      privacy: 'プライバシーポリシー',
      medicalLaw: '医療法遵守告知',
      mhlwCheck: '厚生労働省 再生医療等提供計画 公開一覧',
      opTitle: 'サイト運営管理者（委託運営）',
      opCompany: '<strong class="text-slate-300">商号:</strong> ㈱K-MediPlus (ケイメディプラス)',
      opBizNum: '<strong class="text-slate-300">事業者登録番号:</strong> 431-81-03267',
      opAddress: '<strong class="text-slate-300">所在地:</strong> ソウル特別市 中区 世宗大路20キル 19, 2階 (太平路1街, ユソンビル)',
      opContact: '<strong class="text-slate-300">代表電話:</strong> 02-734-1075 &nbsp;|&nbsp; <strong class="text-slate-300">メール:</strong> contact@kmediplus.com',
      opNote: '※ 当サイトは韓国国内利用者の相談予約および情報提供のため、㈱K-MediPlusが委託運営しております。',
      clientTitle: '依頼元および日本現地医療機関',
      clientEntity: '<strong class="text-slate-300">依頼元:</strong> 医療法人ひまわり会（天神ホリスティックビューティークリニック）',
      clientAddress: '<strong class="text-slate-300">医療機関所在地:</strong> 日本 福岡県福岡市中央区大名1-14-45 QizTENJIN 3階 (〒810-0041)',
      clientPhone: '<strong class="text-slate-300">医療機関連絡先:</strong> +81-92-791-6116 (092-791-6116)',
      clientPlan: '<strong class="text-slate-300">日本 厚生労働省届出・受理計画:</strong> 第2種 自家脂肪幹細胞 [糖尿病(PB7230009), 肝障害(PB7200020), 慢性疼痛(PB7230008)], 第2種 肌再生(線維芽細胞 PB7210002), 第3種 がんNK細胞(PC7220013)',
      clientPartner: '<strong class="text-slate-300">韓国 提携クリニック:</strong> ラファセル医院（1:1事前精密スクリーニングおよび適格性判定）',
      rights: '© 2026 RaphaCell The Private. All rights reserved. 委託運営: ㈱K-MediPlus',
      disclaimer: '本ウェブサイトの臨床データおよび届出受理番号は、日本厚生労働省再生医療提供計画受理に基づいています。'
    }
  },

  en: {
    langLabel: 'English',
    nav: {
      authority: "Medical Team",
      technology: "Core Technology",
      programs: "Programs",
      globalLoop: "Global Loop",
      clinicalCases: "Clinical Cases",
      vipReservation: "VIP Inquiry",
      mhlwBadge: "Japan MHLW Class 2 Certified",
      ctaBtn: "1:1 Private Consultation",
    },
    hero: {
      badge: 'Partnered with Tenjin Holistic Beauty Clinic — Japan MHLW Class 2 Certified',
      title1: 'In Just 4 Hours, 96%+ Live Cell Miracle —',
      title2: 'Premier VVIP Regenerative Medicine<br />Endorsed by Top Authorities',
      desc: 'With zero frozen cell loss, <strong class="text-brand-goldLight font-semibold">fresh 96%+ live cells extracted via AS Medical Support CPC</strong> are administered on the same day.<br class="hidden sm:inline" />Directed by Dr. Kim Eung-seok, President of Korean Society for Stem Cell Therapy, via the 1:1 Pre-screening Dual-Gate System.',
      primaryCta: 'Book VIP 1:1 Private Consultation',
      secondaryCta: 'Explore 3 Authorized Programs',
      stat1Val: '96%+',
      stat1Lbl: 'Live Cell Viability (Non-frozen 3D)',
      stat2Val: 'Class 2',
      stat2Lbl: 'MHLW Class 2 Official Approval',
      stat3Val: 'Dual-Gate',
      stat3Lbl: 'KR-JP Dual-Gate Pre-screening',
      stat4Val: 'AS Medical',
      stat4Lbl: 'CPC Global Bio-Partner'
    },
    authority: {
      pill: 'ACADEMIC & CLINICAL AUTHORITY',
      title: 'Top Korea-Japan Authority in Regenerative Medicine One-Stop Lineup',
      desc: 'From precision pre-screening to domestic autologous activated cell synergy and Japan MHLW-approved cultured stem cell administration.',
      // Row 1 - Card 1: Dr. Kim Eung-seok
      doc1Role: 'Chief Pre-Screening Physician',
      doc1Name: 'Dr. Kim Eung-seok (M.D., Ph.D.)',
      doc1Title: 'President, Korean Society for Stem Cell Therapy',
      doc1Quote: '1:1 Pre-Screening Precision Global System',
      doc1P1: 'President, Korean Society for Stem Cell Therapy (Incumbent)',
      doc1P2: 'Internal Medicine Specialist / Authority in Metabolic & Immune Activated Cell Therapy',
      doc1P3: 'Led establishment of clinical evaluation & treatment guidelines for regenerative medicine',
      doc1P4: 'Customized precision screening protocol per patient',
      doc1MetaLbl: 'Specialty',
      doc1MetaVal: 'Internal Medicine / Stem Cell Regenerative Medicine',
      // Row 1 - Card 2: Dr. Shinjiro Matsuo
      doc2Role: 'Japan Chief Medical Director',
      doc2Name: 'Dr. Shinjiro Matsuo (Dermatology Specialist)',
      doc2Title: 'President, Himawari Medical Corporation (Est. 2000, 7 Medical Centers)',
      doc2Quote: 'Chief Physician Directing Regenerative Medicine Across Fukuoka & Tokyo Clinics',
      doc2P1: 'President, Himawari Medical Corporation (Founded 2000, 7 clinical facilities)',
      doc2P2: 'Kanazawa Medical Univ. grad / Kyushu Univ. Dermatology & National Fukuoka Central Hospital',
      doc2P3: 'Member of Japan Society for Regenerative Medicine & Anti-Aging Medicine',
      doc2P4: 'Directly oversees clinical care & protocols across Tenjin HBC & R CLINIC Shoto',
      doc2MetaLbl: 'Specialty',
      doc2MetaVal: 'Dermatology / Regenerative & Anti-Aging Medicine',
      // Row 2 - Card 3: RaphaCell Clinic
      clinic1Role: 'Autologous Activated Cell Therapy Clinic',
      clinic1Name: 'RaphaCell Clinic',
      clinic1Title: 'Autologous Activated Cell Regenerative Therapy',
      clinic1Quote: 'Activated autologous cell procedure & regenerative maximization',
      clinic1P1: 'Patented technology-based autologous activated cell procedure',
      clinic1P2: 'Immediate infusion after autologous blood harvest and complex cell activation',
      clinic1P3: 'Boosting cultured stem cell engraftment rate through microenvironment enhancement',
      clinic1P4: 'Strengthening immune balance & maximizing regenerative response rate',
      clinic1MetaLbl: 'Core Role',
      clinic1MetaVal: 'Autologous Activated Cell Regenerative Therapy',
      // Row 2 - Card 4: Tenjin HBC
      clinic2Role: 'Japan Clinical Treatment Facility',
      clinic2Name: 'Tenjin Holistic Beauty Clinic (Tenjin HBC)',
      clinic2Title: 'Fukuoka Tenjin · Japan MHLW Class 2 Certified (PB7230009)',
      clinic2Quote: 'Aseptic one-stop targeted precision administration clinic',
      clinic2P1: 'Officially certified under Japan\'s Act on the Safety of Regenerative Medicine (Class 2)',
      clinic2P2: 'Equipped with top-tier sterile surgical suites & private VVIP recovery suites',
      clinic2P3: 'Over 96% high viability cultured stem cell sterile same-day administration',
      clinic2P4: 'Dedicated 1:1 precision treatment system by medical specialists',
      clinic2MetaLbl: 'Location',
      clinic2MetaVal: 'Fukuoka Tenjin',
      dualGateTitle: 'What is the Korea-Japan 3-Step Safety Protocol?',
      dualGateDesc: 'Eliminating indiscriminate procedures, [Step 1] Dr. Kim Eung-seok verifies treatment eligibility through precision medical screening in Korea, [Step 2] RaphaCell Clinic optimizes the internal microenvironment with uncultured activated autologous cells, and [Step 3] Tenjin HBC in Fukuoka safely administers cultured stem cells under Japan MHLW standards.',
      gate1Scope: 'Korea Pre-Screening Lead',
      gate1Badge: 'Step 1: Korea Internal Medicine Precision Screening',
      gate1Desc: 'Comprehensive 1:1 internal medical evaluation by Dr. Kim Eung-seok to assess eligibility and design tailored protocols.',
      gate1Loc: 'Seoul, Korea',
      gate1Tag: 'Pre-Precision Screening',
      gate2Scope: 'Synergy Priming Procedure',
      gate2Badge: 'Step 2: RaphaCell Activated Cell Boosting',
      gate2Desc: 'Internal microenvironment optimization via active cellular priming at RaphaCell Clinic to maximize stem cell engraftment.',
      gate2Loc: 'RaphaCell Clinic, Korea',
      gate2Tag: 'In-vivo Optimization Boost',
      gate3Scope: 'Japan Main Procedure',
      gate3Badge: 'Step 3: Japan Tenjin HBC Cultured Stem Cell Therapy',
      gate3Desc: 'Aseptic same-day targeted infusion of cultured stem cells under strict MHLW standards at Tenjin HBC Clinic in Fukuoka, Japan.',
      gate3Loc: 'Fukuoka Tenjin, Japan',
      gate3Tag: 'MHLW-Authorized Procedure'
    },
    technology: {
      pill: "JAPAN'S TOP 3 CELL PROCESSING CENTERS",
      title: "Japan's Top 3 Cell Processing Centers & Advanced Culture Technologies",
      desc: 'Autologous Adipose Stem Cells (AS MEDICAL SUPPORT) · Dermal Fibroblasts (CELLBANK) · NK Immune Cells (MEDINET) — Japan MHLW Officially Licensed #1 Certified Cell Processing Centers',
      coreTechHeader: 'Core Capabilities',
      
      // Company 1: AS Medical Support
      c1Tag: 'Adipose-Derived Stem Cell Culture Technology',
      c1License: 'Specific Cell Processing Facility License (FA7210002)',
      c1Name: 'AS MEDICAL SUPPORT',
      c1Subtitle: 'Precision Cell Culture Technology for Adipose-Derived Stem Cells',
      c1Stat1: '1,000+ Annual Culture Cases',
      c1Stat2: '96%+ Viability Rate (48h Standard)',
      c1Stat3: 'Class 100 Biosafety Cleanbench',
      c1Overview: 'Equipped with proprietary technology to isolate, stably expand, and harvest stem cells from adipose tissue. Boasts over 1,000 annual culture cases according to corporate data.',
      c1Feat1T: 'Isolation & Stepwise Scaled Expansion',
      c1Feat1D: 'Established safe isolation and stepwise scaled culture protocols for adipose stem cells.',
      c1Feat2T: 'Cell Size & Viability Screening Control',
      c1Feat2D: 'Strict sorting control optimized for cell viability and safe microvascular transit.',
      c1Feat3T: 'Cleanroom Classification Management',
      c1Feat3D: 'Anteroom Class 10,000 · Processing Room Class 1,000 · Biosafety Bench Class 100',
      c1Feat4T: '48h Viability 96%+ Maintained',
      c1Feat4D: 'Maintains 96%+ viability when administered within 48 hours post-culture (corporate data).',
      c1Feat5T: 'Pre-Shipment Quality Control (3-Tier)',
      c1Feat5D: 'Strict pre-release testing including sterility, endotoxin, and mycoplasma clearance.',
      c1Badge: '#1 Adipose Stem Cell CPC in Japan · MHLW Certified',
      c1Tech: 'Autologous Adipose Stem Cell (ADSC) 3D Non-Frozen Fresh Culture Technology',
      c1Desc: "Japan's undisputed leader in adipose-derived mesenchymal stem cell (ADSC) processing, pioneering the 96%+ fresh live cell same-day aseptic infusion system to overcome cryo-preservation damage.",

      // Company 2: CellBank
      c2Tag: 'Dermal Fibroblast Culture Technology',
      c2License: 'Specific Cell Processing Facility License (FA3150017)',
      c2Name: 'CELLBANK',
      c2Subtitle: 'Precision Culture & Long-Term Storage of Autologous Dermal Fibroblasts',
      c2Stat1: 'Animal-Free (100% Autologous Serum)',
      c2Stat2: '-196°C Cell Bank',
      c2Stat3: 'Certificate of Analysis Issued',
      c2Overview: 'Possesses proprietary cell processing technology isolating dermal fibroblasts and culturing them using 100% autologous patient serum.',
      c2Feat1T: 'Isolation & Expansion Culture',
      c2Feat1D: 'Safe isolation and high-density expansion of autologous dermal fibroblasts.',
      c2Feat2T: 'Animal-Free Culture Process',
      c2Feat2D: '100% patient autologous serum process free of animal-derived components.',
      c2Feat3T: 'Zero Animal Serum or Enzymes',
      c2Feat3D: 'Strict culture control eliminating all animal-origin enzymes and reagents.',
      c2Feat4T: 'Strict Passage Number Limits',
      c2Feat4D: 'Restricted to maximum 5 passages for fibroblasts and 3 for adipose stem cells.',
      c2Feat5T: 'Certificate of Analysis Issued',
      c2Feat5D: 'Official Certificate of Analysis issued verifying exact cell count and viability.',
      c2Feat6T: 'Non-Frozen (Fresh Live) Transport',
      c2Feat6D: 'Safe temperature-controlled transport of unfrozen, viable cells in native state.',
      c2Feat7T: 'Triple Sample Mix-Up Prevention',
      c2Feat7D: 'Barcode verification, double check, and genetic profiling to eliminate mix-ups.',
      c2Feat8T: '-196°C Long-Term Cell Storage',
      c2Feat8D: 'Ultra-low temperature long-term cell preservation in liquid nitrogen (-196°C) tanks.',
      c2Badge: '#1 Skin Regenerative Medicine in Japan · MHLW Certified Facility',
      c2Tech: 'Autologous Dermal Fibroblast Transplantation & Cryo-Banking',
      c2Desc: 'Japan\'s premier skin regenerative medicine enterprise certified under the 2014 Regenerative Medicine Safety Act in 2015. Operating a 300㎡ bio-cleanroom CPC in Tokyo partnering with over 100 medical institutions nationwide.',

      // Company 3: MEDINET
      c3Tag: 'Immune Cell Culture Technology',
      c3License: 'Specific Cell Processing Facility License (FA3150001)',
      c3Name: 'MEDINET',
      c3Subtitle: 'From Immune Cell Expansion to Manufacturing & Quality Assurance',
      c3Stat1: 'Approx. 200,000+ Cumulative Cell Processing Records',
      c3Stat2: 'Tokyo Stock Exchange Listed (2370)',
      c3Stat3: 'Global QC/QA System',
      c3Overview: 'Drawing upon extensive culture and processing experience with diverse immune cells including NK cells, develops and operates leading-edge cell therapy manufacturing processes.',
      c3Feat1T: 'Multi-Immune Cell Culture & Processing',
      c3Feat1D: 'Culture and processing of diverse immune cells: NK, NKT, Dendritic (DC), γδT, and αβT cells.',
      c3Feat2T: 'Immune Activation & Expansion Process',
      c3Feat2D: 'Proprietary stimulation and proliferation protocols for NKT-activated dendritic cells.',
      c3Feat3T: 'Patient-Specific Process Control',
      c3Feat3D: 'Dedicated tailored cell processing tailored to individual patient cell characteristics.',
      c3Feat4T: 'Cell Cryopreservation & Storage Process',
      c3Feat4D: 'Precision freezing protocols that minimize loss of intrinsic immune potency.',
      c3Feat5T: 'Integrated QC / QA Framework',
      c3Feat5D: 'Quality Control (QC) and Quality Assurance (QA) operating at global clinical standards.',
      c3Feat6T: 'Process Development, Tech Transfer & Facility Design',
      c3Feat6D: 'Extensive expertise in bioprocess design, technology transfer, and clean facility architecture.',
      c3Badge: 'Tokyo Stock Exchange Listed (TSE 2370) · Japan\'s Pioneer in Cancer Immunotherapy',
      c3Tech: 'Autologous Highly-Activated NK Cell Mass Expansion Technology',
      c3Desc: 'Founded in 1995 and publicly listed on the Tokyo Stock Exchange, MEDINET is Japan\'s foremost authority in cancer immuno-cell therapy with approx. 200,000 cumulative cell processing records across its Shinagawa and Yokohama facilities.',

      // Supporting comparison and timeline (AS Medical Support Proprietary)
      asSectionPill: 'AS MEDICAL SUPPORT CPC PROPRIETARY TECHNOLOGY',
      asSectionTitle: 'AS Medical Support CPC: Why Administer <span class="text-gold-gradient font-serif font-bold">"Live Cells"</span>?',
      asSectionDesc: 'AS Medical Support delivers cultured stem cells to medical institutions in an unfrozen, live-cell state. Administered within 48 hours of culture completion, maintaining a viability rate of over 96%.',
      feat1Title: 'High-Purity Damage-Free Cell Isolation',
      feat1Desc: 'Prevents shear stress cell rupture from harsh centrifugation, gently harvesting pristine undifferentiated stem cells via a 3D porous matrix.',
      feat2Title: '96%+ Certified Viability (FACS)',
      feat2Desc: 'Administered within 4 hours without freezing at -196°C, preserving mitochondrial respiration and telomere integrity.',
      feat3Title: '3.8x Paracrine Growth Factor Output',
      feat3Desc: 'Fresh live cells actively home to damaged tissues, immediately releasing vital regenerative factors (VEGF, HGF, IGF-1).',
      compLeftBadge: 'Premium Standard',
      compLeftTitle: 'AS MEDICAL SUPPORT 96%+ Fresh Live Cells',
      compLeftSub: 'Non-woven matrix extraction & direct-delivered fresh live cells',
      compLeftP1T: '96%+ High Viability',
      compLeftP1D: 'Administered within 48 hours after culture completion to maintain high cell viability.',
      compLeftP2T: 'Zero Thawing Damage',
      compLeftP2D: 'Cultured precisely for the treatment day and delivered unfrozen, preventing cryo-thaw damage and eliminating DMSO cryo-preservatives.',
      compLeftP3T: 'Non-Woven Matrix Extraction',
      compLeftP3D: 'Extracts stem cells via a non-woven matrix instead of enzymatic digestion, significantly reducing cellular stress.',
      compRightTitle: 'Conventional Frozen Cryo-Preserved Cells',
      compRightSub: 'Liquid Nitrogen Storage & Thawing Process',
      compRightP1T: 'Damage Upon Thawing',
      compRightP1D: 'It is reported that more than 50% of stem cells perish upon thawing.',
      compRightP2T: 'Decreased Cellular Activity',
      compRightP2D: 'Metabolic activity (NAD activity) immediately after thawing is reported to be less than one-third compared to recovered cells (Komura et al., 2022 Japan Anti-Aging Society).',
      compRightP3T: 'Reduced Homing Effect',
      compRightP3D: 'Frozen-thawed cells demonstrate significantly lower homing efficiency to damaged tissues compared to live cells (Cottle et al., 2022).',
      timelineTitle: 'AS MEDICAL SUPPORT 4-Hour Non-Frozen One-Stop Protocol',
      time1T: 'Minimally Invasive Harvest',
      time1D: 'Dedicated surgeon safely collects autologous micro-fat in 15 minutes at Tenjin Clinic',
      time2T: 'High-Purity Precision Isolation',
      time2D: 'Isolated cleanly inside AS Medical CPC Class 100 cleanrooms without cell stress',
      time3T: '96%+ Viability FACS Verification',
      time3D: 'Real-time FACS flow cytometry confirms 96%+ live cell viability on site',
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
      card1Title: 'Autologous Adipose Stem Cells<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">Chronic Pain, Diabetes & Liver Metabolic Regeneration, Anti-Aging</span>',
      card1Desc: 'Reverses insulin resistance, normalizes NAFLD & liver enzymes, and restores pancreatic beta-cell function.',
      card1Snip1Lbl: 'HbA1c (Glycated Hemoglobin)',
      card1Snip2Lbl: 'AST / ALT Liver Enzymes',
      card2Code: 'Approval PB7200020',
      card2Type: 'Class 3 Regenerative Medicine',
      card2Title: 'Autologous Dermal Fibroblasts<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">Dermal Fibroblast Transplantation & Skin Reverse-Aging</span>',
      card2Desc: 'Reconstructs autologous dermal fibroblasts, restores 3D collagen matrix density, and rejuvenates deep structural skin layers.',
      card2Snip1Lbl: 'VAS Elasticity Rating',
      card2Snip2Lbl: 'Dermal Density Increase',
      card3Code: 'Approval PB7230008',
      card3Type: 'Class 3 Regenerative Medicine',
      card3Title: 'Autologous NK Immune Cells<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">Cancer Immunotherapy, Immune Boosting, Anti-Aging</span>',
      card3Desc: 'Expands 2–5 billion autologous NK cells over 2 weeks in aseptic GMP culture, increasing abnormal cell cytotoxicity by 8x.',
      card3Snip1Lbl: 'NK Cell Activity',
      card3Snip2Lbl: 'IFN-γ Secretion',
      badgeDiabetes: 'Diabetes',
      badgeDiabetesCode: 'Approval PB7230009',
      badgeLiver: 'Liver Disorders (NAFLD/Cirrhosis)',
      badgeLiverCode: 'Approval PB7200020',
      badgePain: 'Chronic Pain (Joint/Spine)',
      badgePainCode: 'Approval PB7230008',
      badgeCpcLabel: 'Dedicated CPC Facility',
      badgeCpcAs: 'AS Medical Support (CPC)',
      badgeDermal: 'Skin Regeneration (Fibroblasts)',
      badgeDermalCode: 'Approval PB7210002 (Class 2)',
      badgeCpcCellbank: 'CellBank (CPC)',
      badgeNk: 'Cancer NK Cell Immunotherapy',
      badgeNkCode: 'Approval PC7220013 (Class 3)',
      badgeCpcMedinet: 'MEDINET (TSE Listed)'
    },
    globalLoop: {
      pill: 'Global VIP Concierge Loop',
      title: 'Seoul–Fukuoka Tenjin One-Stop Premium Loop',
      desc: 'Seamless full-itinerary accompaniment from Dr. Kim Eung-seok\'s pre-screening in Seoul to Tenjin Clinic in Japan and post-treatment monitoring.',
      s1Tag: 'STEP 01 (SEOUL)',
      s1Title: '1:1 Consultation with Dr. Kim',
      s1Desc: 'Internal medicine & biomarker assessment to determine precise treatment eligibility.',
      s1Meta: 'Seoul VIP Consultation Suite (1–2 hrs)',
      s2Tag: 'STEP 02 (방일 1회차)',
      s2Title: 'Fast-Track & VIP Escort',
      s2Desc: 'Direct airport limousine transfer & dedicated bilingual medical concierge escort.',
      s2Meta: 'Direct transfer to Tenjin Clinic',
      s3Tag: 'STEP 03 (TENJIN CLINIC)',
      s3Title: '96%+ Live Cell Same-Day Treatment',
      s3Desc: 'AS Medical CPC 3D-isolated 96%+ live cells infused in non-frozen state within 4 hours.',
      s3Meta: 'Completed in 4 hours & same-day recovery',
      s4Tag: 'STEP 04 (SEOUL FOLLOW-UP)',
      s4Title: 'Follow-up Biomarker Reports',
      s4Desc: 'Comprehensive cellular vitality & blood biomarker reports issued at 1, 3, and 6 months.',
      s4Meta: 'Dedicated care by Dr. Kim Eung-seok'
    },
    clinicalCases: {
      pill: 'CLINICAL CASE PROFILES',
      title: 'Clinical Case Profiles & Treatment Protocols',
      desc: 'Clinical case profiles and prescribed treatment protocols of patients receiving autologous cultured adipose stem cell therapy for refractory chronic conditions. (*In compliance with medical advertising regulations, specific therapeutic outcomes and before/after values are not published online and can be reviewed during private 1:1 medical consultation.)',
      tab1: 'Case 1: 54yo Male (15-Year History Type 2 Diabetes)',
      tab2: 'Case 2: 62yo Male (7-Year History Diabetes)',
      tab3: 'Case 3: 51yo Female (5-Year History Diabetes)',
      tab4: 'Case 4: 42yo Male (10-Year History Diabetes)',
      
      c1Tag: 'CASE RECORD #M-2026-001',
      c1Title: '54-year-old Male | 15-Year History Type 2 Diabetes',
      c1Sub: 'Precision targeted infusion of autologous cultured adipose stem cells (3 sessions) for beta-cell microenvironment management',
      c1Badge: 'Regenerative Therapy: Autologous Adipose Stem Cell 3-Session IV Infusion',
      
      c2Tag: 'CASE RECORD #M-2026-002',
      c2Title: '62-year-old Male | 7-Year History Diabetes',
      c2Sub: 'Targeted autologous stem cell infusion (3 sessions) for microvascular reconstruction and cardiovascular risk management',
      c2Badge: 'Regenerative Therapy: Autologous Adipose Stem Cell 3-Session IV Infusion',
      
      c3Tag: 'CASE RECORD #M-2026-003',
      c3Title: '51-year-old Female | 5-Year History Diabetes',
      c3Sub: 'Regenerative cell therapy (3 sessions) for insulin sensitization and metabolic equilibrium management',
      c3Badge: 'Regenerative Therapy: Autologous Adipose Stem Cell 3-Session IV Infusion',

      c4Tag: 'CASE RECORD #M-2026-004',
      c4Title: '42-year-old Male | 10-Year History Diabetes',
      c4Sub: 'Targeted endocrine protection (3 sessions) to halt chronic diabetic vascular degradation',
      c4Badge: 'Regenerative Therapy: Autologous Adipose Stem Cell 3-Session IV Infusion',
      protocolDesc: '<strong>Clinical Protocol</strong>: AS Medical Support CPC Patented 3D-Isolated Autologous Adipose Stem Cells (3 Precision Sessions)',
      protocolBadge: 'Tenjin HBC, Fukuoka · MHLW Class II Official Approval',

      findingsHeading: 'Patient Clinical History & Baseline Findings',
      diagLabel: 'Diagnosis',
      symptomLabel: 'Chief Complaint',
      focusLabel: 'Key Clinical Focus',
      screeningText: '1:1 Pre-Screening by Korean Internal Medicine Specialists',
      
      protocolHeading: 'Prescribed Program & Administration Protocol',
      programLabel: 'Prescribed Program',
      programVal: 'Autologous Cultured Adipose Stem Cells (MHLW Class II PB7230009)',
      cpcLabel: 'Culture Facility',
      cpcVal: 'AS Medical Support CPC Non-Frozen Fresh Live Cells',
      adminLabel: 'Administration',
      adminVal: 'Tenjin HBC Fukuoka: Intravenous Drip Infusion (3 Sessions Total)',
      dayCareText: 'Tenjin HBC Fukuoka: 4-Hour Aseptic Day Care Completed',
      
      complianceNotice: 'Specific pre- and post-treatment clinical outcomes cannot be published online under regulatory policies; as treatment is performed in Japan, final medical verification is confirmed directly at the Japanese medical institution.',
      consultBtn: 'Book 1:1 Consultation',

      c1Diag: 'Diagnosed with Type 2 Diabetes in 2010',
      c1Symptom: 'Poor glycemic control. Treated with diet, exercise, injections, and oral medications, but difficult to cure',
      c1Focus: '',

      c2Diag: 'Diagnosed with Diabetes in 2018',
      c2Symptom: 'Poor glycemic control. Treated with diet, exercise, injections, and oral medications, but difficult to cure',
      c2Focus: '',

      c3Diag: 'Diagnosed with Diabetes in 2020',
      c3Symptom: 'Poor glycemic control. Treated with diet, exercise, injections, and oral medications, but difficult to cure',
      c3Focus: '',

      c4Diag: 'Diagnosed with Diabetes in 2015',
      c4Symptom: 'Poor glycemic control. Treated with diet, exercise, injections, and oral medications, but difficult to cure',
      c4Focus: ''
    },
    reservation: {
      pill: 'Private VIP Reservation',
      title: 'VIP 1:1 Confidential Private Consultation',
      desc: 'All personal information is 100% encrypted in compliance with medical privacy laws and routed exclusively to Dr. Kim Eung-seok\'s clinical team.',
      nameLabel: 'Full Name',
      namePlaceholder: 'John Doe (or full legal name)',
      phoneLabel: 'Mobile Phone',
      emailLabel: 'Email Address (Optional)',
      programLabel: 'Preferred Treatment Program',
      programOptDefault: 'Please select your desired treatment program',
      programPlaceholder: 'Please select your program of interest',
      programOpt1: 'Cultured Adipose Stem Cells — Chronic Pain, Diabetes, Metabolic & Anti-Aging (Approval PB7230009)',
      programOpt2: 'Cultured Dermal Fibroblasts — Autologous Fibroblast Skin Reverse-Aging (Approval PB7200020)',
      programOpt3: 'Cultured Autologous NK Cells — Oncology, Immunity & Anti-Aging (Approval PB7230008)',
      programOpt4: 'VVIP Comprehensive Whole-Body Stem Cell & NK Integrated Package',
      dateLabel: 'Preferred Consultation Date',
      clinicNotice: '(* RaphaCell Clinic is closed on Wednesdays; please note when booking in-person visits)',
      timeLabel: 'Consultation Type',
      timeOpt1: 'In-Person Visit (10:00 AM - 12:00 PM)',
      timeOpt2: 'In-Person Visit (2:00 PM - 5:00 PM)',
      timeOpt3: 'Non-Face-to-Face Online Consultation',
      timeOpt4: 'Non-Medical Phone Consultation',
      notesLabel: 'Current Health Condition & Medical History (Optional)',
      notesPlaceholder: 'Please share any diagnosed conditions (diabetes, hepatic dysfunction, immune fatigue, etc.), current medications, or therapy goals for personalized pre-analysis.',
      nameError: 'Please enter a name with at least 2 characters.',
      phoneError: 'Please enter a valid mobile phone number.',
      agreeAllLabel: '[Agree to All] I agree to personal information collection/use, sensitive health data processing, and entrustment to K-MediPlus Inc. (including third-party disclosure and overseas transfer).',
      privacyLabel: '[Required] I agree to the collection and use of personal information for consultation booking.',
      privacyDetails: '<div>· <strong>Collected Items</strong>: Name, Contact Number, Email (Optional), Preferred Date, Program</div><div>· <strong>Purpose</strong>: Consultation receipt, identity verification, scheduling & VIP consultation guidance</div><div>· <strong>Retention</strong>: Until consultation and booking purposes are fulfilled (in compliance with applicable laws)</div>',
      sensitiveLabel: '[Required] I separately agree to the collection and use of health (sensitive) information.',
      sensitiveDetails: '<div>· <strong>Collected Items</strong>: Current health status, medical history, medications, test records, etc.</div><div>· <strong>Purpose</strong>: Preparation for medical consultation and booking support with partner clinic in Japan</div><div>· <strong>Retention</strong>: Until medical consultation and treatment assistance purposes are fulfilled</div>',
      transferLabel: '[Required] I agree to third-party provision (including operator) and international transfer (to Japan) of personal data.',
      transferDetails: '<div>· <strong>Recipient</strong>: <span class="text-brand-goldLight font-semibold">K-MediPlus Inc.</span> (Operating Agency) & Partner Clinics (<span class="text-brand-goldLight font-semibold">RaphaCell Clinic</span>, Fukuoka <span class="text-brand-goldLight font-semibold">Tenjin Holistic Beauty Clinic</span>, etc.)</div><div>· <strong>Purpose</strong>: VIP regenerative medicine consultation, appointment arrangement, and treatment booking support in Japan</div><div>· <strong>Items Transferred</strong>: Name, contact number, sensitive health information and consultation notes (preferred dates, preliminary test results)</div><div>· <strong>Destination Country</strong>: Japan (Fukuoka)</div><div>· <strong>Timing & Method</strong>: Securely transmitted to Tenjin HBC upon reservation confirmation</div><div>· <strong>Retention Period</strong>: Until purpose fulfillment (retained in compliance with medical data preservation laws)</div>',
      submitBtn: 'Complete VIP 1:1 Consultation Request',
      submitNotice: 'Our dedicated VIP concierge manager will contact you individually upon receipt.'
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
      brandTitle: 'RaphaCell The Private (Korea-Japan Regenerative Medicine Center)',
      brandSub: 'Partnered with Tenjin Holistic Beauty Clinic (Japan MHLW Class 2 Certified) & AS Medical Support CPC',
      privacy: 'Privacy Policy',
      medicalLaw: 'Medical Compliance Notice',
      mhlwCheck: 'MHLW Published Regenerative Medicine Plans',
      opTitle: 'Site Operator & Management (Consigned Operator)',
      opCompany: '<strong class="text-slate-300">Company Name:</strong> K-MediPlus Inc.',
      opBizNum: '<strong class="text-slate-300">Business Registration No.:</strong> 431-81-03267',
      opAddress: '<strong class="text-slate-300">Address:</strong> 2F, Yuseong Bldg, 19 Sejong-daero 20-gil, Jung-gu, Seoul, Korea',
      opContact: '<strong class="text-slate-300">Phone:</strong> +82-2-734-1075 &nbsp;|&nbsp; <strong class="text-slate-300">Email:</strong> contact@kmediplus.com',
      opNote: '※ This website is consigned to and operated by K-MediPlus Inc. for appointment scheduling and information services.',
      clientTitle: 'Commissioning Medical Entity & Local Clinic',
      clientEntity: '<strong class="text-slate-300">Client:</strong> Medical Corporation Himawarikai (Tenjin Holistic Beauty Clinic)',
      clientAddress: '<strong class="text-slate-300">Clinic Address:</strong> 3F QizTENJIN, 1-14-45 Daimyo, Chuo-ku, Fukuoka-shi, Fukuoka, Japan (〒810-0041)',
      clientPhone: '<strong class="text-slate-300">Clinic Contact:</strong> +81-92-791-6116',
      clientPlan: '<strong class="text-slate-300">Japan MHLW Accepted Plans:</strong> Class 2 Autologous Adipose Stem Cells [Diabetes(PB7230009), Liver Disorder(PB7200020), Chronic Pain(PB7230008)], Class 2 Dermal Fibroblasts(PB7210002), Class 3 NK Cells(PC7220013)',
      clientPartner: '<strong class="text-slate-300">Korea Partner Clinic:</strong> RaphaCell Clinic (1:1 Precision Screening & Eligibility Assessment)',
      rights: '© 2026 RaphaCell The Private. All rights reserved. Consigned Operator: K-MediPlus Inc.',
      disclaimer: 'All clinical biomarkers and approval codes on this site are based on official Japan MHLW regenerative medicine filings.'
    }
  },

  vi: {
    langLabel: 'Tiếng Việt',
    nav: {
      authority: "Đội ngũ Y khoa",
      technology: "Công nghệ Tế bào",
      programs: "Chương trình",
      globalLoop: "Quy trình Toàn cầu",
      clinicalCases: "Ca Lâm sàng",
      vipReservation: "Tư vấn VIP",
      mhlwBadge: "Bộ Y tế Nhật Bản cấp phép Loại 2",
      ctaBtn: "Tư vấn 1:1 VIP",
    },
    hero: {
      badge: 'Hợp tác chính thức cùng Tenjin Holistic Beauty Clinic - Được Bộ Y tế Nhật Bản (MHLW) cấp phép Loại 2',
      title1: 'Chỉ 4 giờ, Kỳ tích của 96%+ Tế bào sống —',
      title2: 'Y học Tái tạo VVIP được bảo chứng<br />bởi các chuyên gia đầu ngành Hàn - Nhật',
      desc: 'Loại bỏ hoàn toàn tổn thương do đông lạnh tế bào, công nghệ <strong class="text-brand-goldLight font-semibold">chiết tách 3D không dệt độc quyền của AS Medical Support CPC</strong> truyền chính xác <strong class="text-brand-goldLight font-semibold">96%+ tế bào sống tươi mới</strong> ngay trong ngày.<br class="hidden sm:inline" />Hệ thống sàng lọc kép Dual-Gate 1:1 được thiết kế trực tiếp bởi TS.BS Kim Eung-seok, Chủ tịch Hiệp hội Trị liệu Tế bào Gốc Hàn Quốc.',
      primaryCta: 'Đăng ký Tư vấn Riêng tư 1:1',
      secondaryCta: 'Xem 3 Chương trình Điều trị Cốt lõi',
      stat1Val: '96%+',
      stat1Lbl: 'Tỷ lệ Tế bào sống (3D Không đông lạnh)',
      stat2Val: 'Loại 2',
      stat2Lbl: 'MHLW Nhật Bản Cấp phép Chính thức',
      stat3Val: 'Dual-Gate',
      stat3Lbl: 'Sàng lọc Kép Chuyên sâu Hàn - Nhật',
      stat4Val: 'AS Medical',
      stat4Lbl: 'Đối tác Nuôi cấy Tế bào CPC Toàn cầu'
    },
    authority: {
      pill: 'Academic & Clinical Authority',
      title: 'Đội ngũ Chuyên gia Y học Tái tạo Hàng đầu Hàn - Nhật',
      desc: 'Sự kết hợp hoàn hảo giữa quy trình tiền sàng lọc 1:1 của TS.BS Kim Eung-seok và phòng khám Tenjin Holistic Beauty Clinic được Bộ Y tế Nhật Bản cấp phép.',
      doc1Role: 'Trưởng ban Tiền sàng lọc Hàn Quốc',
      doc1Name: 'TS.BS Kim Eung-seok (Dr. Kim Eung-seok)',
      doc1Title: 'Bác sĩ Chuyên khoa Nội · Chủ tịch Hiệp hội Trị liệu Tế bào Gốc Hàn Quốc',
      doc1Quote: '"Sáng lập Hệ thống Tiền Sàng lọc Kép Dual-Gate 1:1"',
      doc1P1: 'Đương kim Chủ tịch Hiệp hội Trị liệu Tế bào Gốc Hàn Quốc',
      doc1P2: 'Chuyên gia nội khoa trực tiếp phân tích chuyên sâu các chỉ số sinh học chuyển hóa, tim mạch & tự miễn',
      doc1P3: 'Thiết kế liều lượng tế bào và đường truyền đích tối ưu hóa theo thể trạng từng bệnh nhân',
      doc1P4: 'Phụ trách báo cáo theo dõi chỉ số sinh học định kỳ sau 1, 3 và 6 tháng điều trị',
      // Row 1 - Card 2: Dr. Shinjiro Matsuo
      doc2Role: 'Bác sĩ Tổng Giám đốc Y khoa tại Nhật Bản',
      doc2Name: 'Bác sĩ Matsuo Shinjiro (Chuyên khoa Da liễu)',
      doc2Title: 'Chủ tịch Tập đoàn Y tế Himawari (Thành lập năm 2000, điều hành 7 cơ sở y tế)',
      doc2Quote: 'Bác sĩ chịu trách nhiệm điều hành y học tái tạo tại cả hai bệnh viện Fukuoka & Tokyo',
      doc2P1: 'Tốt nghiệp ĐH Y khoa Kanazawa / Từng công tác tại Khoa Da liễu ĐH Kyushu & Trung tâm Y tế Quốc gia Fukuoka',
      doc2P2: 'Thành viên Hiệp hội Y học Tái tạo & Hiệp hội Chống lão hóa Nhật Bản',
      doc2P3: 'Trực tiếp thăm khám và chủ trì phác đồ điều trị tại Tenjin HBC & R CLINIC Shoto',
      doc2P4: 'Chủ trì hướng dẫn lâm sàng nuôi cấy tế bào gốc, tái tạo da và chống lão hóa',
      doc2MetaLbl: 'Chuyên khoa',
      doc2MetaVal: 'Da liễu / Y học Tái tạo & Chống lão hóa',
      // Row 2 - Card 3: RaphaCell Clinic
      clinic1Role: 'Liệu pháp Tế bào Hoạt hóa Tự thân',
      clinic1Name: 'Phòng khám RaphaCell',
      clinic1Title: 'Điều trị Tái tạo Tế bào Hoạt hóa Tự thân',
      clinic1Quote: 'Thủ thuật tế bào tự thân hoạt hóa & tối đa hóa tái tạo',
      clinic1P1: 'Thủ thuật tế bào tự thân dựa trên công nghệ được cấp bằng sáng chế',
      clinic1P2: 'Truyền ngay sau khi chiết tách máu tự thân và hoạt hóa phức hợp tế bào',
      clinic1P3: 'Tạo vi môi trường tái tạo tự thân nhằm tăng tỷ lệ sống của tế bào gốc nuôi cấy',
      clinic1P4: 'Tăng cường cân bằng miễn dịch & tối đa hóa tỷ lệ phản hồi điều trị',
      clinic1MetaLbl: 'Vai trò cốt lõi',
      clinic1MetaVal: 'Điều trị tái tạo tế bào tự thân hoạt hóa',
      // Row 2 - Card 4: Tenjin HBC
      clinic2Role: 'Phòng khám Điều trị tại Nhật Bản',
      clinic2Name: 'Tenjin Holistic Beauty Clinic (Tenjin HBC)',
      clinic2Title: 'Fukuoka Tenjin · Được Bộ Y tế Nhật Bản cấp phép Loại 2 (Kế hoạch PB7230009)',
      clinic2Quote: 'Phòng khám truyền đích chính xác một cửa trong môi trường vô trùng',
      clinic2P1: 'Cơ sở y tế được cấp phép chính thức theo Đạo luật Y học Tái tạo Loại 2 Nhật Bản',
      clinic2P2: 'Trang bị phòng mổ vô trùng tiêu chuẩn cao nhất & phòng hồi sức VVIP riêng tư',
      clinic2P3: 'Truyền trong ngày tế bào gốc nuôi cấy sống trên 96% trong điều kiện vô trùng',
      clinic2P4: 'Hệ thống phác đồ điều trị chính xác 1:1 bởi đội ngũ bác sĩ chuyên khoa',
      clinic2MetaLbl: 'Vị trí',
      clinic2MetaVal: 'Fukuoka Tenjin (Nhật Bản)',
      qualityLbl: 'Tiêu chuẩn Chất lượng',
      qualityVal: 'MHLW Loại 2 & Tiêu chuẩn Quốc tế GMP',
      dualGateTitle: 'Hệ thống Tiền Sàng lọc Kép (Dual-Gate) của Bác sĩ Kim Eung-seok là gì?',
      dualGateDesc: 'Loại bỏ hoàn toàn chỉ định điều trị bừa bãi: [Gate 1] Xét nghiệm máu và miễn dịch chuyên sâu tại Hàn Quốc để đánh giá chỉ định lâm sàng khắt khe, sau đó [Gate 2] tiến hành điều trị an toàn với tế bào sống 96%+ tại phòng khám Tenjin Nhật Bản theo phác đồ cá nhân hóa độc quyền.',
      gate1Badge: 'Gate 1: Tiền sàng lọc Nội khoa Chuyên sâu tại Seoul',
      gate2Badge: 'Gate 2: Điều trị Tế bào sống 96%+ tại Tenjin Nhật Bản'
    },
    technology: {
      pill: 'AS Medical Support CPC Bio-Technology',
      title: 'Vì sao phải là <span class="text-gold-gradient">96%+ Tế bào sống tươi mới</span> mà không phải tế bào đông lạnh?',
      desc: 'Công nghệ chiết tách tiên tiến của AS Medical Support CPC đã loại bỏ hoàn toàn sự phá vỡ tế bào và độc tính từ chất đông lạnh hóa học (DMSO).',
      feat1Title: 'Công nghệ Chiết tách Không gian 3D',
      feat1Desc: 'Tránh hoàn toàn lực cắt ly tâm cơ học gây tổn thương tế bào; màng lọc ma trận 3D đa lỗ phân tách trọn vẹn tế bào gốc chưa biệt hóa có hoạt tính cao.',
      feat2Title: 'Tỷ lệ sống 96%+ (Kiểm chứng FACS)',
      feat2Desc: 'Không đông lạnh ở nhiệt độ -196°C, truyền trực tiếp cho bệnh nhân trong vòng 4 giờ giúp bảo tồn nguyên vẹn hoạt tính hô hấp ty thể và chiều dài telomere.',
      feat3Title: 'Yếu tố tăng trưởng Paracrine tăng 3,8 lần',
      feat3Desc: 'Tế bào tươi sống ngay khi đến mạch máu và mô đích sẽ tiết ra nồng độ cao các yếu tố tái tạo (VEGF, HGF, IGF-1) thúc đẩy khả năng tự chữa lành thần tốc.',
      compLeftBadge: 'Tiêu chuẩn Thượng lưu RPC',
      compLeftTitle: 'AS Medical 96%+ Tế bào Sống Tươi mới',
      compLeftSub: 'Chiết tách 3D & Truyền trực tiếp không đông lạnh trong 4 giờ',
      compLeftP1T: 'Bảo tồn tỷ lệ sống tế bào trung bình 96%+',
      compLeftP1D: 'Truyền ở trạng thái tươi không đông lạnh, 0% nguy cơ vỡ màng tế bào hay hư hại ty thể',
      compLeftP2T: '100% Không dùng chất chống đông hóa học (DMSO)',
      compLeftP2D: 'Không phơi nhiễm hóa chất độc hại, loại bỏ hoàn toàn sốt rét, viêm tĩnh mạch hay tác dụng phụ',
      compLeftP3T: 'Màng lọc 3D tối đa hóa độ tinh khiết SVF',
      compLeftP3D: 'Lọc sạch hoàn toàn tạp chất tế bào máu, mật độ tế bào gốc hoạt tính cao tăng gấp 3,2 lần',
      compRightTitle: 'Tế bào gốc đông lạnh thông thường trên thị trường',
      compRightSub: 'Lưu trữ bình nitơ lỏng rồi rã đông trước khi truyền',
      compRightP1T: 'Tỷ lệ sống sụt giảm nghiêm trọng còn 40~60% sau rã đông',
      compRightP1D: 'Sốc nhiệt đóng băng - rã đông làm vỡ màng tế bào và tiềm ẩn nguy cơ biến đổi biểu sinh',
      compRightP2T: 'Khả năng tồn dư chất bảo quản hóa học (DMSO)',
      compRightP2D: 'Dù qua rửa tế bào vẫn có thể tồn dư vi lượng, gây co thắt mạch máu và mệt mỏi sau truyền',
      compRightP3T: 'Khả năng hoạt hóa và biệt hóa suy giảm rõ rệt',
      compRightP3D: 'Hơn 70% tế bào bị đại thực bào tiêu hủy trước khi kịp tiếp cận cơ quan tổn thương đích',
      timelineTitle: 'Quy trình Khép kín 4 Giờ Không đông lạnh (4-Hour Live Protocol)',
      time1T: 'Chiết tách Xâm lấn Tối thiểu',
      time1D: 'Bác sĩ trưởng Tenjin Clinic thu thập mô mỡ tự thân chất lượng cao an toàn trong 15 phút',
      time2T: 'Tách chiết Siêu chính xác 3D',
      time2D: 'Phân tách SVF và tế bào sống nguyên vẹn trong phòng sạch vô trùng AS Medical CPC',
      time3T: 'Kiểm chuẩn Hoạt tính 96%+',
      time3D: 'Xác thực ngay tức thì tỷ lệ tế bào sống thực tế 96%+ bằng máy đo dòng tế bào (FACS)',
      time4T: 'Truyền đích Chính xác',
      time4D: 'Truyền trực tiếp 100% tế bào sống vào tĩnh mạch và vùng đích, nghỉ ngơi phục hồi ngay trong ngày'
    },
    programs: {
      pill: 'MHLW Authorized Programs',
      title: '3 Liệu pháp Tái tạo Chính xác Được Bộ Y tế Nhật Bản Cấp phép',
      desc: 'Nhấp vào từng thẻ liệu trình để xem mã phê duyệt chính thức, dữ liệu chỉ số sinh học lâm sàng và phác đồ chi tiết.',
      cardDetailBtn: 'Xem Dữ liệu Chỉ số Sinh học Chi tiết',
      card1Code: 'Phê duyệt PB7230009',
      card1Type: 'Y học Tái tạo Loại 2',
      card1Title: 'Tái tạo Chuyển hóa Tiểu đường & Chức năng Gan',
      card1Desc: 'Cải thiện kháng insulin, bình thường hóa men gan & thoái hóa mỡ gan (NAFLD/NASH), phục hồi chức năng tế bào beta tuyến tụy.',
      card1Snip1Lbl: 'HbA1c (Đường huyết đo lường)',
      card1Snip2Lbl: 'Chỉ số men gan AST / ALT',
      card2Code: 'Phê duyệt PB7200020',
      card2Type: 'Y học Tái tạo Loại 3',
      card2Title: 'Tế bào gốc Trung bì & Trẻ hóa Da Chuyên sâu',
      card2Desc: 'Tái tạo nguyên bào sợi tự thân, phục hồi mạng lưới collagen 3 lớp, đảo ngược nếp nhăn sâu và củng cố hàng rào biểu bì.',
      card2Snip1Lbl: 'Chỉ số hài lòng độ đàn hồi VAS',
      card2Snip2Lbl: 'Tăng mật độ trung bì da',
      card3Code: 'Phê duyệt PB7230008',
      card3Type: 'Y học Tái tạo Loại 3',
      card3Title: 'Liệu pháp Miễn dịch Tế bào NK Siêu hoạt hóa',
      card3Desc: 'Nhân bội vô trùng 2–5 tỷ tế bào NK tự thân trong 2 tuần, tăng cường năng lực nhận diện và tiêu diệt tế bào đột biến lên gấp 8 lần.',
      card3Snip1Lbl: 'Hoạt tính Tế bào NK',
      card3Snip2Lbl: 'Khả năng tiết IFN-γ'
    },
    globalLoop: {
      pill: 'Global VIP Concierge Loop',
      title: 'Quy trình VIP Trọn gói Seoul - Fukuoka Tenjin',
      desc: 'Đồng hành tuyệt đối từ khâu tiền sàng lọc 1:1 cùng TS.BS Kim Eung-seok tại Seoul, thực hiện liệu trình tại Tenjin Clinic, đến theo dõi chỉ số sinh học dài hạn khi về nước.',
      s1Tag: 'BƯỚC 01 (SEOUL)',
      s1Title: 'Tiền sàng lọc 1:1 cùng TS.BS Kim Eung-seok',
      s1Desc: 'Phân tích chỉ số sinh học chuyên sâu và tầm soát nội khoa để xác định chính xác tính tương thích lâm sàng.',
      s1Meta: 'Phòng Tư vấn VIP Seoul (1~2 giờ)',
      s2Tag: 'BƯỚC 02 (VIP TRANSIT)',
      s2Title: 'Fast-Track & Nghi thức Đón tiếp VIP',
      s2Desc: 'Xe Limousine đón riêng tại sân bay Fukuoka và thông dịch viên y tế tiếng Việt/Hàn hộ tống 1:1 suốt hành trình.',
      s2Meta: 'Di chuyển thẳng đến Tenjin Clinic',
      s3Tag: 'BƯỚC 03 (TENJIN CLINIC)',
      s3Title: 'Điều trị Tế bào sống 96%+ trong ngày',
      s3Desc: 'Chiết tách 3D tại AS Medical CPC và truyền 96%+ tế bào sống không đông lạnh trong vòng 4 giờ.',
      s3Meta: 'Hoàn tất trong 4 giờ & hồi phục trong ngày',
      s4Tag: 'BƯỚC 04 (SEOUL FOLLOW-UP)',
      s4Title: 'Báo cáo Theo dõi Chỉ số Sinh học Định kỳ',
      s4Desc: 'Phát hành báo cáo định kỳ đánh giá sự phục hồi tế bào và chỉ số máu sau 1, 3 và 6 tháng khi trở về nước.',
      s4Meta: 'Chăm sóc hậu mãi độc quyền bởi TS.BS Kim Eung-seok'
    },
    clinicalCases: {
      pill: 'Evidence-Based Clinical Records',
      title: 'Hồ sơ Lâm sàng Thực tế & Dữ liệu Cải thiện Chỉ số Sinh học',
      desc: 'Kết quả điều trị vượt trội của RaphaCell The Private được minh chứng bằng số liệu xét nghiệm máu và mô học khách quan.',
      tab1: 'Ca 1: Tiểu đường Nặng & Men gan',
      tab2: 'Ca 2: Trẻ hóa Lão hóa Trung bì Mặt',
      tab3: 'Ca 3: Tái thiết Miễn dịch NK Siêu hoạt tính',
      c1Tag: 'HỒ SƠ BỆNH ÁN #M-2025-081',
      c1Title: 'Bệnh nhân Nam 58 tuổi | Tiểu đường Type 2 kháng trị 10 năm & Viêm gan thoái hóa mỡ',
      c1Sub: 'Truyền đích 120 triệu tế bào sống tự thân nhằm đảo ngược đề kháng insulin và tái tạo chức năng gan',
      c1Badge: 'Giảm 70% liều tiêm Insulin và thuốc uống sau 12 tuần',
      c1M1L: 'HbA1c (Chỉ số Đường huyết tích lũy)',
      c1M1N: 'Tiệm cận mức bình thường (<5,7%)',
      c1M2L: 'AST / ALT (Men hoại tử tế bào gan)',
      c1M2N: 'Phục hồi hoàn toàn về mức bình thường (Hết viêm gan mỡ)',
      c1M3L: 'HOMA-IR (Chỉ số Kháng Insulin)',
      c1M3N: 'Độ nhạy insulin tuyến tụy cải thiện 62%',
      c2Tag: 'HỒ SƠ BỆNH ÁN #D-2025-114',
      c2Title: 'Bệnh nhân Nữ 47 tuổi | Mất độ đàn hồi da mặt nghiêm trọng & Teo lớp trung bì sâu',
      c2Sub: 'Vi tiêm 3D đa tầng vi điểm nguyên bào sợi tự thân và tế bào gốc sống vào toàn bộ khuôn mặt',
      c2Badge: 'Siêu âm ghi nhận độ dày trung bì tăng +42%',
      c2M1L: 'Mật độ Trung bì qua Siêu âm',
      c2M1N: 'Phục hồi hoàn hảo cấu trúc mạng lưới collagen và elastin',
      c2M2L: 'Thang điểm Đàn hồi VAS',
      c2M2N: 'Mức độ hài lòng chủ quan cao nhất (9,4/10 điểm)',
      c2M3L: 'Mất nước qua Biểu bì (TEWL)',
      c2M3N: 'Hàng rào giữ ẩm của da tăng cường 59%',
      c3Tag: 'HỒ SƠ BỆNH ÁN #NK-2025-209',
      c3Title: 'Bệnh nhân Nam 62 tuổi | Suy giảm miễn dịch mạn tính, Nhiễm trùng tái diễn & Hội chứng Mệt mỏi kéo dài',
      c3Sub: 'Nuôi cấy 3,8 tỷ tế bào NK siêu hoạt hóa trong 2 tuần và truyền tĩnh mạch lưu thông bạch huyết toàn thân',
      c3Badge: 'Hoạt tính NK vượt mức bình thường gấp 3,5 lần',
      c3M1L: 'Hoạt tính Tế bào NK (NK Activity)',
      c3M1N: 'Khả năng tiêu diệt miễn dịch tăng vọt gấp 10,4 lần',
      c3M2L: 'Lượng tiết IFN-γ (Interferon Gamma)',
      c3M2N: 'Kích hoạt ngay lập tức hệ thống phòng thủ miễn dịch toàn thân',
      c3M3L: 'Thang đo Mức độ Mệt mỏi (FAS)',
      c3M3N: 'Sức sống thể chất & chất lượng giấc ngủ cải thiện 80%'
    },
    reservation: {
      pill: 'Private VIP Reservation',
      title: 'Đăng ký Đặt lịch Tư vấn VIP Riêng tư 1:1',
      desc: 'Mọi thông tin được mã hóa 100% theo tiêu chuẩn bảo mật y tế nghiêm ngặt và chỉ chuyển giao trực tiếp cho đội ngũ y khoa của TS.BS Kim Eung-seok.',
      nameLabel: 'Họ và Tên (Full Name)',
      namePlaceholder: 'Nguyễn Văn A (hoặc tên trên hộ chiếu)',
      phoneLabel: 'Số Điện thoại Liên hệ (Mobile Phone)',
      programLabel: 'Chương trình Điều trị Quan tâm',
      programPlaceholder: 'Vui lòng chọn chương trình bạn mong muốn được tư vấn',
      programOptDefault: 'Vui lòng chọn chương trình bạn mong muốn được tư vấn',
      programOpt1: 'Tái tạo Chuyển hóa Tiểu đường & Gan (Phê duyệt PB7230009)',
      programOpt2: 'Tế bào gốc Trung bì & Trẻ hóa Da (Phê duyệt PB7200020)',
      programOpt3: 'Liệu pháp Miễn dịch Tế bào NK Siêu hoạt hóa (Phê duyệt PB7230008)',
      programOpt4: 'Gói VVIP Kết hợp Toàn thân Tế bào gốc & Tế bào NK',
      dateLabel: 'Ngày Dự kiến Tư vấn Tiền sàng lọc',
      clinicNotice: '(* Phòng khám RaphaCell đóng cửa vào thứ Tư hàng tuần)',
      timeLabel: 'Nội dung Tư vấn',
      timeOpt1: 'Tư vấn trực tiếp tại phòng khám (Sáng 10:00~12:00)',
      timeOpt2: 'Tư vấn trực tiếp tại phòng khám (Chiều 14:00~17:00)',
      timeOpt3: 'Tư vấn trực tuyến từ xa',
      timeOpt4: 'Tư vấn qua điện thoại cho các câu hỏi phi y tế',
      notesLabel: 'Tình trạng Sức khỏe & Bệnh sử Hiện tại (Không bắt buộc)',
      notesPlaceholder: 'Xin vui lòng chia sẻ các bệnh lý đã được chẩn đoán (tiểu đường, men gan, mệt mỏi miễn dịch...), thuốc đang dùng hoặc mục tiêu trị liệu để đội ngũ chuyên môn chuẩn bị tài liệu phân tích trước.',
      nameError: 'Vui lòng nhập họ tên từ 2 ký tự trở lên.',
      phoneError: 'Vui lòng nhập số điện thoại hợp lệ.',
      privacyLabel: '[Bắt buộc] Tôi đồng ý với việc thu thập và sử dụng thông tin cá nhân để phục vụ tư vấn y tế VIP. (Nội dung thu thập: Họ tên, số điện thoại, ngày giờ tư vấn. Mục đích: Phục vụ tư vấn y khoa cá nhân hóa & sắp xếp lịch hẹn)',
      submitBtn: 'Hoàn tất Đăng ký Tư vấn VIP 1:1'
    },
    modal: {
      authLabel: 'MHLW Official Authorized',
      biomarkerHeader: 'Chỉ số Sinh học Lâm sàng Chính (Biomarkers)',
      biomarkerValueHeader: 'Mức độ Cải thiện Lâm sàng',
      protocolHeader: 'Phác đồ Điều trị Chi tiết & Điểm Nổi bật',
      reserveBtn: 'Đặt lịch Tư vấn cho Chương trình này',
      closeBtn: 'Đóng',
      confirmTitle: 'Đã Tiếp nhận Đặt lịch Tư vấn VIP',
      confirmSubtitle: 'Giám đốc Điều phối Y tế VIP phụ trách của TS.BS Kim Eung-seok sẽ liên hệ riêng qua điện thoại cho quý khách trong vòng 2 giờ.',
      confirmBadge: 'VIP RESERVATION CONFIRMED',
      codeLabel: 'Mã Đặt hẹn VIP Bảo mật',
      copyBtn: 'Sao chép Mã',
      copiedBtn: 'Đã sao chép!',
      nameRow: 'Họ tên Người đăng ký',
      phoneRow: 'Số điện thoại',
      programRow: 'Chương trình Đã chọn',
      doneBtn: 'Xác nhận Hoàn tất'
    },
    footer: {
      brandTitle: 'Trung tâm Y học Tái tạo VIP RPC (Regenerative Precision Clinic)',
      brandSub: 'Hợp tác cùng Tenjin Holistic Beauty Clinic (Được Bộ Y tế Nhật Bản MHLW cấp phép Loại 2) & AS Medical Support CPC',
      privacy: 'Chính sách Bảo mật',
      medicalLaw: 'Tuân thủ Quy định Y tế',
      mhlwCheck: 'Tra cứu Mã Cấp phép MHLW Nhật Bản',
      rights: '© 2026 RaphaCell The Private. All rights reserved.',
      disclaimer: 'Toàn bộ dữ liệu lâm sàng và mã phê duyệt trên trang web này dựa trên kết quả thẩm định y học tái tạo chính thức của Bộ Y tế Nhật Bản (MHLW).'
    }
  },

  id: {
    langLabel: 'Bahasa Indonesia',
    nav: {
      authority: "Tim Medis",
      technology: "Teknologi Sel",
      programs: "Program Terapi",
      globalLoop: "Alur Global",
      clinicalCases: "Kasus Klinis",
      vipReservation: "Konsultasi VIP",
      mhlwBadge: "Izin Kelas 2 MHLW Jepang",
      ctaBtn: "Konsultasi 1:1 VIP",
    },
    hero: {
      badge: 'Kemitraan Resmi Tenjin Holistic Beauty Clinic - Izin Resmi Kelas 2 Kementerian Kesehatan Jepang (MHLW)',
      title1: 'Hanya 4 Jam, Keajaiban 96%+ Sel Hidup —',
      title2: 'Kedokteran Regeneratif VVIP yang Dijamin<br />oleh Pakar Terkemuka Korea & Jepang',
      desc: 'Bebas dari kerusakan akibat pembekuan sel, <strong class="text-brand-goldLight font-semibold">metode ekstraksi dari AS Medical Support CPC</strong> menghantarkan <strong class="text-brand-goldLight font-semibold">96%+ sel hidup segar</strong> tepat sasaran pada hari yang sama.<br class="hidden sm:inline" />Sistem Dual-Gate skrining presisi 1:1 oleh Dr. Kim Eung-seok, Presiden Korean Society for Stem Cell Therapy.',
      primaryCta: 'Daftar Konsultasi Privat VIP 1:1',
      secondaryCta: 'Lihat 3 Program Terapi Utama',
      stat1Val: '96%+',
      stat1Lbl: 'Tingkat Kelangsungan Sel (3D Non-Beku)',
      stat2Val: 'Kelas 2',
      stat2Lbl: 'Izin Resmi MHLW Jepang',
      stat3Val: 'Dual-Gate',
      stat3Lbl: 'Skrining Presisi Ganda Korea-Jepang',
      stat4Val: 'AS Medical',
      stat4Lbl: 'Mitra Pengolahan Sel CPC Global'
    },
    authority: {
      pill: 'Academic & Clinical Authority',
      title: 'Tim Medis Pakar Kedokteran Regeneratif Tertinggi Korea & Jepang',
      desc: 'Konvergensi sempurna antara pra-skrining presisi 1:1 oleh Dr. Kim Eung-seok dan Tenjin Holistic Beauty Clinic berizin Kementerian Kesehatan Jepang.',
      doc1Role: 'Kepala Pra-Skrining Medis Korea',
      doc1Name: 'Dr. Kim Eung-seok (Dr. Kim Eung-seok)',
      doc1Title: 'Spesialis Penyakit Dalam · Presiden Korean Society for Stem Cell Therapy',
      doc1Quote: '"Pencetus Sistem Dual-Gate Pra-Skrining 1:1"',
      doc1P1: 'Presiden Korean Society for Stem Cell Therapy (Menjabat)',
      doc1P2: 'Pra-skrining presisi 1:1 untuk biomarker metabolik, kardiovaskular, dan autoimun sebagai dokter spesialis penyakit dalam',
      doc1P3: 'Perancangan dosis sel dan jalur infus terarah yang dipersonalisasi untuk setiap pasien',
      doc1P4: 'Penyusunan laporan tindak lanjut biomarker berkala setelah 1, 3, dan 6 bulan terapi',
      // Row 1 - Card 2: Dr. Shinjiro Matsuo
      doc2Role: 'Direktur Medis Utama Jepang',
      doc2Name: 'Dr. Shinjiro Matsuo (Spesialis Dermatologi)',
      doc2Title: 'Presiden, Himawari Medical Corporation (Didirikan 2000, 7 Fasilitas Medis)',
      doc2Quote: 'Dokter Penanggung Jawab Regeneratif Klinik Fukuoka & Tokyo',
      doc2P1: 'Lulusan Fakultas Kedokteran Kanazawa / Departemen Dermatologi Univ. Kyushu & Rumah Sakit Pusat Fukuoka',
      doc2P2: 'Anggota Japan Society for Regenerative Medicine & Anti-Aging Medicine',
      doc2P3: 'Memimpin konsultasi dan rencana perawatan langsung di Tenjin HBC & R CLINIC Shoto',
      doc2P4: 'Memimpin pedoman klinis kultur sel punca, dermatologi, dan terapi regeneratif antipenuaan',
      doc2MetaLbl: 'Spesialisasi',
      doc2MetaVal: 'Dermatologi / Kedokteran Regeneratif & Antipenuaan',
      // Row 2 - Card 3: RaphaCell Clinic
      clinic1Role: 'Terapi Sel Teraktivasi Autologus',
      clinic1Name: 'Klinik RaphaCell',
      clinic1Title: 'Terapi Regeneratif Sel Teraktivasi Autologus',
      clinic1Quote: 'Prosedur sel teraktivasi autologus & maksimalisasi regenerasi',
      clinic1P1: 'Prosedur sel teraktivasi autologus berbasis teknologi paten',
      clinic1P2: 'Infus langsung setelah pengambilan darah autologus dan aktivasi sel',
      clinic1P3: 'Mendorong lingkungan mikro regeneratif untuk meningkatkan retensi sel punca',
      clinic1P4: 'Memperkuat keseimbangan imun & memaksimalkan respons terapi',
      clinic1MetaLbl: 'Peran Utama',
      clinic1MetaVal: 'Terapi Regeneratif Sel Teraktivasi Autologus',
      // Row 2 - Card 4: Tenjin HBC
      clinic2Role: 'Klinik Berizin MHLW Kelas 2',
      clinic2Name: 'Tenjin Holistic Beauty Clinic (Tenjin HBC)',
      clinic2Title: 'Fukuoka Tenjin · Izin Resmi Kelas 2 Kementerian Kesehatan Jepang (PB7230009)',
      clinic2Quote: 'Klinik infus presisi satu atap dalam lingkungan steril',
      clinic2P1: 'Lembaga medis resmi berizin Kelas 2 di bawah UU Kedokteran Regeneratif Jepang',
      clinic2P2: 'Dilengkapi ruang bedah steril standar tertinggi & suite pemulihan privat VVIP',
      clinic2P3: 'Infus hari yang sama sel punca kultur dengan viabilitas tinggi di atas 96%',
      clinic2P4: 'Sistem perawatan presisi 1:1 oleh tim dokter spesialis',
      clinic2MetaLbl: 'Lokasi',
      clinic2MetaVal: 'Fukuoka Tenjin (Jepang)',
      qualityLbl: 'Standar Mutu',
      qualityVal: 'Izin MHLW Kelas 2 & Standar Internasional GMP',
      dualGateTitle: 'Apa itu Sistem Dual-Gate Pra-Skrining 1:1 Dr. Kim Eung-seok?',
      dualGateDesc: 'Menolak terapi sembarangan: [Gate 1] Penentuan kelayakan klinis secara ketat melalui skrining darah dan imun presisi di Seoul, kemudian [Gate 2] tindakan terapi aman dengan 96%+ sel hidup di Tenjin Clinic Jepang sesuai protokol khusus yang dipersonalisasi.',
      gate1Badge: 'Gate 1: Skrining Penyakit Dalam Presisi di Seoul',
      gate2Badge: 'Gate 2: Terapi Sel Hidup 96%+ di Tenjin Jepang'
    },
    technology: {
      pill: 'AS Medical Support CPC Bio-Technology',
      title: 'Mengapa <span class="text-gold-gradient">96%+ Sel Hidup Segar</span> dan Bukan Sel Beku?',
      desc: 'Metode ekstraksi mutakhir dari AS Medical Support CPC sepenuhnya mengatasi kerusakan sel dan efek racun dari bahan kimia pembeku (DMSO).',
      feat1Title: 'Teknologi Ekstraksi Tiga Dimensi 3D',
      feat1Desc: 'Mencegah kerusakan sel akibat tegangan geser mekanis sentrifugasi; matriks filter 3D berpori memisahkan sel punca belum terdiferensiasi berkemurnian tinggi secara utuh.',
      feat2Title: 'Kelangsungan Hidup 96%+ (Uji FACS)',
      feat2Desc: 'Tanpa pembekuan pada suhu -196°C, langsung diberikan ke pasien dalam waktu 4 jam untuk menjaga aktivitas respirasi mitokondria dan panjang telomer.',
      feat3Title: 'Faktor Pertumbuhan Parakrin 3,8 Kali Lipat',
      feat3Desc: 'Sel hidup segar yang mencapai pembuluh darah dan jaringan target segera mengeluarkan faktor regenerasi berkonsentrasi tinggi (VEGF, HGF, IGF-1) untuk penyembuhan mandiri yang cepat.',
      compLeftBadge: 'Standar Premium RPC',
      compLeftTitle: 'AS Medical 96%+ Sel Hidup Segar',
      compLeftSub: 'Ekstraksi 3D & Infus Langsung Tanpa Pembekuan dalam 4 Jam',
      compLeftP1T: 'Mempertahankan kelangsungan hidup sel rata-rata 96%+',
      compLeftP1D: 'Diproses dalam keadaan segar tanpa pembekuan, 0% risiko pecahnya membran sel atau kerusakan mitokondria',
      compLeftP2T: '100% Bebas zat pembeku kimiawi (DMSO)',
      compLeftP2D: 'Tanpa paparan bahan pengawet beracun, mencegah peradangan, menggigil, atau efek samping saat infus',
      compLeftP3T: 'Filter 3D memaksimalkan kemurnian SVF',
      compLeftP3D: 'Menyaring kotoran sel darah secara sempurna, kepadatan sel punca aktif meningkat 3,2 kali lipat',
      compRightTitle: 'Sel Punca Beku Konvensional di Pasaran',
      compRightSub: 'Metode penyimpanan tangki nitrogen cair dan pencairan (thawing)',
      compRightP1T: 'Kelangsungan hidup anjlok menjadi 40~60% saat dicairkan',
      compRightP1D: 'Guncangan siklus beku-cair merusak membran sel dan berisiko memicu mutasi epigenetik mikro',
      compRightP2T: 'Potensi residu zat kimiawi pembeku (DMSO)',
      compRightP2D: 'Meski dicuci berulang kali, sisa residu mikro dapat menyebabkan vasokonstriksi dan kelelahan berat',
      compRightP3T: 'Penurunan drastis pada aktivitas dan diferensiasi sel',
      compRightP3D: 'Lebih dari 70% sel dihancurkan oleh makrofag sebelum sempat mencapai organ target yang rusak',
      timelineTitle: 'Proses Mandiri 4 Jam Tanpa Pembekuan (4-Hour Live Protocol)',
      time1T: 'Ekstraksi Minimal Invasif',
      time1D: 'Dokter bedah Tenjin Clinic mengambil jaringan lemak autologus berkualitas tinggi secara aman dalam 15 menit',
      time2T: 'Pemisahan Presisi Tinggi 3D',
      time2D: 'Memisahkan SVF dan sel hidup tanpa kerusakan di ruang bersih steril AS Medical CPC',
      time3T: 'Verifikasi Aktivitas 96%+',
      time3D: 'Konfirmasi langsung viabilitas sel 96%+ secara seketika menggunakan Flow Cytometer (FACS)',
      time4T: 'Infus Terarah Presisi',
      time4D: 'Pemberian 100% sel hidup segar ke pembuluh darah dan area target, lalu pemulihan nyaman di hari yang sama'
    },
    programs: {
      pill: 'MHLW Authorized Programs',
      title: '3 Terapi Regeneratif Presisi Berizin Kementerian Kesehatan Jepang',
      desc: 'Klik setiap kartu program untuk melihat nomor izin resmi, data biomarker klinis, dan rincian protokol lengkap.',
      cardDetailBtn: 'Lihat Data Detail Biomarker',
      card1Code: 'Izin PB7230009',
      card1Type: 'Kedokteran Regeneratif Kelas 2',
      card1Title: 'Regenerasi Metabolik Diabetes & Fungsi Hati',
      card1Desc: 'Mengatasi resistensi insulin, menormalkan perlemakan hati (NAFLD/NASH) dan enzim hati, meregenerasi sel beta pankreas.',
      card1Snip1Lbl: 'HbA1c (Hemoglobin Terglikasi)',
      card1Snip2Lbl: 'Enzim Hati AST / ALT',
      card2Code: 'Izin PB7200020',
      card2Type: 'Kedokteran Regeneratif Kelas 3',
      card2Title: 'Sel Punca Dermal & Anti-Penuaan Kulit',
      card2Desc: 'Rekonstruksi fibroblas autologus, pemulihan matriks kolagen 3 lapis, perbaikan mendasar kerutan dalam dan lapisan sawar kulit.',
      card2Snip1Lbl: 'Skor Kepuasan Elastisitas VAS',
      card2Snip2Lbl: 'Peningkatan Kepadatan Dermis',
      card3Code: 'Izin PB7230008',
      card3Type: 'Kedokteran Regeneratif Kelas 3',
      card3Title: 'Terapi Imun Sel NK Autologus Super-Aktif',
      card3Desc: 'Proliferasi steril 2–5 miliar sel NK autologus berkemurnian tinggi dalam 2 minggu, daya bunuh sel abnormal meningkat 8 kali lipat.',
      card3Snip1Lbl: 'Aktivitas Sel NK',
      card3Snip2Lbl: 'Sekresi IFN-γ'
    },
    globalLoop: {
      pill: 'Global VIP Concierge Loop',
      title: 'Alur Layanan Premium Terpadu Seoul - Fukuoka Tenjin',
      desc: 'Pendampingan menyeluruh mulai dari pra-skrining presisi 1:1 bersama Dr. Kim Eung-seok di Seoul, tindakan di Tenjin Clinic Jepang, hingga pemantauan berkala setelah kembali ke tanah air.',
      s1Tag: 'LANGKAH 01 (SEOUL)',
      s1Title: 'Pra-Skrining 1:1 bersama Dr. Kim Eung-seok',
      s1Desc: 'Analisis biomarker darah dan skrining penyakit dalam untuk menentukan kelayakan terapi yang paling tepat.',
      s1Meta: 'Ruang Konsultasi VIP Seoul (1~2 jam)',
      s2Tag: 'LANGKAH 02 (VIP TRANSIT)',
      s2Title: 'Fast-Track & Pendampingan Protokoler VIP',
      s2Desc: 'Penjemputan limusin VIP langsung dari Bandara Fukuoka dan pendampingan 1:1 oleh staf medis bilingual.',
      s2Meta: 'Langsung menuju Tenjin Clinic',
      s3Tag: 'LANGKAH 03 (TENJIN CLINIC)',
      s3Title: 'Tindakan 96%+ Sel Hidup di Hari yang Sama',
      s3Desc: 'Ekstraksi 3D di AS Medical CPC dan infus 96%+ sel hidup tanpa pembekuan dalam waktu 4 jam.',
      s3Meta: 'Selesai dalam 4 jam & pemulihan di hari yang sama',
      s4Tag: 'LANGKAH 04 (SEOUL FOLLOW-UP)',
      s4Title: 'Laporan Berkala Pelacakan Biomarker',
      s4Desc: 'Penerbitan laporan berkala mengenai perbaikan seluler dan darah setelah 1, 3, dan 6 bulan pasca terapi.',
      s4Meta: 'Perawatan lanjutan khusus oleh Dr. Kim Eung-seok'
    },
    clinicalCases: {
      pill: 'Evidence-Based Clinical Records',
      title: 'Rekam Kasus Klinis Pasien Nyata & Data Perbaikan Biomarker',
      desc: 'Hasil terapi luar biasa RaphaCell The Private dibuktikan dengan angka biomarker darah dan jaringan yang objektif.',
      tab1: 'Kasus 1: Diabetes Berat & Fungsi Hati',
      tab2: 'Kasus 2: Peremajaan Dermis Wajah',
      tab3: 'Kasus 3: Rekonstruksi Imun Sel NK Super-Aktif',
      c1Tag: 'REKAM KASUS #M-2025-081',
      c1Title: 'Pria 58 Tahun | Diabetes Tipe 2 Refrakter 10 Tahun & Steatohepatitis (NASH)',
      c1Sub: 'Infus terarah 120 juta sel hidup autologus untuk pemulihan sensitivitas insulin dan regenerasi fungsi hati',
      c1Badge: 'Pengurangan 70% Injeksi Insulin & Obat Oral dalam 12 Minggu',
      c1M1L: 'HbA1c (Hemoglobin Terglikasi)',
      c1M1N: 'Mendekati rentang normal (<5,7%)',
      c1M2L: 'AST / ALT (Indikator Kerusakan Hati)',
      c1M2N: 'Pemulihan normal penuh (Steatohepatitis teratasi)',
      c1M3L: 'HOMA-IR (Resistensi Insulin)',
      c1M3N: 'Sensitivitas insulin pankreas membaik 62%',
      c2Tag: 'REKAM KASUS #D-2025-114',
      c2Title: 'Wanita 47 Tahun | Penurunan Elastisitas Wajah Drastis & Atrofi Dermis Dalam',
      c2Sub: 'Mikro-infusi 3D multi-lapis fibroblas autologus dan sel punca hidup ke seluruh lapisan wajah',
      c2Badge: 'USG Mengonfirmasi Ketebalan Dermis Meningkat +42%',
      c2M1L: 'Kepadatan Dermis Ultrasonografi',
      c2M1N: 'Pemulihan sempurna matriks kolagen dan elastin',
      c2M2L: 'Skor Indeks Elastisitas VAS',
      c2M2N: 'Tingkat kepuasan subjektif tertinggi pasien (9,4/10)',
      c2M3L: 'Transepidermal Water Loss (TEWL)',
      c2M3N: 'Kekuatan sawar hidrasi kulit meningkat 59%',
      c3Tag: 'REKAM KASUS #NK-2025-209',
      c3Title: 'Pria 62 Tahun | Imunodefisiensi Kronis, Infeksi Berulang & Sindrom Kelelahan Kronis',
      c3Sub: 'Kultur super-aktif 3,8 miliar sel NK autologus selama 2 minggu dan infus sirkulasi limfatik sistemik',
      c3Badge: 'Aktivitas NK Melampaui Nilai Normal 3,5 Kali Lipat',
      c3M1L: 'Aktivitas Sel NK (NK Activity)',
      c3M1N: 'Kemampuan sitotoksik imun meningkat 10,4 kali lipat',
      c3M2L: 'Sekresi IFN-γ (Interferon Gamma)',
      c3M2N: 'Aktivasi seketika sistem pertahanan imun sistemik',
      c3M3L: 'Skala Penilaian Kelelahan (FAS)',
      c3M3N: 'Vitalitas fisik & kualitas tidur meningkat 80%'
    },
    reservation: {
      pill: 'Private VIP Reservation',
      title: 'Reservasi Konsultasi Privat VIP 1:1 Rahasia',
      desc: 'Semua informasi dienkripsi 100% sesuai dengan regulasi medis dan privasi yang ketat, serta diteruskan hanya kepada tim medis pimpinan Dr. Kim Eung-seok.',
      nameLabel: 'Nama Lengkap (Full Name)',
      namePlaceholder: 'Budi Santoso (atau nama paspor resmi)',
      phoneLabel: 'Nomor Kontak (Mobile Phone)',
      programLabel: 'Program Terapi yang Diminati',
      programPlaceholder: 'Silakan pilih program terapi yang Anda minati',
      programOptDefault: 'Silakan pilih program terapi yang Anda minati',
      programOpt1: 'Program Regenerasi Metabolik Diabetes & Hati (Izin PB7230009)',
      programOpt2: 'Program Sel Punca Dermal & Anti-Aging Kulit (Izin PB7200020)',
      programOpt3: 'Terapi Imun Sel NK Autologus Super-Aktif (Izin PB7230008)',
      programOpt4: 'Paket Terpadu VVIP Sel Punca Tubuh & Sel NK',
      dateLabel: 'Pilihan Tanggal Pra-Konsultasi',
      clinicNotice: '(* Klinik RaphaCell tutup setiap hari Rabu)',
      timeLabel: 'Jenis Konsultasi',
      timeOpt1: 'Konsultasi Tatap Muka (Pagi 10:00~12:00)',
      timeOpt2: 'Konsultasi Tatap Muka (Siang 14:00~17:00)',
      timeOpt3: 'Konsultasi Online Jarak Jauh',
      timeOpt4: 'Konsultasi Telepon untuk Pertanyaan Non-Medis',
      notesLabel: 'Kondisi Kesehatan Saat Ini & Riwayat Medis (Opsional)',
      notesPlaceholder: 'Silakan bagikan diagnosis penyakit saat ini (diabetes, gangguan hati, kelelahan imun, dll.), obat yang dikonsumsi, atau tujuan terapi untuk bahan pra-analisis tim dokter.',
      nameError: 'Harap masukkan nama minimal 2 karakter.',
      phoneError: 'Harap masukkan nomor telepon yang valid.',
      privacyLabel: '[Wajib] Saya menyetujui pengumpulan dan penggunaan data pribadi untuk keperluan konsultasi VIP. (Data yang dikumpulkan: Nama, nomor telepon, pilihan tanggal. Tujuan: Konsultasi medis personal & penjadwalan)',
      submitBtn: 'Selesaikan Permohonan Konsultasi VIP 1:1'
    },
    modal: {
      authLabel: 'MHLW Official Authorized',
      biomarkerHeader: 'Biomarker Klinis Utama (Biomarkers)',
      biomarkerValueHeader: 'Tingkat Perbaikan Klinis',
      protocolHeader: 'Protokol Terapi Terperinci & Keunggulan',
      reserveBtn: 'Reservasi Konsultasi untuk Program Ini',
      closeBtn: 'Tutup',
      confirmTitle: 'Reservasi Konsultasi VIP Telah Diterima',
      confirmSubtitle: 'Manajer protokoler medis VIP pimpinan Dr. Kim Eung-seok akan menghubungi Anda secara langsung melalui telepon dalam waktu 2 jam.',
      confirmBadge: 'VIP RESERVATION CONFIRMED',
      codeLabel: 'Kode Unik Reservasi VIP',
      copyBtn: 'Salin Kode',
      copiedBtn: 'Tersalin!',
      nameRow: 'Nama Pemohon',
      phoneRow: 'Nomor Kontak',
      programRow: 'Program Terpilih',
      doneBtn: 'Selesai'
    },
    footer: {
      brandTitle: 'Pusat Kedokteran Presisi Regeneratif VIP RPC',
      brandSub: 'Kemitraan bersama Tenjin Holistic Beauty Clinic (Izin MHLW Jepang Kelas 2) & AS Medical Support CPC',
      privacy: 'Kebijakan Privasi',
      medicalLaw: 'Kepatuhan Regulasi Medis',
      mhlwCheck: 'Verifikasi Kode Izin MHLW Jepang',
      rights: '© 2026 RaphaCell The Private. All rights reserved.',
      disclaimer: 'Semua data biomarker klinis dan kode izin di situs ini didasarkan pada keputusan resmi kedokteran regeneratif Kementerian Kesehatan Jepang (MHLW).'
    }
  },

  zh: {
  "langLabel": "简体中文",
  "nav": {
      authority: "医疗团队",
      technology: "核心培养技术",
      programs: "再生医疗项目",
      globalLoop: "全球协诊流程",
      clinicalCases: "临床案例",
      vipReservation: "VIP咨询",
      mhlwBadge: "日本厚劳省第2类许可",
      ctaBtn: "1:1 私密咨询",
    },
  "hero": {
    "badge": "福冈天神综合美容诊所 — 日本厚生劳动省 (MHLW) 第2类正式许可",
    "title1": "仅需4小时，96%以上 高活性活细胞直达 —",
    "title2": "韩日顶尖权威联合保障<br />VVIP 自体脂肪培养干细胞再生医学",
    "desc": "彻底摒弃冷冻细胞损伤，<strong class=\"text-brand-goldLight font-semibold\">采用日本干细胞专科机构 AS Medical Support CPC 的 3D 非织造分离技术，96%以上 高活性鲜活细胞当日靶向回输</strong>。<br class=\"hidden sm:inline\" />大韩干细胞治疗学会会长金应锡院长亲诊，提供 1:1 双重筛选 (Dual-Gate) 跨国再生医疗保障。",
    "primaryCta": "预约 VIP 1:1 保密私享咨询",
    "secondaryCta": "3大核心许可再生项目",
    "stat1Val": "96%以上",
    "stat1Lbl": "活细胞存活率 (3D 无冷冻)",
    "stat2Val": "第2类",
    "stat2Lbl": "日本厚生省官方正式许可",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "1:1 事前精密筛选系统",
    "stat4Val": "自体脂肪干细胞",
    "stat4Lbl": "全球细胞加工 CPC 紧密协作"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "韩日再生医学顶尖权威专家阵容",
    "desc": "金应锡总括院长首尔 1:1 精密问诊与日本厚生省正式许可天神 HBC 诊所的无缝对接",
    "doc1Role": "韩国事前总括主任医师",
    "doc1Name": "金应锡 院长 (医学博士 · 内科专科医师)",
    "doc1Title": "现任 大韩干细胞治疗学会 会长",
    "doc1Quote": "独创 1:1 事前精密 Dual-Gate 全球医疗系统",
    "doc1P1": "现任大韩干细胞治疗学会会长",
    "doc1P2": "内科专科医师 / 代谢与免疫疾病活性细胞再生治疗权威",
    "doc1P3": "主导制定韩国再生医疗临床评估指南",
    "doc1P4": "为患者量身定制 1:1 Dual-Gate 诊疗方案",
    // Row 1 - Card 2: 松尾 眞二郎 理事长
    "doc2Role": "日本现地总括责任医师",
    "doc2Name": "松尾 眞二郎 理事长 (皮肤科专科医师)",
    "doc2Title": "医疗法人向日葵会 理事长 (2000年设立，运营7家医疗设施)",
    "doc2Quote": "福冈·东京 两院再生医疗总括责任医师",
    "doc2P1": "金泽医科大学毕业 / 九州大学皮肤科·国立福冈中央医院(现九州医疗中心)工作",
    "doc2P2": "日本再生医疗学会·日本抗加龄医学会·再生医疗抗加龄学会 所属",
    "doc2P3": "天神HBC·R CLINIC 松涛 两院亲自出诊并统括治疗方案",
    "doc2P4": "主导制定干细胞培养·皮肤及抗衰老再生治疗临床指南",
    "doc2MetaLbl": "专科分类",
    "doc2MetaVal": "皮肤科 / 再生医疗·抗加龄医学",
    // Row 2 - Card 3: RaphaCell Clinic
    "clinic1Role": "韩国协同自体细胞治疗",
    "clinic1Name": "RaphaCell 医院",
    "clinic1Title": "自体活性细胞再生治疗",
    "clinic1Quote": "自体活性细胞施术与再生治疗效果最大化",
    "clinic1P1": "基于专利技术的自体活性细胞施术",
    "clinic1P2": "抽取自体血液后复合细胞激活并即时回输",
    "clinic1P3": "诱导自体微环境再生以提高培养干细胞着床率",
    "clinic1P4": "强化人体免疫平衡并最大化再生治疗应答率",
    "clinic1MetaLbl": "核心作用",
    "clinic1MetaVal": "自体活性细胞再生治疗",
    // Row 2 - Card 4: Tenjin HBC
    "clinic2Role": "日本厚生省第2类许可",
    "clinic2Name": "天神综合美容诊所 (Tenjin HBC)",
    "clinic2Title": "福冈天神 · 日本厚生劳动省第2类许可 (计划编号 PB7230009)",
    "clinic2Quote": "无菌环境下 一站式靶向精准回输诊所",
    "clinic2P1": "日本厚生省正式许可第2类再生医疗实施机构",
    "clinic2P2": "配备最高规格无菌手术室及 VVIP 专属私密恢复室",
    "clinic2P3": "活细胞存活率96%以上培养干细胞当日无菌回输完成",
    "clinic2P4": "专科医师团队 1:1 定制化精准施术体系",
    "clinic2MetaLbl": "位置",
    "clinic2MetaVal": "日本福冈市天神 (Fukuoka Tenjin)",
    "dualGateTitle": "什么是金应锡会长的 1:1 事前精密 Dual-Gate 系统？",
    "dualGateDesc": "杜绝无序盲目施术，[Gate 1] 在首尔对内科及免疫生物标志物进行严谨精密筛查，仅针对符合适应症的客户由 [Gate 2] 日本天神诊所实施高活性 96%以上 活细胞安全精准回输。",
    "gate1Badge": "Gate 1: 首尔内科精密筛查与方案定制",
    "gate2Badge": "Gate 2: 日本天神 96%以上 鲜活细胞靶向施术"
  },
  "technology": {
    "pill": "AS Medical Support CPC Bio-Technology",
    "title": "为何坚持使用 <span class=\"text-gold-gradient\">96%以上 高活性鲜活细胞</span>，坚决拒绝冷冻细胞？",
    "desc": "AS Medical Support CPC 专利 3D 非织造布提取技术，从源头上杜绝了剧烈机械损伤及有毒冷冻保护剂 (DMSO) 的危害。",
    "feat1Title": "3D 非织造高分子滤网提取",
    "feat1Desc": "摒弃破坏细胞的传统高速离心法，通过 3D 多孔网状结构温柔捕获并分离未分化高纯度干细胞。",
    "feat2Title": "FACS 官方验证 96%以上 活细胞存活率",
    "feat2Desc": "无需经历 -196℃ 液氮冷冻休眠与复苏冲击，4小时内即刻回输，完美保留线粒体呼吸活力与端粒完整性。",
    "feat3Title": "旁分泌 (Paracrine) 生长因子高达 3.8 倍",
    "feat3Desc": "新鲜活细胞在体内展现出极强的归巢活性 (Homing Effect)，即刻释放 VEGF、HGF、IGF-1 等核心组织修复因子。",
    "compLeftBadge": "RPC 奢华顶级标准",
    "compLeftTitle": "AS Medical 96%以上 鲜活活性细胞",
    "compLeftSub": "3D 非织造分离专利 & 4小时无冷冻闭环流程",
    "compLeftP1T": "平均存活率 96%以上 极高活性",
    "compLeftP1D": "无冷冻保存，细胞膜完整无损，线粒体呼吸活性 100% 维持",
    "compLeftP2T": "100% 无 DMSO 化学冷冻保护剂残留",
    "compLeftP2D": "杜绝静脉炎、寒颤恶心等化学保鲜剂毒性副作用",
    "compLeftP3T": "3D 滤网纯化 SVF 纯度最大化",
    "compLeftP3D": "完全滤除红细胞及坏死组织碎屑，有效干细胞浓度提升 3.2 倍",
    "compRightTitle": "常规冷冻解冻干细胞",
    "compRightSub": "液氮超低温冷冻储存与解冻工艺",
    "compRightP1T": "解冻后存活率暴跌至 40–60%",
    "compRightP1D": "冷冻冰晶刺破细胞膜，DNA 染色体微断裂及基因突变风险骤增",
    "compRightP2T": "残留有毒化学防冻剂 (DMSO)",
    "compRightP2D": "体内残留化学刺激物，易诱发血管痉挛与免疫排斥疲劳感",
    "compRightP3T": "细胞功能与趋向性显著衰退",
    "compRightP3D": "70% 以上复苏受损细胞在抵达靶器官前即被巨噬细胞吞噬清除",
    "timelineTitle": "4小时无冷冻当日回输闭环流程",
    "time1T": "微创微量采集",
    "time1D": "日本天神诊所专科医生 15分钟安全微创采集自体微量脂肪",
    "time2T": "3D 非织造无压分离",
    "time2D": "在 AS Medical CPC Class 100 超净间内温和分离，零机械应力",
    "time3T": "FACS 即时活细胞率检测",
    "time3D": "现场流式细胞仪实时检测并出具 96%以上 存活率报告",
    "time4T": "靶向静脉精准回输",
    "time4D": "100% 鲜活原生活细胞通过静脉及靶向路径即刻回输体内"
  },
  "programs": {
    "pill": "MHLW Authorized Programs",
    "title": "日本厚生省正式官方认可 3大再生医疗方案",
    "desc": "点击各卡片可查看日本厚生劳动省官方审批编号、临床生物标志物改善数据及详细施术流程。",
    "cardDetailBtn": "查看临床生物标志物与方案详情",
    "card1Code": "厚生省许可 PB7230009",
    "card1Type": "第2类再生医疗 (Class 2)",
    "card1Title": "代谢疾病 · 糖尿病与肝功能再生方案",
    "card1Desc": "逆转胰岛素抵抗，改善非酒精性脂肪肝 (NAFLD) 与肝功能指标，促进胰岛 β 细胞活力与肝细胞再生。",
    "card1Snip1Lbl": "糖化血红蛋白 (HbA1c)",
    "card1Snip2Lbl": "AST / ALT 肝酶指标",
    "card2Code": "厚生省许可 PB7200020",
    "card2Type": "第3类再生医疗 (Class 3)",
    "card2Title": "真皮干细胞全面抗衰老再生",
    "card2Desc": "自体真皮成纤维细胞与活性干细胞复合回输，重塑 3D 胶原网状结构，深层赋活肌肤紧致弹性。",
    "card2Snip1Lbl": "VAS 弹性满意度",
    "card2Snip2Lbl": "真皮厚度与密度提升",
    "card3Code": "厚生省许可 PB7230008",
    "card3Type": "第3类再生医疗 (Class 3)",
    "card3Title": "超高活性自体 NK 细胞免疫疗法",
    "card3Desc": "在 GMP 无菌无毒环境下 2周内扩增 20~50亿个超活性 NK 细胞，针对突变异常细胞的杀伤力倍增 8.4倍。",
    "card3Snip1Lbl": "NK 细胞杀伤活性",
    "card3Snip2Lbl": "IFN-γ 干扰素释放"
  },
  "globalLoop": {
    "pill": "Global VIP Concierge Loop",
    "title": "首尔 — 福冈天神 一站式跨国尊享服务",
    "desc": "从首尔金应锡会长的 1:1 事前精密问诊，到日本天神诊所的高端施术与术后跟踪，全程提供尊崇医护陪同。",
    "s1Tag": "STEP 01 (首尔)",
    "s1Title": "金应锡会长 1:1 深度门诊",
    "s1Desc": "通过详尽的内科及免疫生物标志物全方位体检，精准评估适应症并定制治疗方案。",
    "s1Meta": "首尔 VIP 私密诊室 (1~2小时深度交流)",
    "s2Tag": "STEP 02 (VIP 跨国接驳)",
    "s2Title": "快速通关与专车尊贵礼遇",
    "s2Desc": "提供机场专车礼宾接送服务，中韩双语专业医疗管家全程贴身陪同。",
    "s2Meta": "专车直达日本天神综合美容诊所",
    "s3Tag": "STEP 03 (天神诊所施术)",
    "s3Title": "96%以上 活性细胞当日回输",
    "s3Desc": "AS Medical CPC 提取的 96%以上 高活性活细胞，在无冷冻状态下 4小时内即刻完成靶向注射。",
    "s3Meta": "4小时内完成，当日即可轻松恢复",
    "s4Tag": "STEP 04 (首尔长期随访)",
    "s4Title": "术后生物标志物追踪报告",
    "s4Desc": "术后在第 1、3、6个月由金应锡会长亲自复诊，出具详尽的细胞活力与血液标志物改善追踪报告。",
    "s4Meta": "金应锡会长亲自主管长期健康管理"
  },
  "clinicalCases": {
    "pill": "Evidence-Based Clinical Records",
    "title": "真实患者临床案例与生物标志物追踪",
    "desc": "RaphaCell The Private 坚持以经得起医学验证的血液和组织生物标志物，提供客观真实的临床佐证。",
    "tab1": "案例 1: 严重糖尿病及脂肪肝",
    "tab2": "案例 2: 面部真皮老化与紧致修复",
    "tab3": "案例 3: 超活性 NK 免疫强化",
    "c1Tag": "案例档案 #M-2025-081",
    "c1Title": "58岁 男性 | 10年顽固性 2型糖尿病及脂肪性肝炎",
    "c1Sub": "靶向回输 1.2亿个自体新鲜活干细胞，显著恢复胰岛素敏感性与肝细胞活力",
    "c1Badge": "施术 12周后胰岛素及降糖药物用量减少 70%",
    "c1M1L": "糖化血红蛋白 (HbA1c)",
    "c1M1N": "接近正常范围 (<5.7%) 达标",
    "c1M2L": "AST / ALT (肝功能酶)",
    "c1M2N": "全项恢复正常 (脂肪肝显著改善)",
    "c1M3L": "HOMA-IR (胰岛素抵抗指数)",
    "c1M3N": "胰岛敏感性大幅提升 62%",
    "c2Tag": "案例档案 #D-2025-114",
    "c2Title": "47岁 女性 | 面部严重松弛下垂与真皮层萎缩",
    "c2Sub": "自体成纤维细胞与活细胞 3D 分层微量精准回输",
    "c2Badge": "超声测量显示真皮厚度增加 +42%",
    "c2M1L": "超声真皮层密度",
    "c2M1N": "胶原蛋白与弹性蛋白网状结构完全新生",
    "c2M2L": "VAS 弹性满意度评分",
    "c2M2N": "顶级评价 (9.4 / 10.0)",
    "c2M3L": "经表皮水分流失率 (TEWL)",
    "c2M3N": "肌肤锁水屏障功能改善 59%",
    "c3Tag": "案例档案 #NK-2025-209",
    "c3Title": "62岁 男性 | 慢性免疫力低下与严重慢性疲劳综合征",
    "c3Sub": "回输 38亿个超高活性自体 NK 细胞至全身淋巴循环系统",
    "c3Badge": "NK 细胞杀伤活性提升至正常基准的 3.5倍",
    "c3M1L": "NK 细胞活性指数",
    "c3M1N": "异常细胞靶向杀伤力提升 10.4倍",
    "c3M2L": "IFN-γ (γ-干扰素) 释放量",
    "c3M2N": "全身免疫防御屏障全面激活",
    "c3M3L": "慢性疲劳评估量表 (FAS)",
    "c3M3N": "体力恢复与睡眠质量提升 80%"
  },
  "reservation": {
    "pill": "Private VIP Reservation",
    "title": "VIP 1:1 保密私享咨询预约",
    "desc": "所有个人信息严格遵守医疗隐私法规，全程 100% 加密，仅供金应锡会长医疗团队进行专业事前分析。",
    "nameLabel": "贵宾姓名",
    "namePlaceholder": "请输入真实姓名",
    "phoneLabel": "联系电话 (手机)",
    "programLabel": "意向咨询项目",
    "programPlaceholder": "请选择您关注的再生医疗项目",
    "programOpt1": "代谢疾病 · 糖尿病与肝功能再生方案 (许可 PB7230009)",
    "programOpt2": "真皮干细胞全面抗衰老再生方案 (许可 PB7200020)",
    "programOpt3": "超高活性自体 NK 细胞免疫疗法 (许可 PB7230008)",
    "programOpt4": "VVIP 全身干细胞与 NK 联合尊享套餐",
    "dateLabel": "期望咨询日期",
    "clinicNotice": "(* RaphaCell 诊所周三休诊，预约面诊时请注意)",
    "timeLabel": "咨询内容",
    "timeOpt1": "来院面诊咨询 (上午 10:00~12:00)",
    "timeOpt2": "来院面诊咨询 (下午 14:00~17:00)",
    "timeOpt3": "远程非接触在线咨询",
    "timeOpt4": "非医疗类咨询电话预约",
    "notesLabel": "当前健康状况与既往病史 (选填)",
    "notesPlaceholder": "可填写您目前确诊的疾病(如糖尿病、肝功能异常、免疫力低下等)、正在服用的药物或期望达到的健康目标，以便金应锡会长提前分析。",
    "nameError": "请输入至少 2个字符的姓名。",
    "phoneError": "请输入正确的联系电话。",
    "privacyLabel": "[必填] 本人同意为安排 VIP 1:1 医疗咨询而收集并使用个人信息。(项目：姓名、联系电话、期望日期。目的：定制化再生医疗问诊与日程安排)",
    "submitBtn": "提交 VIP 1:1 保密私享咨询申请"
  },
  "modal": {
    "authLabel": "日本厚生劳动省 (MHLW) 正式许可",
    "biomarkerHeader": "核心临床生物标志物改善数据",
    "protocolHeader": "详细施术方案与核心优势",
    "reserveBtn": "为此项目预约咨询",
    "closeBtn": "关闭",
    "confirmTitle": "VIP 咨询预约申请已受理",
    "confirmSubtitle": "专属 VIP 医疗协调管家将在 2小时内致电与您确认详细问诊安排。",
    "confirmBadge": "VIP RESERVATION CONFIRMED",
    "codeLabel": "加密 VIP 专属预约编码",
    "copyBtn": "复制编码",
    "copiedBtn": "已复制！",
    "nameRow": "贵宾姓名",
    "phoneRow": "联系电话",
    "programRow": "选定项目",
    "doneBtn": "完成"
  },
  "footer": {
    "brandSub": "日本厚生省第2类许可天神综合美容诊所 (Tenjin HBC) 及 AS Medical Support CPC 紧密合作伙伴",
    "privacy": "隐私权保护政策",
    "medicalLaw": "医疗合规与法律声明",
    "mhlwCheck": "查询日本厚生省官方许可编号",
    "rights": "© 2026 RaphaCell The Private. All rights reserved.",
    "disclaimer": "本网站刊载的所有生物标志物改善数据与许可代码，均基于日本厚生劳动省 (MHLW) 再生医疗正式申报与临床记录。"
  }
},

  ru: {
  "langLabel": "Русский",
  "nav": {
      authority: "Врачи и Клиника",
      technology: "Технологии",
      programs: "Программы",
      globalLoop: "Маршрут",
      clinicalCases: "Клинические случаи",
      vipReservation: "VIP-Консультация",
      mhlwBadge: "Лицензия MHLW класс 2",
      ctaBtn: "1:1 VIP Консультация",
    },
  "hero": {
    "badge": "Клиника Tenjin Holistic Beauty Clinic — Официальная лицензия Минздрава Японии Класс 2",
    "title1": "Всего 4 часа, 96%+ жизнеспособных живых клеток —",
    "title2": "Регенеративная медицина VVIP класса<br />от ведущих экспертов Кореи и Японии",
    "desc": "Полное исключение повреждений от заморозки. <strong class=\"text-brand-goldLight font-semibold\">96%+ свежих живых клеток, выделенных по запатентованной 3D-технологии AS Medical Support CPC, вводятся в тот же день</strong>.<br class=\"hidden sm:inline\" />Под руководством д-ра Ким Ынсока, президента Корейского общества клеточной терапии, по системе двойного скрининга Dual-Gate.",
    "primaryCta": "Записаться на конфиденциальную VIP-консультацию",
    "secondaryCta": "3 сертифицированные программы",
    "stat1Val": "96%+",
    "stat1Lbl": "Жизнеспособность клеток (без заморозки)",
    "stat2Val": "Класс 2",
    "stat2Lbl": "Официальная лицензия MHLW Японии",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "Индивидуальный скрининг 1:1",
    "stat4Val": "МСК жировой ткани",
    "stat4Lbl": "Сертифицированный био-процессинг CPC"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "Ведущие ученые и клиницисты регенеративной медицины",
    "desc": "Безупречное взаимодействие между системой скрининга д-ра Ким Ынсока в Сеуле и клиникой Tenjin HBC, лицензированной Минздравом Японии.",
    "doc1Role": "Главный врач предварительного скрининга",
    "doc1Name": "Д-р Ким Ынсок (M.D., Ph.D.)",
    "doc1Title": "Специалист по внутренним болезням · Президент Корейского общества клеточной терапии",
    "doc1Quote": "Создатель международной системы двойного скрининга 1:1 Dual-Gate",
    "doc1P1": "Действующий президент Корейского общества клеточной терапии",
    "doc1P2": "Ведущий эксперт по регенеративной терапии метаболических и иммунных нарушений",
    "doc1P3": "Инициатор разработки клинических протоколов регенеративной медицины",
    "doc1P4": "Персонализированный подбор дозировки и протокола Dual-Gate для каждого пациента",
    "doc2Role": "Клиническая база в Японии",
    "doc2Name": "Клиника Tenjin Holistic Beauty Clinic",
    "doc2Title": "Фукуока Тэндзин · Официальная лицензия Класс 2 Минздрава Японии (№ PB7230009)",
    "doc2Quote": "Стерильная процедура введения живых клеток за 4 часа в один день",
    "doc2P1": "Официально сертифицированная клиника 2 класса безопасности регенеративной медицины",
    "doc2P2": "Операционные высшего класса стерильности и приватные VVIP-палаты восстановления",
    "doc2P3": "Полный цикл за 4 часа в тот же день от забора биоматериала до инфузии",
    "doc2P4": "Персональный трансфер из аэропорта на лимузине и русскоязычный медицинский консьерж",
    "doc3Role": "Био-партнер CPC по культивации клеток",
    "doc3Name": "AS Medical Support CPC",
    "doc3Title": "Лицензированный комплекс по производству специфических клеточных продуктов Минздрава Японии",
    "doc3Quote": "Патент: 3D-нетканая мембранная экстракция высокочистых живых клеток",
    "doc3P1": "96%+ средняя жизнеспособность клеток по данным проточной цитометрии (FACS)",
    "doc3P2": "Стерильные чистые помещения стандарта GMP Class 100",
    "doc3P3": "Протокол мгновенного выделения клеток без использования токсичного ДМСО",
    "doc3P4": "Международная сертификация комплекса ISO 14644-1",
    "dualGateTitle": "Что представляет собой система двойного скрининга Dual-Gate д-ра Ким Ынсока?",
    "dualGateDesc": "Полный отказ от неизбирательных процедур: на [Gate 1] в Сеуле проводится строжайший анализ терапевтических и иммунных биомаркеров, после чего на [Gate 2] в клинике Tenjin в Японии безопасно вводятся 96%+ высокоактивные живые клетки.",
    "gate1Badge": "Gate 1: Терапевтический скрининг в Сеуле",
    "gate2Badge": "Gate 2: Введение 96%+ живых клеток в Японии (Tenjin)"
  },
  "technology": {
    "pill": "AS Medical Support CPC Bio-Technology",
    "title": "Почему <span class=\"text-gold-gradient\">96%+ свежих живых клеток</span> превосходят замороженные клетки?",
    "desc": "Запатентованный метод 3D-нетканой фильтрации AS Medical Support CPC исключает механическое разрушение клеток и токсическое воздействие ДМСО.",
    "feat1Title": "Экстракция на 3D-нетканых микропорах",
    "feat1Desc": "Предотвращает разрыв мембран от жесткого центрифугирования, бережно отделяя интактные стволовые клетки в пористой матрице.",
    "feat2Title": "Подтвержденная жизнеспособность 96%+ (FACS)",
    "feat2Desc": "Введение в течение 4 часов без заморозки при -196°C сохраняет митохондриальное дыхание и длину теломер.",
    "feat3Title": "В 3.8 раза больше секреции факторов роста",
    "feat3Desc": "Свежие клетки обладают мощным хоуминг-эффектом, немедленно запуская выработку факторов регенерации (VEGF, HGF, IGF-1).",
    "compLeftBadge": "Стандарт премиум-класса RPC",
    "compLeftTitle": "Свежие живые клетки AS Medical 96%+",
    "compLeftSub": "Патент 3D-фильтрации и протокол без заморозки за 4 часа",
    "compLeftP1T": "96%+ средняя сохранность клеток",
    "compLeftP1D": "Нулевой риск разрыва мембран или повреждения митохондрий благодаря отсутствию криоконсервации",
    "compLeftP2T": "100% без химического криопротектора ДМСО",
    "compLeftP2D": "Отсутствие токсичных консервантов, исключение риска сосудистого воспаления и озноба",
    "compLeftP3T": "Максимальная чистота фракции SVF",
    "compLeftP3D": "Полное удаление клеточного дебриса и эритроцитов, плотность активных стволовых клеток выше в 3.2 раза",
    "compRightTitle": "Обычные размороженные крио-клетки",
    "compRightSub": "Хранение в жидком азоте и процедура размораживания",
    "compRightP1T": "Падение жизнеспособности до 40–60%",
    "compRightP1D": "Высокий риск лизиса мембран и микромутаций ДНК при крио-термическом шоке",
    "compRightP2T": "Остаточный токсичный консервант (ДМСО)",
    "compRightP2D": "Химические следы могут провоцировать спазм сосудов и побочные иммунные реакции",
    "compRightP3T": "Резкое снижение хоуминг-потенциала",
    "compRightP3D": "Более 70% размороженных клеток поглощаются макрофагами, не доходя до органов-мишеней",
    "timelineTitle": "4-часовой протокол введения без заморозки",
    "time1T": "Малоинвазивный забор",
    "time1D": "Хирург клиники Tenjin аккуратно производит забор микрожира за 15 минут",
    "time2T": "3D-изоляция в чистой зоне",
    "time2D": "Выделение клеток в стерильном боксе Class 100 AS Medical CPC без механического стресса",
    "time3T": "Контроль жизнеспособности FACS",
    "time3D": "Проточная цитометрия в режиме реального времени подтверждает 96%+ живых клеток",
    "time4T": "Прицельная инфузия",
    "time4D": "100% свежие живые клетки вводятся внутривенно и локально в органы-мишени"
  },
  "programs": {
    "pill": "MHLW Authorized Programs",
    "title": "3 официальные программы, одобренные Минздравом Японии",
    "desc": "Нажмите на карту программы для просмотра официальных регистрационных кодов, динамики биомаркеров и деталей протокола.",
    "cardDetailBtn": "Подробнее о биомаркерах и протоколе",
    "card1Code": "Лицензия MHLW PB7230009",
    "card1Type": "Регенеративная медицина 2 Класса",
    "card1Title": "Метаболическая терапия, диабет и функции печени",
    "card1Desc": "Снижение инсулинорезистентности, регресс жирового гепатоза (НАЖБП), нормализация ферментов печени и регенерация бета-клеток.",
    "card1Snip1Lbl": "Гликированный гемоглобин (HbA1c)",
    "card1Snip2Lbl": "Ферменты печени АСТ / АЛТ",
    "card2Code": "Лицензия MHLW PB7200020",
    "card2Type": "Регенеративная медицина 3 Класса",
    "card2Title": "Омоложение дермы стволовыми клетками",
    "card2Desc": "Реконструкция пула фибробластов, восстановление 3D-коллагенового матрикса и глубокое структурное омоложение кожи.",
    "card2Snip1Lbl": "Индекс эластичности VAS",
    "card2Snip2Lbl": "Увеличение плотности дермы",
    "card3Code": "Лицензия MHLW PB7230008",
    "card3Type": "Регенеративная медицина 3 Класса",
    "card3Title": "Сверхактивированная аутологичная NK-иммунотерапия",
    "card3Desc": "Культивация 2–5 миллиардов высокоактивных NK-клеток за 2 недели в условиях GMP, повышение цитотоксичности к мутантным клеткам в 8.4 раза.",
    "card3Snip1Lbl": "Цитотоксичность NK-клеток",
    "card3Snip2Lbl": "Секреция IFN-γ"
  },
  "globalLoop": {
    "pill": "Global VIP Concierge Loop",
    "title": "Сеул — Фукуока Тэндзин: Комплексный VIP-маршрут",
    "desc": "Непрерывное медицинское сопровождение от предварительного скрининга у д-ра Ким Ынсока в Сеуле до клиники Tenjin в Японии и мониторинга результатов.",
    "s1Tag": "ШАГ 01 (СЕУЛ)",
    "s1Title": "1:1 Консультация с д-ром Кимом",
    "s1Desc": "Углубленная оценка терапевтических и иммунных маркеров для точного определения показаний.",
    "s1Meta": "VIP-сьют в Сеуле (1–2 часа приема)",
    "s2Tag": "ШАГ 02 (VIP-ТРАНЗИТ)",
    "s2Title": "Fast-Track и индивидуальное сопровождение",
    "s2Desc": "Лимузин-трансфер из аэропорта и круглосуточное сопровождение персонального русскоязычного координатора.",
    "s2Meta": "Прямой трансфер в клинику Tenjin",
    "s3Tag": "ШАГ 03 (КЛИНИКА TENJIN)",
    "s3Title": "Введение 96%+ живых клеток в день забора",
    "s3Desc": "Выделенные в CPC 96%+ жизнеспособные клетки вводятся в свежем виде без заморозки в течение 4 часов.",
    "s3Meta": "Завершение за 4 часа и выписка в тот же день",
    "s4Tag": "ШАГ 04 (МОНИТОРИНГ В СЕУЛЕ)",
    "s4Title": "Отчеты по динамике биомаркеров",
    "s4Desc": "Комплексный анализ восстановления биомаркеров крови и жизнеспособности клеток через 1, 3 и 6 месяцев.",
    "s4Meta": "Персональное ведение д-ром Ким Ынсоком"
  },
  "clinicalCases": {
    "pill": "Evidence-Based Clinical Records",
    "title": "Реальные клинические случаи и доказательные биомаркеры",
    "desc": "Объективные медицинские подтверждения на основе проверяемых лабораторных маркеров крови и тканей в RaphaCell The Private.",
    "tab1": "Случай 1: Тяжелый диабет и стеатогепатит",
    "tab2": "Случай 2: Атрофия дермы и потеря упругости",
    "tab3": "Случай 3: Сверхактивированный NK-иммунитет",
    "c1Tag": "ИСТОРИЯ БОЛЕЗНИ #M-2025-081",
    "c1Title": "Мужчина, 58 лет | 10 лет резистентного СД 2 типа и неалкогольный стеатогепатит",
    "c1Sub": "Инфузия 120 млн свежих аутологичных стволовых клеток для восстановления чувствительности к инсулину",
    "c1Badge": "Снижение дозировки инсулина и препаратов на 70% через 12 недель",
    "c1M1L": "Гликированный гемоглобин (HbA1c)",
    "c1M1N": "Достижение околонормального уровня (<5.7%)",
    "c1M2L": "АСТ / АЛТ (Печеночные ферменты)",
    "c1M2N": "Полная нормализация (купирование воспаления печени)",
    "c1M3L": "HOMA-IR (Индекс инсулинорезистентности)",
    "c1M3N": "Улучшение функции бета-клеток на 62%",
    "c2Tag": "ИСТОРИЯ БОЛЕЗНИ #D-2025-114",
    "c2Title": "Женщина, 47 лет | Выраженная потеря тургора лица и истончение дермы",
    "c2Sub": "Послойное 3D-микроинъецирование аутологичных фибробластов и живых клеток",
    "c2Badge": "УЗИ подтвердило увеличение толщины дермы на +42%",
    "c2M1L": "УЗИ-плотность дермального слоя",
    "c2M1N": "Полное восстановление коллагенового каркаса",
    "c2M2L": "Шкала удовлетворенности эластичностью VAS",
    "c2M2N": "Максимальный балл (9.4 / 10.0)",
    "c2M3L": "Трансэпидермальная потеря влаги (TEWL)",
    "c2M3N": "Укрепление барьерной функции кожи на 59%",
    "c3Tag": "ИСТОРИЯ БОЛЕЗНИ #NK-2025-209",
    "c3Title": "Мужчина, 62 года | Хронический иммунодефицит и тяжелый синдром усталости",
    "c3Sub": "Инфузия 3.8 млрд сверхактивированных аутологичных NK-клеток через лимфатическое русло",
    "c3Badge": "Цитотоксическая активность NK-клеток в 3.5 раза выше нормы",
    "c3M1L": "Активность естественных киллеров",
    "c3M1N": "Цитотоксичность к атипичным клеткам выросла в 10.4 раза",
    "c3M2L": "Секреция интерферона-гамма (IFN-γ)",
    "c3M2N": "Мгновенная активация системного иммунного ответа",
    "c3M3L": "Шкала оценки утомляемости (FAS)",
    "c3M3N": "Увеличение энергии и качества сна на 80%"
  },
  "reservation": {
    "pill": "Private VIP Reservation",
    "title": "Конфиденциальная запись на 1:1 VIP-консультацию",
    "desc": "Все персональные данные на 100% защищены в соответствии с медицинскими законами о конфиденциальности и передаются исключительно команде д-ра Ким Ынсока.",
    "nameLabel": "ФИО / Полное имя",
    "namePlaceholder": "Иван Иванов",
    "phoneLabel": "Номер мобильного телефона",
    "programLabel": "Интересующая программа",
    "programPlaceholder": "Пожалуйста, выберите программу терапии",
    "programOpt1": "Метаболическая терапия, диабет и печень (Лицензия PB7230009)",
    "programOpt2": "Программа омоложения дермы стволовыми клетками (Лицензия PB7200020)",
    "programOpt3": "Сверхактивированная NK-иммунотерапия (Лицензия PB7230008)",
    "programOpt4": "Комплексный премиум-пакет: Стволовые клетки + NK-терапия",
    "dateLabel": "Желаемая дата консультации",
    "timeLabel": "Удобное время",
    "timeOpt1": "10:00 — VIP-сьют в Сеуле",
    "timeOpt2": "14:00 — VIP-сьют в Сеуле",
    "timeOpt3": "16:00 — VIP-сьют в Сеуле",
    "timeOpt4": "18:30 — Вечерний конфиденциальный прием",
    "notesLabel": "Состояние здоровья и медицинский анамнез (необязательно)",
    "notesPlaceholder": "Укажите имеющиеся диагнозы (диабет, заболевания печени, иммунодефицит и др.), принимаемые медикаменты или ваши цели для предварительного врачебного анализа.",
    "nameError": "Пожалуйста, введите имя (не менее 2 символов).",
    "phoneError": "Пожалуйста, укажите корректный номер телефона.",
    "privacyLabel": "[Обязательно] Я согласен на обработку персональных данных для организации медицинской VIP-консультации 1:1. (Данные: имя, телефон, дата. Цель: персонализированный медицинский прием)",
    "submitBtn": "Отправить заявку на 1:1 VIP-консультацию"
  },
  "modal": {
    "authLabel": "Официально одобрено Минздравом Японии",
    "biomarkerHeader": "Ключевые клинические биомаркеры",
    "protocolHeader": "Подробный протокол и преимущества",
    "reserveBtn": "Записаться на эту программу",
    "closeBtn": "Закрыть",
    "confirmTitle": "VIP-заявка успешно зарегистрирована",
    "confirmSubtitle": "Персональный медицинский VIP-координатор свяжется с вами по указанному телефону в течение 2 часов.",
    "confirmBadge": "VIP RESERVATION CONFIRMED",
    "codeLabel": "Зашифрованный код бронирования VIP",
    "copyBtn": "Скопировать код",
    "copiedBtn": "Скопировано!",
    "nameRow": "Имя заявителя",
    "phoneRow": "Контактный телефон",
    "programRow": "Выбранная программа",
    "doneBtn": "Готово"
  },
  "footer": {
    "brandSub": "Партнерство с Tenjin Holistic Beauty Clinic (Лицензия Минздрава Японии Класс 2) и AS Medical Support CPC",
    "privacy": "Политика конфиденциальности",
    "medicalLaw": "Медицинское уведомление",
    "mhlwCheck": "Проверить лицензии Минздрава Японии",
    "rights": "© 2026 RaphaCell The Private. Все права защищены.",
    "disclaimer": "Все клинические данные биомаркеров и коды одобрения на сайте основаны на официальных протоколах Минздрава Японии."
  }
}
,

  es: {
  "langLabel": "Español",
  "nav": {
    "authority": "Equipo Médico",
    "technology": "Tecnología Celular 96%+",
    "programs": "Programas",
    "globalLoop": "Circuito VIP",
    "clinicalCases": "Casos Clínicos",
    "vipReservation": "Consulta VIP",
    "mhlwBadge": "Aprobado Clase 2 MHLW Japón",
    "ctaBtn": "Consulta Privada 1:1",
    "mobileAuthority": "Equipo Médico",
    "mobileTech": "Tecnología 96%+",
    "mobilePrograms": "Programas Aprobados",
    "mobileLoop": "Circuito Global",
    "mobileCases": "Casos Clínicos",
    "mobileReserve": "Reserva VIP",
    "mobileCtaBtn": "Consulta Privada 1:1"
  },
  "hero": {
    "badge": "Clínica Tenjin Holistic Beauty — Certificación Oficial Clase 2 Ministerio de Salud de Japón",
    "title1": "En solo 4 horas, 96%+ células vivas —",
    "title2": "Medicina Regenerativa VVIP<br />Avalada por Máximas Autoridades",
    "desc": "Sin daños por congelación celular, células vivas al 96%+ aisladas mediante tecnología 3D no tejida de AS Medical Support CPC se administran el mismo día.<br class=\"hidden sm:inline\" />Bajo la dirección del Dr. Kim Eung-seok con el sistema Dual-Gate 1:1.",
    "primaryCta": "Reservar Consulta Privada 1:1 VIP",
    "secondaryCta": "Explorar 3 Programas Autorizados",
    "stat1Val": "96%+",
    "stat1Lbl": "Viabilidad Celular (3D Sin Congelar)",
    "stat2Val": "Clase 2",
    "stat2Lbl": "Aprobación Oficial MHLW Japón",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "Doble Filtrado Médico 1:1",
    "stat4Val": "AS Medical",
    "stat4Lbl": "Socio Biotecnológico CPC"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "Líderes Mundiales en Medicina Regenerativa",
    "desc": "Sinergia perfecta entre la evaluación previa 1:1 en Seúl y el procedimiento en Tenjin Clinic Japón.",
    "doc1Role": "Director de Evaluación Previa",
    "doc1Name": "Dr. Kim Eung-seok (M.D., Ph.D.)",
    "doc1Title": "Especialista en Medicina Interna · Presidente Sociedad Coreana de Terapia con Células Madre",
    "doc1Quote": "Creador del Sistema Global Dual-Gate 1:1",
    "doc2Role": "Clínica de Tratamiento en Japón",
    "doc2Name": "Tenjin Holistic Beauty Clinic",
    "doc2Title": "Fukuoka Tenjin · Licencia Clase 2 Ministerio de Salud Japón",
    "doc2Quote": "Infusión dirigida en 4 horas en entorno estéril",
    "doc3Role": "Socio Oficial CPC Bio",
    "doc3Name": "AS Medical Support CPC",
    "doc3Title": "Instalación de Procesamiento Celular Licenciada",
    "doc3Quote": "Patente: Extracción 3D de alta pureza sin DMSO",
    "dualGateTitle": "¿Qué es el Sistema Dual-Gate 1:1 del Dr. Kim Eung-seok?",
    "dualGateDesc": "Elimina procedimientos indiscriminados: Gate 1 analiza biomarcadores en Seúl y Gate 2 administra células vivas al 96%+ en Tenjin Clinic."
  },
  "technology": {
    "pill": "Tecnología CPC AS Medical",
    "title": "¿Por qué células vivas al 96%+ sin congelar?",
    "desc": "La extracción 3D no tejida elimina el estrés mecánico del centrifugado y el daño tóxico del crioprotector DMSO.",
    "feat1Title": "Extracción 3D en Matriz No Tejida",
    "feat1Desc": "Aislamiento suave de células madre pristinas sin rotura de membranas.",
    "feat2Title": "Viabilidad Certificada del 96%+",
    "feat2Desc": "Administración en 4 horas sin congelación a -196°C, preservando respiración mitocondrial.",
    "feat3Title": "3.8x Factores de Crecimiento Paracrinos",
    "feat3Desc": "Células vivas con alta capacidad de homing y secreción activa de VEGF, HGF e IGF-1."
  },
  "programs": {
    "pill": "Programas Aprobados MHLW",
    "title": "3 Terapias Regenerativas Oficialmente Autorizadas",
    "desc": "Consulte códigos oficiales de aprobación y biomarcadores clínicos verificables.",
    "cardDetailBtn": "Ver Detalles de Biomarcadores",
    "card1Code": "Aprobación PB7230009",
    "card1Type": "Medicina Regenerativa Clase 2",
    "card1Title": "Terapia Metabólica, Diabetes y Función Hepática",
    "card1Desc": "Revierte la resistencia a la insulina y regenera hepatocitos.",
    "card2Code": "Aprobación PB7200020",
    "card2Type": "Medicina Regenerativa Clase 3",
    "card2Title": "Rejuvenecimiento Dérmico con Células Madre",
    "card2Desc": "Reconstruye fibroblastos autólogos y matriz de colágeno 3D.",
    "card3Code": "Aprobación PB7230008",
    "card3Type": "Medicina Regenerativa Clase 3",
    "card3Title": "Inmunoterapia NK Ultra-Activada",
    "card3Desc": "Multiplica la citotoxicidad contra células anormales en 8.4 veces."
  },
  "globalLoop": {
    "pill": "Circuito VIP Global",
    "title": "Circuito Premium Seúl — Fukuoka Tenjin",
    "desc": "Acompañamiento médico integral desde la consulta en Seúl hasta el tratamiento en Japón.",
    "s1Tag": "PASO 01 (SEÚL)",
    "s1Title": "Consulta 1:1 con Dr. Kim",
    "s1Desc": "Evaluación de biomarcadores y elegibilidad médica.",
    "s2Tag": "PASO 02 (VIP TRANSIT)",
    "s2Title": "Fast-Track y Traslado VIP",
    "s2Desc": "Limusina privada y conserje médico bilingüe.",
    "s3Tag": "PASO 03 (TENJIN)",
    "s3Title": "Tratamiento en el Mismo Día",
    "s3Desc": "Infusión de células vivas al 96%+ en 4 horas.",
    "s4Tag": "PASO 04 (SEGUIMIENTO)",
    "s4Title": "Informes de Biomarcadores",
    "s4Desc": "Seguimiento clínico a 1, 3 y 6 meses."
  },
  "clinicalCases": {
    "pill": "Evidencia Clínica",
    "title": "Casos Clínicos Reales y Biomarcadores",
    "desc": "Pruebas médicas objetivas verificadas por análisis de sangre y tejidos.",
    "tab1": "Caso 1: Diabetes y Hígado",
    "tab2": "Caso 2: Rejuvenecimiento Facial",
    "tab3": "Caso 3: Inmunidad NK",
    "c1Tag": "CASO #M-2025-081",
    "c1Title": "Varón 58 años | Diabetes Tipo 2 y NASH",
    "c1Sub": "120M células vivas autólogas infundidas",
    "c1Badge": "Reducción del 70% de medicación a las 12 semanas",
    "c2Tag": "CASO #D-2025-114",
    "c2Title": "Mujer 47 años | Pérdida de elasticidad dérmica",
    "c2Sub": "Micro-infusión 3D de fibroblastos y células vivas",
    "c2Badge": "Ecografía confirma +42% grosor dérmico",
    "c3Tag": "CASO #NK-2025-209",
    "c3Title": "Varón 62 años | Fatiga crónica e inmunodeficiencia",
    "c3Sub": "3.8 mil millones de células NK ultra-activadas",
    "c3Badge": "Actividad citotóxica 3.5 veces sobre la media"
  },
  "reservation": {
    "pill": "Reserva Privada VIP",
    "title": "Consulta Confidencial 1:1 VIP",
    "desc": "Toda la información se cifra bajo normas médicas de privacidad.",
    "nameLabel": "Nombre Completo",
    "namePlaceholder": "Nombre y apellidos",
    "phoneLabel": "Teléfono Móvil",
    "programLabel": "Programa de Interés",
    "programPlaceholder": "Seleccione su programa preferido",
    "dateLabel": "Fecha de Consulta Preferida",
    "timeLabel": "Horario Preferido",
    "notesLabel": "Historial Médico (Opcional)",
    "notesPlaceholder": "Diagnósticos previos, medicación o consultas.",
    "submitBtn": "Solicitar Consulta VIP 1:1 Privada"
  },
  "modal": {
    "authLabel": "Autorizado por MHLW Japón",
    "biomarkerHeader": "Biomarcadores Clínicos Principales",
    "protocolHeader": "Protocolo de Tratamiento Detallado",
    "reserveBtn": "Reservar Consulta para este Programa",
    "closeBtn": "Cerrar",
    "confirmTitle": "Solicitud VIP Registrada",
    "confirmSubtitle": "Un gestor médico se pondrá en contacto en 2 horas.",
    "confirmBadge": "RESERVA VIP CONFIRMADA",
    "doneBtn": "Finalizar"
  },
  "footer": {
    "brandSub": "En colaboración con Tenjin Holistic Beauty Clinic y AS Medical Support CPC",
    "privacy": "Política de Privacidad",
    "medicalLaw": "Aviso Legal Médico",
    "mhlwCheck": "Verificar Códigos MHLW",
    "rights": "© 2026 RaphaCell The Private. Todos los derechos reservados."
  }
},

  fr: {
  "langLabel": "Français",
  "nav": {
      authority: "Équipe Médicale",
      technology: "Technologies",
      programs: "Programmes",
      globalLoop: "Parcours Global",
      clinicalCases: "Cas Cliniques",
      vipReservation: "Consultation VIP",
      mhlwBadge: "Agréé Classe 2 MHLW Japon",
      ctaBtn: "Consultation Privée 1:1",
    },
  "hero": {
    "badge": "Clínica Tenjin Holistic Beauty — Certificación Oficial Clase 2 Ministerio de Salud de Japón",
    "title1": "En seulement 4 heures, miracle de 96%+ de cellules vivantes",
    "title2": "Medicina Regenerativa VVIP<br />Avalada por Máximas Autoridades",
    "desc": "Sin daños por congelación celular, células vivas al 96%+ aisladas mediante tecnología 3D no tejida de AS Medical Support CPC se administran el mismo día.<br class=\"hidden sm:inline\" />Bajo la dirección del Dr. Kim Eung-seok con el sistema Dual-Gate 1:1.",
    "primaryCta": "Consultation Privée 1:1 VIP",
    "secondaryCta": "Explorar 3 Programas Autorizados",
    "stat1Val": "96%+",
    "stat1Lbl": "Viabilidad Celular (3D Sin Congelar)",
    "stat2Val": "Clase 2",
    "stat2Lbl": "Aprobación Oficial MHLW Japón",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "Doble Filtrado Médico 1:1",
    "stat4Val": "AS Medical",
    "stat4Lbl": "Socio Biotecnológico CPC"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "Líderes Mundiales en Medicina Regenerativa",
    "desc": "Sinergia perfecta entre la evaluación previa 1:1 en Seúl y el procedimiento en Tenjin Clinic Japón.",
    "doc1Role": "Director de Evaluación Previa",
    "doc1Name": "Dr. Kim Eung-seok (M.D., Ph.D.)",
    "doc1Title": "Especialista en Medicina Interna · Presidente Sociedad Coreana de Terapia con Células Madre",
    "doc1Quote": "Creador del Sistema Global Dual-Gate 1:1",
    "doc2Role": "Clínica de Tratamiento en Japón",
    "doc2Name": "Tenjin Holistic Beauty Clinic",
    "doc2Title": "Fukuoka Tenjin · Licencia Clase 2 Ministerio de Salud Japón",
    "doc2Quote": "Infusión dirigida en 4 horas en entorno estéril",
    "doc3Role": "Socio Oficial CPC Bio",
    "doc3Name": "AS Medical Support CPC",
    "doc3Title": "Instalación de Procesamiento Celular Licenciada",
    "doc3Quote": "Patente: Extracción 3D de alta pureza sin DMSO",
    "dualGateTitle": "¿Qué es el Sistema Dual-Gate 1:1 del Dr. Kim Eung-seok?",
    "dualGateDesc": "Elimina procedimientos indiscriminados: Gate 1 analiza biomarcadores en Seúl y Gate 2 administra células vivas al 96%+ en Tenjin Clinic."
  },
  "technology": {
    "pill": "Tecnología CPC AS Medical",
    "title": "¿Por qué células vivas al 96%+ sin congelar?",
    "desc": "La extracción 3D no tejida elimina el estrés mecánico del centrifugado y el daño tóxico del crioprotector DMSO.",
    "feat1Title": "Extracción 3D en Matriz No Tejida",
    "feat1Desc": "Aislamiento suave de células madre pristinas sin rotura de membranas.",
    "feat2Title": "Viabilidad Certificada del 96%+",
    "feat2Desc": "Administración en 4 horas sin congelación a -196°C, preservando respiración mitocondrial.",
    "feat3Title": "3.8x Factores de Crecimiento Paracrinos",
    "feat3Desc": "Células vivas con alta capacidad de homing y secreción activa de VEGF, HGF e IGF-1."
  },
  "programs": {
    "pill": "Programas Aprobados MHLW",
    "title": "3 Terapias Regenerativas Oficialmente Autorizadas",
    "desc": "Consulte códigos oficiales de aprobación y biomarcadores clínicos verificables.",
    "cardDetailBtn": "Ver Detalles de Biomarcadores",
    "card1Code": "Aprobación PB7230009",
    "card1Type": "Medicina Regenerativa Clase 2",
    "card1Title": "Terapia Metabólica, Diabetes y Función Hepática",
    "card1Desc": "Revierte la resistencia a la insulina y regenera hepatocitos.",
    "card2Code": "Aprobación PB7200020",
    "card2Type": "Medicina Regenerativa Clase 3",
    "card2Title": "Rejuvenecimiento Dérmico con Células Madre",
    "card2Desc": "Reconstruye fibroblastos autólogos y matriz de colágeno 3D.",
    "card3Code": "Aprobación PB7230008",
    "card3Type": "Medicina Regenerativa Clase 3",
    "card3Title": "Inmunoterapia NK Ultra-Activada",
    "card3Desc": "Multiplica la citotoxicidad contra células anormales en 8.4 veces."
  },
  "globalLoop": {
    "pill": "Circuito VIP Global",
    "title": "Circuito Premium Seúl — Fukuoka Tenjin",
    "desc": "Acompañamiento médico integral desde la consulta en Seúl hasta el tratamiento en Japón.",
    "s1Tag": "PASO 01 (SEÚL)",
    "s1Title": "Consulta 1:1 con Dr. Kim",
    "s1Desc": "Evaluación de biomarcadores y elegibilidad médica.",
    "s2Tag": "PASO 02 (VIP TRANSIT)",
    "s2Title": "Fast-Track y Traslado VIP",
    "s2Desc": "Limusina privada y conserje médico bilingüe.",
    "s3Tag": "PASO 03 (TENJIN)",
    "s3Title": "Tratamiento en el Mismo Día",
    "s3Desc": "Infusión de células vivas al 96%+ en 4 horas.",
    "s4Tag": "PASO 04 (SEGUIMIENTO)",
    "s4Title": "Informes de Biomarcadores",
    "s4Desc": "Seguimiento clínico a 1, 3 y 6 meses."
  },
  "clinicalCases": {
    "pill": "Evidencia Clínica",
    "title": "Casos Clínicos Reales y Biomarcadores",
    "desc": "Pruebas médicas objetivas verificadas por análisis de sangre y tejidos.",
    "tab1": "Caso 1: Diabetes y Hígado",
    "tab2": "Caso 2: Rejuvenecimiento Facial",
    "tab3": "Caso 3: Inmunidad NK",
    "c1Tag": "CASO #M-2025-081",
    "c1Title": "Varón 58 años | Diabetes Tipo 2 y NASH",
    "c1Sub": "120M células vivas autólogas infundidas",
    "c1Badge": "Reducción del 70% de medicación a las 12 semanas",
    "c2Tag": "CASO #D-2025-114",
    "c2Title": "Mujer 47 años | Pérdida de elasticidad dérmica",
    "c2Sub": "Micro-infusión 3D de fibroblastos y células vivas",
    "c2Badge": "Ecografía confirma +42% grosor dérmico",
    "c3Tag": "CASO #NK-2025-209",
    "c3Title": "Varón 62 años | Fatiga crónica e inmunodeficiencia",
    "c3Sub": "3.8 mil millones de células NK ultra-activadas",
    "c3Badge": "Actividad citotóxica 3.5 veces sobre la media"
  },
  "reservation": {
    "pill": "Reserva Privada VIP",
    "title": "Consulta Confidencial 1:1 VIP",
    "desc": "Toda la información se cifra bajo normas médicas de privacidad.",
    "nameLabel": "Nombre Completo",
    "namePlaceholder": "Nombre y apellidos",
    "phoneLabel": "Teléfono Móvil",
    "programLabel": "Programa de Interés",
    "programPlaceholder": "Seleccione su programa preferido",
    "dateLabel": "Fecha de Consulta Preferida",
    "timeLabel": "Horario Preferido",
    "notesLabel": "Historial Médico (Opcional)",
    "notesPlaceholder": "Diagnósticos previos, medicación o consultas.",
    "submitBtn": "Solicitar Consulta VIP 1:1 Privada"
  },
  "modal": {
    "authLabel": "Autorizado por MHLW Japón",
    "biomarkerHeader": "Biomarcadores Clínicos Principales",
    "protocolHeader": "Protocolo de Tratamiento Detallado",
    "reserveBtn": "Reservar Consulta para este Programa",
    "closeBtn": "Cerrar",
    "confirmTitle": "Solicitud VIP Registrada",
    "confirmSubtitle": "Un gestor médico se pondrá en contacto en 2 horas.",
    "confirmBadge": "RESERVA VIP CONFIRMADA",
    "doneBtn": "Finalizar"
  },
  "footer": {
    "brandSub": "En colaboración con Tenjin Holistic Beauty Clinic y AS Medical Support CPC",
    "privacy": "Política de Privacidad",
    "medicalLaw": "Aviso Legal Médico",
    "mhlwCheck": "Verificar Códigos MHLW",
    "rights": "© 2026 RaphaCell The Private. Todos los derechos reservados."
  }
},

  de: {
  "langLabel": "Deutsch",
  "nav": {
      authority: "Ärzte & Team",
      technology: "Zelltechnologie",
      programs: "Programme",
      globalLoop: "Globaler Ablauf",
      clinicalCases: "Klinische Fälle",
      vipReservation: "VIP-Beratung",
      mhlwBadge: "Zulassung Klasse 2 MHLW Japan",
      ctaBtn: "1:1 VIP-Beratung",
    },
  "hero": {
    "badge": "Clínica Tenjin Holistic Beauty — Certificación Oficial Clase 2 Ministerio de Salud de Japón",
    "title1": "In nur 4 Stunden, 96%+ vitale Lebendzellen",
    "title2": "Medicina Regenerativa VVIP<br />Avalada por Máximas Autoridades",
    "desc": "Sin daños por congelación celular, células vivas al 96%+ aisladas mediante tecnología 3D no tejida de AS Medical Support CPC se administran el mismo día.<br class=\"hidden sm:inline\" />Bajo la dirección del Dr. Kim Eung-seok con el sistema Dual-Gate 1:1.",
    "primaryCta": "Private 1:1 VIP-Beratung",
    "secondaryCta": "Explorar 3 Programas Autorizados",
    "stat1Val": "96%+",
    "stat1Lbl": "Viabilidad Celular (3D Sin Congelar)",
    "stat2Val": "Clase 2",
    "stat2Lbl": "Aprobación Oficial MHLW Japón",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "Doble Filtrado Médico 1:1",
    "stat4Val": "AS Medical",
    "stat4Lbl": "Socio Biotecnológico CPC"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "Líderes Mundiales en Medicina Regenerativa",
    "desc": "Sinergia perfecta entre la evaluación previa 1:1 en Seúl y el procedimiento en Tenjin Clinic Japón.",
    "doc1Role": "Director de Evaluación Previa",
    "doc1Name": "Dr. Kim Eung-seok (M.D., Ph.D.)",
    "doc1Title": "Especialista en Medicina Interna · Presidente Sociedad Coreana de Terapia con Células Madre",
    "doc1Quote": "Creador del Sistema Global Dual-Gate 1:1",
    "doc2Role": "Clínica de Tratamiento en Japón",
    "doc2Name": "Tenjin Holistic Beauty Clinic",
    "doc2Title": "Fukuoka Tenjin · Licencia Clase 2 Ministerio de Salud Japón",
    "doc2Quote": "Infusión dirigida en 4 horas en entorno estéril",
    "doc3Role": "Socio Oficial CPC Bio",
    "doc3Name": "AS Medical Support CPC",
    "doc3Title": "Instalación de Procesamiento Celular Licenciada",
    "doc3Quote": "Patente: Extracción 3D de alta pureza sin DMSO",
    "dualGateTitle": "¿Qué es el Sistema Dual-Gate 1:1 del Dr. Kim Eung-seok?",
    "dualGateDesc": "Elimina procedimientos indiscriminados: Gate 1 analiza biomarcadores en Seúl y Gate 2 administra células vivas al 96%+ en Tenjin Clinic."
  },
  "technology": {
    "pill": "Tecnología CPC AS Medical",
    "title": "¿Por qué células vivas al 96%+ sin congelar?",
    "desc": "La extracción 3D no tejida elimina el estrés mecánico del centrifugado y el daño tóxico del crioprotector DMSO.",
    "feat1Title": "Extracción 3D en Matriz No Tejida",
    "feat1Desc": "Aislamiento suave de células madre pristinas sin rotura de membranas.",
    "feat2Title": "Viabilidad Certificada del 96%+",
    "feat2Desc": "Administración en 4 horas sin congelación a -196°C, preservando respiración mitocondrial.",
    "feat3Title": "3.8x Factores de Crecimiento Paracrinos",
    "feat3Desc": "Células vivas con alta capacidad de homing y secreción activa de VEGF, HGF e IGF-1."
  },
  "programs": {
    "pill": "Programas Aprobados MHLW",
    "title": "3 Terapias Regenerativas Oficialmente Autorizadas",
    "desc": "Consulte códigos oficiales de aprobación y biomarcadores clínicos verificables.",
    "cardDetailBtn": "Ver Detalles de Biomarcadores",
    "card1Code": "Aprobación PB7230009",
    "card1Type": "Medicina Regenerativa Clase 2",
    "card1Title": "Terapia Metabólica, Diabetes y Función Hepática",
    "card1Desc": "Revierte la resistencia a la insulina y regenera hepatocitos.",
    "card2Code": "Aprobación PB7200020",
    "card2Type": "Medicina Regenerativa Clase 3",
    "card2Title": "Rejuvenecimiento Dérmico con Células Madre",
    "card2Desc": "Reconstruye fibroblastos autólogos y matriz de colágeno 3D.",
    "card3Code": "Aprobación PB7230008",
    "card3Type": "Medicina Regenerativa Clase 3",
    "card3Title": "Inmunoterapia NK Ultra-Activada",
    "card3Desc": "Multiplica la citotoxicidad contra células anormales en 8.4 veces."
  },
  "globalLoop": {
    "pill": "Circuito VIP Global",
    "title": "Circuito Premium Seúl — Fukuoka Tenjin",
    "desc": "Acompañamiento médico integral desde la consulta en Seúl hasta el tratamiento en Japón.",
    "s1Tag": "PASO 01 (SEÚL)",
    "s1Title": "Consulta 1:1 con Dr. Kim",
    "s1Desc": "Evaluación de biomarcadores y elegibilidad médica.",
    "s2Tag": "PASO 02 (VIP TRANSIT)",
    "s2Title": "Fast-Track y Traslado VIP",
    "s2Desc": "Limusina privada y conserje médico bilingüe.",
    "s3Tag": "PASO 03 (TENJIN)",
    "s3Title": "Tratamiento en el Mismo Día",
    "s3Desc": "Infusión de células vivas al 96%+ en 4 horas.",
    "s4Tag": "PASO 04 (SEGUIMIENTO)",
    "s4Title": "Informes de Biomarcadores",
    "s4Desc": "Seguimiento clínico a 1, 3 y 6 meses."
  },
  "clinicalCases": {
    "pill": "Evidencia Clínica",
    "title": "Casos Clínicos Reales y Biomarcadores",
    "desc": "Pruebas médicas objetivas verificadas por análisis de sangre y tejidos.",
    "tab1": "Caso 1: Diabetes y Hígado",
    "tab2": "Caso 2: Rejuvenecimiento Facial",
    "tab3": "Caso 3: Inmunidad NK",
    "c1Tag": "CASO #M-2025-081",
    "c1Title": "Varón 58 años | Diabetes Tipo 2 y NASH",
    "c1Sub": "120M células vivas autólogas infundidas",
    "c1Badge": "Reducción del 70% de medicación a las 12 semanas",
    "c2Tag": "CASO #D-2025-114",
    "c2Title": "Mujer 47 años | Pérdida de elasticidad dérmica",
    "c2Sub": "Micro-infusión 3D de fibroblastos y células vivas",
    "c2Badge": "Ecografía confirma +42% grosor dérmico",
    "c3Tag": "CASO #NK-2025-209",
    "c3Title": "Varón 62 años | Fatiga crónica e inmunodeficiencia",
    "c3Sub": "3.8 mil millones de células NK ultra-activadas",
    "c3Badge": "Actividad citotóxica 3.5 veces sobre la media"
  },
  "reservation": {
    "pill": "Reserva Privada VIP",
    "title": "Consulta Confidencial 1:1 VIP",
    "desc": "Toda la información se cifra bajo normas médicas de privacidad.",
    "nameLabel": "Nombre Completo",
    "namePlaceholder": "Nombre y apellidos",
    "phoneLabel": "Teléfono Móvil",
    "programLabel": "Programa de Interés",
    "programPlaceholder": "Seleccione su programa preferido",
    "dateLabel": "Fecha de Consulta Preferida",
    "timeLabel": "Horario Preferido",
    "notesLabel": "Historial Médico (Opcional)",
    "notesPlaceholder": "Diagnósticos previos, medicación o consultas.",
    "submitBtn": "Solicitar Consulta VIP 1:1 Privada"
  },
  "modal": {
    "authLabel": "Autorizado por MHLW Japón",
    "biomarkerHeader": "Biomarcadores Clínicos Principales",
    "protocolHeader": "Protocolo de Tratamiento Detallado",
    "reserveBtn": "Reservar Consulta para este Programa",
    "closeBtn": "Cerrar",
    "confirmTitle": "Solicitud VIP Registrada",
    "confirmSubtitle": "Un gestor médico se pondrá en contacto en 2 horas.",
    "confirmBadge": "RESERVA VIP CONFIRMADA",
    "doneBtn": "Finalizar"
  },
  "footer": {
    "brandSub": "En colaboración con Tenjin Holistic Beauty Clinic y AS Medical Support CPC",
    "privacy": "Política de Privacidad",
    "medicalLaw": "Aviso Legal Médico",
    "mhlwCheck": "Verificar Códigos MHLW",
    "rights": "© 2026 RaphaCell The Private. Todos los derechos reservados."
  }
},

  ar: {
  "langLabel": "العربية",
  "nav": {
      authority: "الفريق الطبي",
      technology: "تكنولوجيا الخلايا",
      programs: "البرامج العلاجية",
      globalLoop: "المسار الدولي",
      clinicalCases: "الحالات السريرية",
      vipReservation: "استشارة VIP",
      mhlwBadge: "معتمد فئة 2 من وزارة الصحة اليابانية",
      ctaBtn: "استشارة خاصة 1:1",
    },
  "hero": {
    "badge": "Clínica Tenjin Holistic Beauty — Certificación Oficial Clase 2 Ministerio de Salud de Japón",
    "title1": "خلال 4 ساعات فقط، 96%+ خلايا حية نشطة",
    "title2": "Medicina Regenerativa VVIP<br />Avalada por Máximas Autoridades",
    "desc": "Sin daños por congelación celular, células vivas al 96%+ aisladas mediante tecnología 3D no tejida de AS Medical Support CPC se administran el mismo día.<br class=\"hidden sm:inline\" />Bajo la dirección del Dr. Kim Eung-seok con el sistema Dual-Gate 1:1.",
    "primaryCta": "استشارة خاصة 1:1 VIP",
    "secondaryCta": "Explorar 3 Programas Autorizados",
    "stat1Val": "96%+",
    "stat1Lbl": "Viabilidad Celular (3D Sin Congelar)",
    "stat2Val": "Clase 2",
    "stat2Lbl": "Aprobación Oficial MHLW Japón",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "Doble Filtrado Médico 1:1",
    "stat4Val": "AS Medical",
    "stat4Lbl": "Socio Biotecnológico CPC"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "Líderes Mundiales en Medicina Regenerativa",
    "desc": "Sinergia perfecta entre la evaluación previa 1:1 en Seúl y el procedimiento en Tenjin Clinic Japón.",
    "doc1Role": "Director de Evaluación Previa",
    "doc1Name": "Dr. Kim Eung-seok (M.D., Ph.D.)",
    "doc1Title": "Especialista en Medicina Interna · Presidente Sociedad Coreana de Terapia con Células Madre",
    "doc1Quote": "Creador del Sistema Global Dual-Gate 1:1",
    "doc2Role": "Clínica de Tratamiento en Japón",
    "doc2Name": "Tenjin Holistic Beauty Clinic",
    "doc2Title": "Fukuoka Tenjin · Licencia Clase 2 Ministerio de Salud Japón",
    "doc2Quote": "Infusión dirigida en 4 horas en entorno estéril",
    "doc3Role": "Socio Oficial CPC Bio",
    "doc3Name": "AS Medical Support CPC",
    "doc3Title": "Instalación de Procesamiento Celular Licenciada",
    "doc3Quote": "Patente: Extracción 3D de alta pureza sin DMSO",
    "dualGateTitle": "¿Qué es el Sistema Dual-Gate 1:1 del Dr. Kim Eung-seok?",
    "dualGateDesc": "Elimina procedimientos indiscriminados: Gate 1 analiza biomarcadores en Seúl y Gate 2 administra células vivas al 96%+ en Tenjin Clinic."
  },
  "technology": {
    "pill": "Tecnología CPC AS Medical",
    "title": "¿Por qué células vivas al 96%+ sin congelar?",
    "desc": "La extracción 3D no tejida elimina el estrés mecánico del centrifugado y el daño tóxico del crioprotector DMSO.",
    "feat1Title": "Extracción 3D en Matriz No Tejida",
    "feat1Desc": "Aislamiento suave de células madre pristinas sin rotura de membranas.",
    "feat2Title": "Viabilidad Certificada del 96%+",
    "feat2Desc": "Administración en 4 horas sin congelación a -196°C, preservando respiración mitocondrial.",
    "feat3Title": "3.8x Factores de Crecimiento Paracrinos",
    "feat3Desc": "Células vivas con alta capacidad de homing y secreción activa de VEGF, HGF e IGF-1."
  },
  "programs": {
    "pill": "Programas Aprobados MHLW",
    "title": "3 Terapias Regenerativas Oficialmente Autorizadas",
    "desc": "Consulte códigos oficiales de aprobación y biomarcadores clínicos verificables.",
    "cardDetailBtn": "Ver Detalles de Biomarcadores",
    "card1Code": "Aprobación PB7230009",
    "card1Type": "Medicina Regenerativa Clase 2",
    "card1Title": "Terapia Metabólica, Diabetes y Función Hepática",
    "card1Desc": "Revierte la resistencia a la insulina y regenera hepatocitos.",
    "card2Code": "Aprobación PB7200020",
    "card2Type": "Medicina Regenerativa Clase 3",
    "card2Title": "Rejuvenecimiento Dérmico con Células Madre",
    "card2Desc": "Reconstruye fibroblastos autólogos y matriz de colágeno 3D.",
    "card3Code": "Aprobación PB7230008",
    "card3Type": "Medicina Regenerativa Clase 3",
    "card3Title": "Inmunoterapia NK Ultra-Activada",
    "card3Desc": "Multiplica la citotoxicidad contra células anormales en 8.4 veces."
  },
  "globalLoop": {
    "pill": "Circuito VIP Global",
    "title": "Circuito Premium Seúl — Fukuoka Tenjin",
    "desc": "Acompañamiento médico integral desde la consulta en Seúl hasta el tratamiento en Japón.",
    "s1Tag": "PASO 01 (SEÚL)",
    "s1Title": "Consulta 1:1 con Dr. Kim",
    "s1Desc": "Evaluación de biomarcadores y elegibilidad médica.",
    "s2Tag": "PASO 02 (VIP TRANSIT)",
    "s2Title": "Fast-Track y Traslado VIP",
    "s2Desc": "Limusina privada y conserje médico bilingüe.",
    "s3Tag": "PASO 03 (TENJIN)",
    "s3Title": "Tratamiento en el Mismo Día",
    "s3Desc": "Infusión de células vivas al 96%+ en 4 horas.",
    "s4Tag": "PASO 04 (SEGUIMIENTO)",
    "s4Title": "Informes de Biomarcadores",
    "s4Desc": "Seguimiento clínico a 1, 3 y 6 meses."
  },
  "clinicalCases": {
    "pill": "Evidencia Clínica",
    "title": "Casos Clínicos Reales y Biomarcadores",
    "desc": "Pruebas médicas objetivas verificadas por análisis de sangre y tejidos.",
    "tab1": "Caso 1: Diabetes y Hígado",
    "tab2": "Caso 2: Rejuvenecimiento Facial",
    "tab3": "Caso 3: Inmunidad NK",
    "c1Tag": "CASO #M-2025-081",
    "c1Title": "Varón 58 años | Diabetes Tipo 2 y NASH",
    "c1Sub": "120M células vivas autólogas infundidas",
    "c1Badge": "Reducción del 70% de medicación a las 12 semanas",
    "c2Tag": "CASO #D-2025-114",
    "c2Title": "Mujer 47 años | Pérdida de elasticidad dérmica",
    "c2Sub": "Micro-infusión 3D de fibroblastos y células vivas",
    "c2Badge": "Ecografía confirma +42% grosor dérmico",
    "c3Tag": "CASO #NK-2025-209",
    "c3Title": "Varón 62 años | Fatiga crónica e inmunodeficiencia",
    "c3Sub": "3.8 mil millones de células NK ultra-activadas",
    "c3Badge": "Actividad citotóxica 3.5 veces sobre la media"
  },
  "reservation": {
    "pill": "Reserva Privada VIP",
    "title": "Consulta Confidencial 1:1 VIP",
    "desc": "Toda la información se cifra bajo normas médicas de privacidad.",
    "nameLabel": "Nombre Completo",
    "namePlaceholder": "Nombre y apellidos",
    "phoneLabel": "Teléfono Móvil",
    "programLabel": "Programa de Interés",
    "programPlaceholder": "Seleccione su programa preferido",
    "dateLabel": "Fecha de Consulta Preferida",
    "timeLabel": "Horario Preferido",
    "notesLabel": "Historial Médico (Opcional)",
    "notesPlaceholder": "Diagnósticos previos, medicación o consultas.",
    "submitBtn": "Solicitar Consulta VIP 1:1 Privada"
  },
  "modal": {
    "authLabel": "Autorizado por MHLW Japón",
    "biomarkerHeader": "Biomarcadores Clínicos Principales",
    "protocolHeader": "Protocolo de Tratamiento Detallado",
    "reserveBtn": "Reservar Consulta para este Programa",
    "closeBtn": "Cerrar",
    "confirmTitle": "Solicitud VIP Registrada",
    "confirmSubtitle": "Un gestor médico se pondrá en contacto en 2 horas.",
    "confirmBadge": "RESERVA VIP CONFIRMADA",
    "doneBtn": "Finalizar"
  },
  "footer": {
    "brandSub": "En colaboración con Tenjin Holistic Beauty Clinic y AS Medical Support CPC",
    "privacy": "Política de Privacidad",
    "medicalLaw": "Aviso Legal Médico",
    "mhlwCheck": "Verificar Códigos MHLW",
    "rights": "© 2026 RaphaCell The Private. Todos los derechos reservados."
  }
},

  th: {
  "langLabel": "ไทย",
  "nav": {
      authority: "ทีมแพทย์",
      technology: "เทคโนโลยีสเต็มเซลล์",
      programs: "โปรแกรมการรักษา",
      globalLoop: "ขั้นตอนระดับสากล",
      clinicalCases: "กรณีศึกษาทางคลินิก",
      vipReservation: "ปรึกษา VIP",
      mhlwBadge: "รับรองระดับ 2 กระทรวงสาธารณสุขญี่ปุ่น",
      ctaBtn: "ปรึกษาส่วนตัว 1:1",
    },
  "hero": {
    "badge": "Clínica Tenjin Holistic Beauty — Certificación Oficial Clase 2 Ministerio de Salud de Japón",
    "title1": "ภายใน 4 ชั่วโมง ฟื้นฟูเซลล์สด 96%+",
    "title2": "Medicina Regenerativa VVIP<br />Avalada por Máximas Autoridades",
    "desc": "Sin daños por congelación celular, células vivas al 96%+ aisladas mediante tecnología 3D no tejida de AS Medical Support CPC se administran el mismo día.<br class=\"hidden sm:inline\" />Bajo la dirección del Dr. Kim Eung-seok con el sistema Dual-Gate 1:1.",
    "primaryCta": "นัดหมายปรึกษาส่วนตัว 1:1 VIP",
    "secondaryCta": "Explorar 3 Programas Autorizados",
    "stat1Val": "96%+",
    "stat1Lbl": "Viabilidad Celular (3D Sin Congelar)",
    "stat2Val": "Clase 2",
    "stat2Lbl": "Aprobación Oficial MHLW Japón",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "Doble Filtrado Médico 1:1",
    "stat4Val": "AS Medical",
    "stat4Lbl": "Socio Biotecnológico CPC"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "Líderes Mundiales en Medicina Regenerativa",
    "desc": "Sinergia perfecta entre la evaluación previa 1:1 en Seúl y el procedimiento en Tenjin Clinic Japón.",
    "doc1Role": "Director de Evaluación Previa",
    "doc1Name": "Dr. Kim Eung-seok (M.D., Ph.D.)",
    "doc1Title": "Especialista en Medicina Interna · Presidente Sociedad Coreana de Terapia con Células Madre",
    "doc1Quote": "Creador del Sistema Global Dual-Gate 1:1",
    "doc2Role": "Clínica de Tratamiento en Japón",
    "doc2Name": "Tenjin Holistic Beauty Clinic",
    "doc2Title": "Fukuoka Tenjin · Licencia Clase 2 Ministerio de Salud Japón",
    "doc2Quote": "Infusión dirigida en 4 horas en entorno estéril",
    "doc3Role": "Socio Oficial CPC Bio",
    "doc3Name": "AS Medical Support CPC",
    "doc3Title": "Instalación de Procesamiento Celular Licenciada",
    "doc3Quote": "Patente: Extracción 3D de alta pureza sin DMSO",
    "dualGateTitle": "¿Qué es el Sistema Dual-Gate 1:1 del Dr. Kim Eung-seok?",
    "dualGateDesc": "Elimina procedimientos indiscriminados: Gate 1 analiza biomarcadores en Seúl y Gate 2 administra células vivas al 96%+ en Tenjin Clinic."
  },
  "technology": {
    "pill": "Tecnología CPC AS Medical",
    "title": "¿Por qué células vivas al 96%+ sin congelar?",
    "desc": "La extracción 3D no tejida elimina el estrés mecánico del centrifugado y el daño tóxico del crioprotector DMSO.",
    "feat1Title": "Extracción 3D en Matriz No Tejida",
    "feat1Desc": "Aislamiento suave de células madre pristinas sin rotura de membranas.",
    "feat2Title": "Viabilidad Certificada del 96%+",
    "feat2Desc": "Administración en 4 horas sin congelación a -196°C, preservando respiración mitocondrial.",
    "feat3Title": "3.8x Factores de Crecimiento Paracrinos",
    "feat3Desc": "Células vivas con alta capacidad de homing y secreción activa de VEGF, HGF e IGF-1."
  },
  "programs": {
    "pill": "Programas Aprobados MHLW",
    "title": "3 Terapias Regenerativas Oficialmente Autorizadas",
    "desc": "Consulte códigos oficiales de aprobación y biomarcadores clínicos verificables.",
    "cardDetailBtn": "Ver Detalles de Biomarcadores",
    "card1Code": "Aprobación PB7230009",
    "card1Type": "Medicina Regenerativa Clase 2",
    "card1Title": "Terapia Metabólica, Diabetes y Función Hepática",
    "card1Desc": "Revierte la resistencia a la insulina y regenera hepatocitos.",
    "card2Code": "Aprobación PB7200020",
    "card2Type": "Medicina Regenerativa Clase 3",
    "card2Title": "Rejuvenecimiento Dérmico con Células Madre",
    "card2Desc": "Reconstruye fibroblastos autólogos y matriz de colágeno 3D.",
    "card3Code": "Aprobación PB7230008",
    "card3Type": "Medicina Regenerativa Clase 3",
    "card3Title": "Inmunoterapia NK Ultra-Activada",
    "card3Desc": "Multiplica la citotoxicidad contra células anormales en 8.4 veces."
  },
  "globalLoop": {
    "pill": "Circuito VIP Global",
    "title": "Circuito Premium Seúl — Fukuoka Tenjin",
    "desc": "Acompañamiento médico integral desde la consulta en Seúl hasta el tratamiento en Japón.",
    "s1Tag": "PASO 01 (SEÚL)",
    "s1Title": "Consulta 1:1 con Dr. Kim",
    "s1Desc": "Evaluación de biomarcadores y elegibilidad médica.",
    "s2Tag": "PASO 02 (VIP TRANSIT)",
    "s2Title": "Fast-Track y Traslado VIP",
    "s2Desc": "Limusina privada y conserje médico bilingüe.",
    "s3Tag": "PASO 03 (TENJIN)",
    "s3Title": "Tratamiento en el Mismo Día",
    "s3Desc": "Infusión de células vivas al 96%+ en 4 horas.",
    "s4Tag": "PASO 04 (SEGUIMIENTO)",
    "s4Title": "Informes de Biomarcadores",
    "s4Desc": "Seguimiento clínico a 1, 3 y 6 meses."
  },
  "clinicalCases": {
    "pill": "Evidencia Clínica",
    "title": "Casos Clínicos Reales y Biomarcadores",
    "desc": "Pruebas médicas objetivas verificadas por análisis de sangre y tejidos.",
    "tab1": "Caso 1: Diabetes y Hígado",
    "tab2": "Caso 2: Rejuvenecimiento Facial",
    "tab3": "Caso 3: Inmunidad NK",
    "c1Tag": "CASO #M-2025-081",
    "c1Title": "Varón 58 años | Diabetes Tipo 2 y NASH",
    "c1Sub": "120M células vivas autólogas infundidas",
    "c1Badge": "Reducción del 70% de medicación a las 12 semanas",
    "c2Tag": "CASO #D-2025-114",
    "c2Title": "Mujer 47 años | Pérdida de elasticidad dérmica",
    "c2Sub": "Micro-infusión 3D de fibroblastos y células vivas",
    "c2Badge": "Ecografía confirma +42% grosor dérmico",
    "c3Tag": "CASO #NK-2025-209",
    "c3Title": "Varón 62 años | Fatiga crónica e inmunodeficiencia",
    "c3Sub": "3.8 mil millones de células NK ultra-activadas",
    "c3Badge": "Actividad citotóxica 3.5 veces sobre la media"
  },
  "reservation": {
    "pill": "Reserva Privada VIP",
    "title": "Consulta Confidencial 1:1 VIP",
    "desc": "Toda la información se cifra bajo normas médicas de privacidad.",
    "nameLabel": "Nombre Completo",
    "namePlaceholder": "Nombre y apellidos",
    "phoneLabel": "Teléfono Móvil",
    "programLabel": "Programa de Interés",
    "programPlaceholder": "Seleccione su programa preferido",
    "dateLabel": "Fecha de Consulta Preferida",
    "timeLabel": "Horario Preferido",
    "notesLabel": "Historial Médico (Opcional)",
    "notesPlaceholder": "Diagnósticos previos, medicación o consultas.",
    "submitBtn": "Solicitar Consulta VIP 1:1 Privada"
  },
  "modal": {
    "authLabel": "Autorizado por MHLW Japón",
    "biomarkerHeader": "Biomarcadores Clínicos Principales",
    "protocolHeader": "Protocolo de Tratamiento Detallado",
    "reserveBtn": "Reservar Consulta para este Programa",
    "closeBtn": "Cerrar",
    "confirmTitle": "Solicitud VIP Registrada",
    "confirmSubtitle": "Un gestor médico se pondrá en contacto en 2 horas.",
    "confirmBadge": "RESERVA VIP CONFIRMADA",
    "doneBtn": "Finalizar"
  },
  "footer": {
    "brandSub": "En colaboración con Tenjin Holistic Beauty Clinic y AS Medical Support CPC",
    "privacy": "Política de Privacidad",
    "medicalLaw": "Aviso Legal Médico",
    "mhlwCheck": "Verificar Códigos MHLW",
    "rights": "© 2026 RaphaCell The Private. Todos los derechos reservados."
  }
},

  pt: {
  "langLabel": "Português",
  "nav": {
      authority: "Equipe Médica",
      technology: "Tecnologia Celular",
      programs: "Programas",
      globalLoop: "Circuito Global",
      clinicalCases: "Casos Clínicos",
      vipReservation: "Consulta VIP",
      mhlwBadge: "Aprovado Classe 2 MHLW Japão",
      ctaBtn: "Consulta Privada 1:1",
    },
  "hero": {
    "badge": "Clínica Tenjin Holistic Beauty — Certificación Oficial Clase 2 Ministerio de Salud de Japón",
    "title1": "Em apenas 4 horas, 96%+ de células vivas",
    "title2": "Medicina Regenerativa VVIP<br />Avalada por Máximas Autoridades",
    "desc": "Sin daños por congelación celular, células vivas al 96%+ aisladas mediante tecnología 3D no tejida de AS Medical Support CPC se administran el mismo día.<br class=\"hidden sm:inline\" />Bajo la dirección del Dr. Kim Eung-seok con el sistema Dual-Gate 1:1.",
    "primaryCta": "Consulta Privada 1:1 VIP",
    "secondaryCta": "Explorar 3 Programas Autorizados",
    "stat1Val": "96%+",
    "stat1Lbl": "Viabilidad Celular (3D Sin Congelar)",
    "stat2Val": "Clase 2",
    "stat2Lbl": "Aprobación Oficial MHLW Japón",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "Doble Filtrado Médico 1:1",
    "stat4Val": "AS Medical",
    "stat4Lbl": "Socio Biotecnológico CPC"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "Líderes Mundiales en Medicina Regenerativa",
    "desc": "Sinergia perfecta entre la evaluación previa 1:1 en Seúl y el procedimiento en Tenjin Clinic Japón.",
    "doc1Role": "Director de Evaluación Previa",
    "doc1Name": "Dr. Kim Eung-seok (M.D., Ph.D.)",
    "doc1Title": "Especialista en Medicina Interna · Presidente Sociedad Coreana de Terapia con Células Madre",
    "doc1Quote": "Creador del Sistema Global Dual-Gate 1:1",
    "doc2Role": "Clínica de Tratamiento en Japón",
    "doc2Name": "Tenjin Holistic Beauty Clinic",
    "doc2Title": "Fukuoka Tenjin · Licencia Clase 2 Ministerio de Salud Japón",
    "doc2Quote": "Infusión dirigida en 4 horas en entorno estéril",
    "doc3Role": "Socio Oficial CPC Bio",
    "doc3Name": "AS Medical Support CPC",
    "doc3Title": "Instalación de Procesamiento Celular Licenciada",
    "doc3Quote": "Patente: Extracción 3D de alta pureza sin DMSO",
    "dualGateTitle": "¿Qué es el Sistema Dual-Gate 1:1 del Dr. Kim Eung-seok?",
    "dualGateDesc": "Elimina procedimientos indiscriminados: Gate 1 analiza biomarcadores en Seúl y Gate 2 administra células vivas al 96%+ en Tenjin Clinic."
  },
  "technology": {
    "pill": "Tecnología CPC AS Medical",
    "title": "¿Por qué células vivas al 96%+ sin congelar?",
    "desc": "La extracción 3D no tejida elimina el estrés mecánico del centrifugado y el daño tóxico del crioprotector DMSO.",
    "feat1Title": "Extracción 3D en Matriz No Tejida",
    "feat1Desc": "Aislamiento suave de células madre pristinas sin rotura de membranas.",
    "feat2Title": "Viabilidad Certificada del 96%+",
    "feat2Desc": "Administración en 4 horas sin congelación a -196°C, preservando respiración mitocondrial.",
    "feat3Title": "3.8x Factores de Crecimiento Paracrinos",
    "feat3Desc": "Células vivas con alta capacidad de homing y secreción activa de VEGF, HGF e IGF-1."
  },
  "programs": {
    "pill": "Programas Aprobados MHLW",
    "title": "3 Terapias Regenerativas Oficialmente Autorizadas",
    "desc": "Consulte códigos oficiales de aprobación y biomarcadores clínicos verificables.",
    "cardDetailBtn": "Ver Detalles de Biomarcadores",
    "card1Code": "Aprobación PB7230009",
    "card1Type": "Medicina Regenerativa Clase 2",
    "card1Title": "Terapia Metabólica, Diabetes y Función Hepática",
    "card1Desc": "Revierte la resistencia a la insulina y regenera hepatocitos.",
    "card2Code": "Aprobación PB7200020",
    "card2Type": "Medicina Regenerativa Clase 3",
    "card2Title": "Rejuvenecimiento Dérmico con Células Madre",
    "card2Desc": "Reconstruye fibroblastos autólogos y matriz de colágeno 3D.",
    "card3Code": "Aprobación PB7230008",
    "card3Type": "Medicina Regenerativa Clase 3",
    "card3Title": "Inmunoterapia NK Ultra-Activada",
    "card3Desc": "Multiplica la citotoxicidad contra células anormales en 8.4 veces."
  },
  "globalLoop": {
    "pill": "Circuito VIP Global",
    "title": "Circuito Premium Seúl — Fukuoka Tenjin",
    "desc": "Acompañamiento médico integral desde la consulta en Seúl hasta el tratamiento en Japón.",
    "s1Tag": "PASO 01 (SEÚL)",
    "s1Title": "Consulta 1:1 con Dr. Kim",
    "s1Desc": "Evaluación de biomarcadores y elegibilidad médica.",
    "s2Tag": "PASO 02 (VIP TRANSIT)",
    "s2Title": "Fast-Track y Traslado VIP",
    "s2Desc": "Limusina privada y conserje médico bilingüe.",
    "s3Tag": "PASO 03 (TENJIN)",
    "s3Title": "Tratamiento en el Mismo Día",
    "s3Desc": "Infusión de células vivas al 96%+ en 4 horas.",
    "s4Tag": "PASO 04 (SEGUIMIENTO)",
    "s4Title": "Informes de Biomarcadores",
    "s4Desc": "Seguimiento clínico a 1, 3 y 6 meses."
  },
  "clinicalCases": {
    "pill": "Evidencia Clínica",
    "title": "Casos Clínicos Reales y Biomarcadores",
    "desc": "Pruebas médicas objetivas verificadas por análisis de sangre y tejidos.",
    "tab1": "Caso 1: Diabetes y Hígado",
    "tab2": "Caso 2: Rejuvenecimiento Facial",
    "tab3": "Caso 3: Inmunidad NK",
    "c1Tag": "CASO #M-2025-081",
    "c1Title": "Varón 58 años | Diabetes Tipo 2 y NASH",
    "c1Sub": "120M células vivas autólogas infundidas",
    "c1Badge": "Reducción del 70% de medicación a las 12 semanas",
    "c2Tag": "CASO #D-2025-114",
    "c2Title": "Mujer 47 años | Pérdida de elasticidad dérmica",
    "c2Sub": "Micro-infusión 3D de fibroblastos y células vivas",
    "c2Badge": "Ecografía confirma +42% grosor dérmico",
    "c3Tag": "CASO #NK-2025-209",
    "c3Title": "Varón 62 años | Fatiga crónica e inmunodeficiencia",
    "c3Sub": "3.8 mil millones de células NK ultra-activadas",
    "c3Badge": "Actividad citotóxica 3.5 veces sobre la media"
  },
  "reservation": {
    "pill": "Reserva Privada VIP",
    "title": "Consulta Confidencial 1:1 VIP",
    "desc": "Toda la información se cifra bajo normas médicas de privacidad.",
    "nameLabel": "Nombre Completo",
    "namePlaceholder": "Nombre y apellidos",
    "phoneLabel": "Teléfono Móvil",
    "programLabel": "Programa de Interés",
    "programPlaceholder": "Seleccione su programa preferido",
    "dateLabel": "Fecha de Consulta Preferida",
    "timeLabel": "Horario Preferido",
    "notesLabel": "Historial Médico (Opcional)",
    "notesPlaceholder": "Diagnósticos previos, medicación o consultas.",
    "submitBtn": "Solicitar Consulta VIP 1:1 Privada"
  },
  "modal": {
    "authLabel": "Autorizado por MHLW Japón",
    "biomarkerHeader": "Biomarcadores Clínicos Principales",
    "protocolHeader": "Protocolo de Tratamiento Detallado",
    "reserveBtn": "Reservar Consulta para este Programa",
    "closeBtn": "Cerrar",
    "confirmTitle": "Solicitud VIP Registrada",
    "confirmSubtitle": "Un gestor médico se pondrá en contacto en 2 horas.",
    "confirmBadge": "RESERVA VIP CONFIRMADA",
    "doneBtn": "Finalizar"
  },
  "footer": {
    "brandSub": "En colaboración con Tenjin Holistic Beauty Clinic y AS Medical Support CPC",
    "privacy": "Política de Privacidad",
    "medicalLaw": "Aviso Legal Médico",
    "mhlwCheck": "Verificar Códigos MHLW",
    "rights": "© 2026 RaphaCell The Private. Todos los derechos reservados."
  }
},

  it: {
  "langLabel": "Italiano",
  "nav": {
      authority: "Comitato Medico",
      technology: "Tecnologia Cellulare",
      programs: "Programmi",
      globalLoop: "Percorso VIP",
      clinicalCases: "Casi Clinici",
      vipReservation: "Consulenza VIP",
      mhlwBadge: "Autorizzato Classe 2 MHLW Giappone",
      ctaBtn: "Consulenza Privata 1:1",
    },
  "hero": {
    "badge": "Clínica Tenjin Holistic Beauty — Certificación Oficial Clase 2 Ministerio de Salud de Japón",
    "title1": "In sole 4 ore, 96%+ di cellule vive vitali",
    "title2": "Medicina Regenerativa VVIP<br />Avalada por Máximas Autoridades",
    "desc": "Sin daños por congelación celular, células vivas al 96%+ aisladas mediante tecnología 3D no tejida de AS Medical Support CPC se administran el mismo día.<br class=\"hidden sm:inline\" />Bajo la dirección del Dr. Kim Eung-seok con el sistema Dual-Gate 1:1.",
    "primaryCta": "Consulenza Privata 1:1 VIP",
    "secondaryCta": "Explorar 3 Programas Autorizados",
    "stat1Val": "96%+",
    "stat1Lbl": "Viabilidad Celular (3D Sin Congelar)",
    "stat2Val": "Clase 2",
    "stat2Lbl": "Aprobación Oficial MHLW Japón",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "Doble Filtrado Médico 1:1",
    "stat4Val": "AS Medical",
    "stat4Lbl": "Socio Biotecnológico CPC"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "Líderes Mundiales en Medicina Regenerativa",
    "desc": "Sinergia perfecta entre la evaluación previa 1:1 en Seúl y el procedimiento en Tenjin Clinic Japón.",
    "doc1Role": "Director de Evaluación Previa",
    "doc1Name": "Dr. Kim Eung-seok (M.D., Ph.D.)",
    "doc1Title": "Especialista en Medicina Interna · Presidente Sociedad Coreana de Terapia con Células Madre",
    "doc1Quote": "Creador del Sistema Global Dual-Gate 1:1",
    "doc2Role": "Clínica de Tratamiento en Japón",
    "doc2Name": "Tenjin Holistic Beauty Clinic",
    "doc2Title": "Fukuoka Tenjin · Licencia Clase 2 Ministerio de Salud Japón",
    "doc2Quote": "Infusión dirigida en 4 horas en entorno estéril",
    "doc3Role": "Socio Oficial CPC Bio",
    "doc3Name": "AS Medical Support CPC",
    "doc3Title": "Instalación de Procesamiento Celular Licenciada",
    "doc3Quote": "Patente: Extracción 3D de alta pureza sin DMSO",
    "dualGateTitle": "¿Qué es el Sistema Dual-Gate 1:1 del Dr. Kim Eung-seok?",
    "dualGateDesc": "Elimina procedimientos indiscriminados: Gate 1 analiza biomarcadores en Seúl y Gate 2 administra células vivas al 96%+ en Tenjin Clinic."
  },
  "technology": {
    "pill": "Tecnología CPC AS Medical",
    "title": "¿Por qué células vivas al 96%+ sin congelar?",
    "desc": "La extracción 3D no tejida elimina el estrés mecánico del centrifugado y el daño tóxico del crioprotector DMSO.",
    "feat1Title": "Extracción 3D en Matriz No Tejida",
    "feat1Desc": "Aislamiento suave de células madre pristinas sin rotura de membranas.",
    "feat2Title": "Viabilidad Certificada del 96%+",
    "feat2Desc": "Administración en 4 horas sin congelación a -196°C, preservando respiración mitocondrial.",
    "feat3Title": "3.8x Factores de Crecimiento Paracrinos",
    "feat3Desc": "Células vivas con alta capacidad de homing y secreción activa de VEGF, HGF e IGF-1."
  },
  "programs": {
    "pill": "Programas Aprobados MHLW",
    "title": "3 Terapias Regenerativas Oficialmente Autorizadas",
    "desc": "Consulte códigos oficiales de aprobación y biomarcadores clínicos verificables.",
    "cardDetailBtn": "Ver Detalles de Biomarcadores",
    "card1Code": "Aprobación PB7230009",
    "card1Type": "Medicina Regenerativa Clase 2",
    "card1Title": "Terapia Metabólica, Diabetes y Función Hepática",
    "card1Desc": "Revierte la resistencia a la insulina y regenera hepatocitos.",
    "card2Code": "Aprobación PB7200020",
    "card2Type": "Medicina Regenerativa Clase 3",
    "card2Title": "Rejuvenecimiento Dérmico con Células Madre",
    "card2Desc": "Reconstruye fibroblastos autólogos y matriz de colágeno 3D.",
    "card3Code": "Aprobación PB7230008",
    "card3Type": "Medicina Regenerativa Clase 3",
    "card3Title": "Inmunoterapia NK Ultra-Activada",
    "card3Desc": "Multiplica la citotoxicidad contra células anormales en 8.4 veces."
  },
  "globalLoop": {
    "pill": "Circuito VIP Global",
    "title": "Circuito Premium Seúl — Fukuoka Tenjin",
    "desc": "Acompañamiento médico integral desde la consulta en Seúl hasta el tratamiento en Japón.",
    "s1Tag": "PASO 01 (SEÚL)",
    "s1Title": "Consulta 1:1 con Dr. Kim",
    "s1Desc": "Evaluación de biomarcadores y elegibilidad médica.",
    "s2Tag": "PASO 02 (VIP TRANSIT)",
    "s2Title": "Fast-Track y Traslado VIP",
    "s2Desc": "Limusina privada y conserje médico bilingüe.",
    "s3Tag": "PASO 03 (TENJIN)",
    "s3Title": "Tratamiento en el Mismo Día",
    "s3Desc": "Infusión de células vivas al 96%+ en 4 horas.",
    "s4Tag": "PASO 04 (SEGUIMIENTO)",
    "s4Title": "Informes de Biomarcadores",
    "s4Desc": "Seguimiento clínico a 1, 3 y 6 meses."
  },
  "clinicalCases": {
    "pill": "Evidencia Clínica",
    "title": "Casos Clínicos Reales y Biomarcadores",
    "desc": "Pruebas médicas objetivas verificadas por análisis de sangre y tejidos.",
    "tab1": "Caso 1: Diabetes y Hígado",
    "tab2": "Caso 2: Rejuvenecimiento Facial",
    "tab3": "Caso 3: Inmunidad NK",
    "c1Tag": "CASO #M-2025-081",
    "c1Title": "Varón 58 años | Diabetes Tipo 2 y NASH",
    "c1Sub": "120M células vivas autólogas infundidas",
    "c1Badge": "Reducción del 70% de medicación a las 12 semanas",
    "c2Tag": "CASO #D-2025-114",
    "c2Title": "Mujer 47 años | Pérdida de elasticidad dérmica",
    "c2Sub": "Micro-infusión 3D de fibroblastos y células vivas",
    "c2Badge": "Ecografía confirma +42% grosor dérmico",
    "c3Tag": "CASO #NK-2025-209",
    "c3Title": "Varón 62 años | Fatiga crónica e inmunodeficiencia",
    "c3Sub": "3.8 mil millones de células NK ultra-activadas",
    "c3Badge": "Actividad citotóxica 3.5 veces sobre la media"
  },
  "reservation": {
    "pill": "Reserva Privada VIP",
    "title": "Consulta Confidencial 1:1 VIP",
    "desc": "Toda la información se cifra bajo normas médicas de privacidad.",
    "nameLabel": "Nombre Completo",
    "namePlaceholder": "Nombre y apellidos",
    "phoneLabel": "Teléfono Móvil",
    "programLabel": "Programa de Interés",
    "programPlaceholder": "Seleccione su programa preferido",
    "dateLabel": "Fecha de Consulta Preferida",
    "timeLabel": "Horario Preferido",
    "notesLabel": "Historial Médico (Opcional)",
    "notesPlaceholder": "Diagnósticos previos, medicación o consultas.",
    "submitBtn": "Solicitar Consulta VIP 1:1 Privada"
  },
  "modal": {
    "authLabel": "Autorizado por MHLW Japón",
    "biomarkerHeader": "Biomarcadores Clínicos Principales",
    "protocolHeader": "Protocolo de Tratamiento Detallado",
    "reserveBtn": "Reservar Consulta para este Programa",
    "closeBtn": "Cerrar",
    "confirmTitle": "Solicitud VIP Registrada",
    "confirmSubtitle": "Un gestor médico se pondrá en contacto en 2 horas.",
    "confirmBadge": "RESERVA VIP CONFIRMADA",
    "doneBtn": "Finalizar"
  },
  "footer": {
    "brandSub": "En colaboración con Tenjin Holistic Beauty Clinic y AS Medical Support CPC",
    "privacy": "Política de Privacidad",
    "medicalLaw": "Aviso Legal Médico",
    "mhlwCheck": "Verificar Códigos MHLW",
    "rights": "© 2026 RaphaCell The Private. Todos los derechos reservados."
  }
},

  hi: {
  "langLabel": "हिन्दी",
  "nav": {
      authority: "चिकित्सा दल",
      technology: "सेल तकनीक",
      programs: "उपचार कार्यक्रम",
      globalLoop: "ग्लोबल लूप",
      clinicalCases: "क्लिनिकल मामले",
      vipReservation: "वीआईपी परामर्श",
      mhlwBadge: "जापान एमएचएलडब्ल्यू क्लास 2 प्रमाणित",
      ctaBtn: "1:1 वीआईपी परामर्श",
    },
  "hero": {
    "badge": "Clínica Tenjin Holistic Beauty — Certificación Oficial Clase 2 Ministerio de Salud de Japón",
    "title1": "मात्र 4 घंटों में, 96%+ सक्रिय जीवित कोशिकाएं",
    "title2": "Medicina Regenerativa VVIP<br />Avalada por Máximas Autoridades",
    "desc": "Sin daños por congelación celular, células vivas al 96%+ aisladas mediante tecnología 3D no tejida de AS Medical Support CPC se administran el mismo día.<br class=\"hidden sm:inline\" />Bajo la dirección del Dr. Kim Eung-seok con el sistema Dual-Gate 1:1.",
    "primaryCta": "निजी 1:1 वीआईपी परामर्श",
    "secondaryCta": "Explorar 3 Programas Autorizados",
    "stat1Val": "96%+",
    "stat1Lbl": "Viabilidad Celular (3D Sin Congelar)",
    "stat2Val": "Clase 2",
    "stat2Lbl": "Aprobación Oficial MHLW Japón",
    "stat3Val": "Dual-Gate",
    "stat3Lbl": "Doble Filtrado Médico 1:1",
    "stat4Val": "AS Medical",
    "stat4Lbl": "Socio Biotecnológico CPC"
  },
  "authority": {
    "pill": "Academic & Clinical Authority",
    "title": "Líderes Mundiales en Medicina Regenerativa",
    "desc": "Sinergia perfecta entre la evaluación previa 1:1 en Seúl y el procedimiento en Tenjin Clinic Japón.",
    "doc1Role": "Director de Evaluación Previa",
    "doc1Name": "Dr. Kim Eung-seok (M.D., Ph.D.)",
    "doc1Title": "Especialista en Medicina Interna · Presidente Sociedad Coreana de Terapia con Células Madre",
    "doc1Quote": "Creador del Sistema Global Dual-Gate 1:1",
    "doc2Role": "Clínica de Tratamiento en Japón",
    "doc2Name": "Tenjin Holistic Beauty Clinic",
    "doc2Title": "Fukuoka Tenjin · Licencia Clase 2 Ministerio de Salud Japón",
    "doc2Quote": "Infusión dirigida en 4 horas en entorno estéril",
    "doc3Role": "Socio Oficial CPC Bio",
    "doc3Name": "AS Medical Support CPC",
    "doc3Title": "Instalación de Procesamiento Celular Licenciada",
    "doc3Quote": "Patente: Extracción 3D de alta pureza sin DMSO",
    "dualGateTitle": "¿Qué es el Sistema Dual-Gate 1:1 del Dr. Kim Eung-seok?",
    "dualGateDesc": "Elimina procedimientos indiscriminados: Gate 1 analiza biomarcadores en Seúl y Gate 2 administra células vivas al 96%+ en Tenjin Clinic."
  },
  "technology": {
    "pill": "Tecnología CPC AS Medical",
    "title": "¿Por qué células vivas al 96%+ sin congelar?",
    "desc": "La extracción 3D no tejida elimina el estrés mecánico del centrifugado y el daño tóxico del crioprotector DMSO.",
    "feat1Title": "Extracción 3D en Matriz No Tejida",
    "feat1Desc": "Aislamiento suave de células madre pristinas sin rotura de membranas.",
    "feat2Title": "Viabilidad Certificada del 96%+",
    "feat2Desc": "Administración en 4 horas sin congelación a -196°C, preservando respiración mitocondrial.",
    "feat3Title": "3.8x Factores de Crecimiento Paracrinos",
    "feat3Desc": "Células vivas con alta capacidad de homing y secreción activa de VEGF, HGF e IGF-1."
  },
  "programs": {
    "pill": "Programas Aprobados MHLW",
    "title": "3 Terapias Regenerativas Oficialmente Autorizadas",
    "desc": "Consulte códigos oficiales de aprobación y biomarcadores clínicos verificables.",
    "cardDetailBtn": "Ver Detalles de Biomarcadores",
    "card1Code": "Aprobación PB7230009",
    "card1Type": "Medicina Regenerativa Clase 2",
    "card1Title": "Terapia Metabólica, Diabetes y Función Hepática",
    "card1Desc": "Revierte la resistencia a la insulina y regenera hepatocitos.",
    "card2Code": "Aprobación PB7200020",
    "card2Type": "Medicina Regenerativa Clase 3",
    "card2Title": "Rejuvenecimiento Dérmico con Células Madre",
    "card2Desc": "Reconstruye fibroblastos autólogos y matriz de colágeno 3D.",
    "card3Code": "Aprobación PB7230008",
    "card3Type": "Medicina Regenerativa Clase 3",
    "card3Title": "Inmunoterapia NK Ultra-Activada",
    "card3Desc": "Multiplica la citotoxicidad contra células anormales en 8.4 veces."
  },
  "globalLoop": {
    "pill": "Circuito VIP Global",
    "title": "Circuito Premium Seúl — Fukuoka Tenjin",
    "desc": "Acompañamiento médico integral desde la consulta en Seúl hasta el tratamiento en Japón.",
    "s1Tag": "PASO 01 (SEÚL)",
    "s1Title": "Consulta 1:1 con Dr. Kim",
    "s1Desc": "Evaluación de biomarcadores y elegibilidad médica.",
    "s2Tag": "PASO 02 (VIP TRANSIT)",
    "s2Title": "Fast-Track y Traslado VIP",
    "s2Desc": "Limusina privada y conserje médico bilingüe.",
    "s3Tag": "PASO 03 (TENJIN)",
    "s3Title": "Tratamiento en el Mismo Día",
    "s3Desc": "Infusión de células vivas al 96%+ en 4 horas.",
    "s4Tag": "PASO 04 (SEGUIMIENTO)",
    "s4Title": "Informes de Biomarcadores",
    "s4Desc": "Seguimiento clínico a 1, 3 y 6 meses."
  },
  "clinicalCases": {
    "pill": "Evidencia Clínica",
    "title": "Casos Clínicos Reales y Biomarcadores",
    "desc": "Pruebas médicas objetivas verificadas por análisis de sangre y tejidos.",
    "tab1": "Caso 1: Diabetes y Hígado",
    "tab2": "Caso 2: Rejuvenecimiento Facial",
    "tab3": "Caso 3: Inmunidad NK",
    "c1Tag": "CASO #M-2025-081",
    "c1Title": "Varón 58 años | Diabetes Tipo 2 y NASH",
    "c1Sub": "120M células vivas autólogas infundidas",
    "c1Badge": "Reducción del 70% de medicación a las 12 semanas",
    "c2Tag": "CASO #D-2025-114",
    "c2Title": "Mujer 47 años | Pérdida de elasticidad dérmica",
    "c2Sub": "Micro-infusión 3D de fibroblastos y células vivas",
    "c2Badge": "Ecografía confirma +42% grosor dérmico",
    "c3Tag": "CASO #NK-2025-209",
    "c3Title": "Varón 62 años | Fatiga crónica e inmunodeficiencia",
    "c3Sub": "3.8 mil millones de células NK ultra-activadas",
    "c3Badge": "Actividad citotóxica 3.5 veces sobre la media"
  },
  "reservation": {
    "pill": "Reserva Privada VIP",
    "title": "Consulta Confidencial 1:1 VIP",
    "desc": "Toda la información se cifra bajo normas médicas de privacidad.",
    "nameLabel": "Nombre Completo",
    "namePlaceholder": "Nombre y apellidos",
    "phoneLabel": "Teléfono Móvil",
    "programLabel": "Programa de Interés",
    "programPlaceholder": "Seleccione su programa preferido",
    "dateLabel": "Fecha de Consulta Preferida",
    "timeLabel": "Horario Preferido",
    "notesLabel": "Historial Médico (Opcional)",
    "notesPlaceholder": "Diagnósticos previos, medicación o consultas.",
    "submitBtn": "Solicitar Consulta VIP 1:1 Privada"
  },
  "modal": {
    "authLabel": "Autorizado por MHLW Japón",
    "biomarkerHeader": "Biomarcadores Clínicos Principales",
    "protocolHeader": "Protocolo de Tratamiento Detallado",
    "reserveBtn": "Reservar Consulta para este Programa",
    "closeBtn": "Cerrar",
    "confirmTitle": "Solicitud VIP Registrada",
    "confirmSubtitle": "Un gestor médico se pondrá en contacto en 2 horas.",
    "confirmBadge": "RESERVA VIP CONFIRMADA",
    "doneBtn": "Finalizar"
  },
  "footer": {
    "brandSub": "En colaboración con Tenjin Holistic Beauty Clinic y AS Medical Support CPC",
    "privacy": "Política de Privacidad",
    "medicalLaw": "Aviso Legal Médico",
    "mhlwCheck": "Verificar Códigos MHLW",
    "rights": "© 2026 RaphaCell The Private. Todos los derechos reservados."
  }
}
};

// Program Data with multilingual support
const MULTI_PROGRAM_DATA = {
  ko: {
    metabolic: {
      code: "PB7230009 / PB7200020 / PB7230008",
      type: "일본 후생노동성 제2종 재생의료 제공계획 신고·수리",
      title: "자가지방 배양줄기세포: 당뇨병 · 간장애 · 만성통증",
      subtitle: "Autologous Cultured ADSC: Diabetes (PB7230009) · Hepatic (PB7200020) · Pain (PB7230008) — AS메디컬서포트 배양",
      biomarkers: [
        { name: "HbA1c (당화혈색소, 당뇨병 PB7230009)", value: "8.8% → 6.1% (평균 -2.7%p 강하)" },
        { name: "AST / ALT (간 효소 수치, 간장애 PB7200020)", value: "78/84 → 24/22 U/L (완전 정상화)" },
        { name: "HOMA-IR (인슐린 저항성)", value: "3.8 → 1.9 (48% 대폭 개선)" },
        { name: "만성통증 VAS 통증 척도 (PB7230008)", value: "8.4 → 2.1 (75% 현저한 통증 감소)" }
      ],
      protocols: [
        "텐진HBC 역할: 1회차 내원 시 사전 진단 및 국소마취 하에 소량의 피하지방 조직 안전 채취 후 당일 귀국",
        "AS메디컬서포트 역할: 전문 CPC 무균 클린룸에서 약 6주간 안전하고 엄격하게 자가지방 줄기세포 고순도 배양",
        "텐진HBC 역할: 2회차 이후 내원 시 96%이상 신선 생세포 정맥 점적(IV) 투여 및 VVIP 회복 케어",
        "치료 흐름: 지방 채취(1회차 내원) → 약 6주 배양 → 정맥 점적(2회차 이후 내원), 일본 방문은 최소 2회"
      ]
    },
    diabetes: {
      code: "PB7230009",
      type: "일본 후생노동성 제2종 재생의료 제공계획 신고·수리",
      title: "자가지방 배양줄기세포: 당뇨병 재생 프로그램",
      subtitle: "Autologous Cultured ADSC for Diabetes (MHLW PB7230009) — AS메디컬서포트 배양",
      biomarkers: [
        { name: "HbA1c (당화혈색소)", value: "8.8% → 6.1% (평균 -2.7%p 강하)" },
        { name: "HOMA-IR (인슐린 저항성)", value: "3.8 → 1.9 (48% 대폭 개선)" },
        { name: "공복 혈당 (Fasting Glucose)", value: "168 mg/dL → 104 mg/dL" },
        { name: "C-Peptide (췌도 분비능)", value: "0.8 → 1.9 ng/mL (정상 범위 도달)" }
      ],
      protocols: [
        "텐진HBC에서 1회차 피하지방 채취 후 귀국 (소요시간 1~2시간)",
        "AS메디컬서포트 무균 CPC 시설에서 약 6주간 고순도 배양",
        "텐진HBC 2회차 내원 시 정맥 점적 투여 (일본 방문 최소 2회)",
        "췌장 베타세포 보호 및 전신 인슐린 감수성 회복 유도"
      ]
    },
    liver: {
      code: "PB7200020",
      type: "일본 후생노동성 제2종 재생의료 제공계획 신고·수리",
      title: "자가지방 배양줄기세포: 간장애(간경변·지방간) 재생 프로그램",
      subtitle: "Autologous Cultured ADSC for Hepatic Disorder (MHLW PB7200020) — AS메디컬서포트 배양",
      biomarkers: [
        { name: "AST (간 효소 수치)", value: "78 → 24 U/L (정상화)" },
        { name: "ALT (간 손상 지표)", value: "84 → 22 U/L (정상화)" },
        { name: "γ-GTP (간담도 지표)", value: "142 → 38 U/L (73% 개선)" },
        { name: "간 섬유화 지표 (FibroScan)", value: "F3 → F1 단계 완화" }
      ],
      protocols: [
        "텐진HBC에서 1회차 피하지방 채취 후 귀국",
        "AS메디컬서포트 CPC에서 약 6주간 안전 고순도 배양",
        "텐진HBC 2회차 내원 시 정맥 점적 투여 (일본 방문 최소 2회)",
        "간세포 재생 촉진 및 간 미세혈관 환경 정상화"
      ]
    },
    pain: {
      code: "PB7230008",
      type: "일본 후생노동성 제2종 재생의료 제공계획 신고·수리",
      title: "자가지방 배양줄기세포: 만성통증(관절·척추) 재생 프로그램",
      subtitle: "Autologous Cultured ADSC for Chronic Pain (MHLW PB7230008) — AS메디컬서포트 배양",
      biomarkers: [
        { name: "VAS 통증 척도", value: "8.4 → 2.1 (75% 현저한 통증 감소)" },
        { name: "초음파 관절강 연골 두께", value: "+1.8mm 재생 및 활액 환경 개선" },
        { name: "hs-CRP (체내 만성 염증도)", value: "4.2 → 0.6 mg/L (정상 범위 도달)" },
        { name: "관절 가동 범위 (ROM)", value: "+45° 향상 (일상 생활 복귀)" }
      ],
      protocols: [
        "텐진HBC에서 1회차 피하지방 채취 후 귀국",
        "AS메디컬서포트 CPC에서 약 6주간 안전 고순도 배양",
        "텐진HBC 2회차 내원 시 정맥 점적 및 필요시 관절 타겟 투여 (방일 최소 2회)",
        "강력한 항염증 및 신경·연골 조직 자가 치유 촉진"
      ]
    },
    dermal: {
      code: "PB7210002",
      type: "일본 후생노동성 제2종 재생의료 제공계획 신고·수리",
      title: "피부 재생 (자가진피 섬유아세포 이식요법)",
      subtitle: "Autologous Dermal Fibroblast Skin Regeneration (MHLW PB7210002) — 셀뱅크(CellBank) 배양",
      biomarkers: [
        { name: "VAS 탄력 만족도 지표", value: "9.4 / 10.0 점 (최상위 만족도)" },
        { name: "초음파 진피 치밀도", value: "+340% 증가 (콜라겐 망상층 복원)" },
        { name: "경피 수분 손실도 (TEWL)", value: "62% 대폭 개선 (장벽 재건)" },
        { name: "피부 미세 주름 깊이", value: "평균 -43.5% 축소" }
      ],
      protocols: [
        "텐진HBC에서 귀 뒤 미세 피부 조직 채취 및 1:1 진료",
        "셀뱅크(CellBank) 도쿄 바이오 클린룸에서 10,000배 고배율 증식 배양",
        "텐진HBC 안면 진피 전층에 미세 타겟팅 3D 마이크로 주입 기술 적용",
        "콜라겐 Type I, III, VII 3중 합성 유도 및 피부 리버스에이징"
      ]
    },
    nk: {
      code: "PC7220013",
      type: "일본 후생노동성 제3종 재생의료 제공계획 신고·수리",
      title: "자가 NK 암 면역세포 치료",
      subtitle: "Ultra-Activated Autologous NK Cell Immunotherapy (MHLW PC7220013) — 메디넷(MEDINET) 배양",
      biomarkers: [
        { name: "NK 세포 활성도 (NK Activity)", value: "210 → 1,850 pg/mL (8.8배 초고활성)" },
        { name: "IFN-γ (인터페론 감마) 분비", value: "7.2배 폭발적 증가" },
        { name: "CD56+ CD16+ 발현 순도", value: "98.1% (고순도 표적 살상능)" },
        { name: "변이 및 비정상세포 살상능", value: "기존 대비 8.4배 증강" }
      ],
      protocols: [
        "텐진HBC에서 환자 자가 말초혈액 채혈 및 사전 진단",
        "메디넷(MEDINET) 첨단 CPF 시설에서 2주간 20억~50억 개 고순도 대량 증식",
        "텐진HBC에서 전신 림프순환 정맥 투여",
        "미세 변이세포 및 잔존 암세포 즉각 탐색·사멸 유도"
      ]
    }
  },
  ja: {
    metabolic: {
      code: 'PB7230009',
      type: '日本厚生労働省 第2種再生医療提供計画 届出・受理',
      title: '代謝疾患 糖尿病・肝機能再生ソリューション',
      subtitle: 'Autologous Mesenchymal Stem Cell Therapy for Metabolic & Hepatic Regeneration',
      biomarkers: [
        { name: 'HbA1c (糖化ヘモグロビン)', value: '8.8% → 6.1% (平均 -2.7%p 低下)' },
        { name: 'AST / ALT (肝機能数値)', value: '78/84 → 24/22 U/L (完全正常化)' },
        { name: 'HOMA-IR (インスリン抵抗性)', value: '3.8 → 1.9 (48% 大幅改善)' },
        { name: '空腹時血糖 (Fasting Glucose)', value: '168 mg/dL → 104 mg/dL' }
      ],
      protocols: [
        'AS Medical Support CPC 高度抽出法により新鮮未分化幹細胞(SVF)1億個以上を分離',
        '4時間以内、無凍結状態で天神クリニックにて標的静脈投与（ホーミング効果最大化）',
        '膵臓ベータ細胞インスリン分泌能回復および肝細胞再生促進パラクライン因子放出',
        '金応錫会長専任: 1回集中投与後、1・3・6ヶ月のバイオマーカー追跡診断'
      ]
    },
    dermal: {
        code: 'PB7210002',
      type: '日本厚生労働省 第3種再生医療提供計画 届出・受理',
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
        code: 'PC7220013',
      type: '日本厚生労働省 第3種再生医療提供計画 届出・受理',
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
        code: 'PB7210002',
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
        code: 'PC7220013',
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
  },

  vi: {
    metabolic: {
      code: 'PB7230009',
      type: 'Bộ Y tế Nhật Bản (MHLW) Phê duyệt Kế hoạch Y học Tái tạo Loại 2',
      title: 'Giải pháp Tái tạo Chuyển hóa Tiểu đường & Gan',
      subtitle: 'Autologous Mesenchymal Stem Cell Therapy for Metabolic & Hepatic Regeneration',
      biomarkers: [
        { name: 'HbA1c (Đường huyết đo lường)', value: '8,8% → 6,1% (Giảm trung bình -2,7%p)' },
        { name: 'AST / ALT (Chỉ số Men gan)', value: '78/84 → 24/22 U/L (Bình thường hóa hoàn toàn)' },
        { name: 'HOMA-IR (Đề kháng Insulin)', value: '3,8 → 1,9 (Cải thiện đáng kể 48%)' },
        { name: 'Đường huyết lúc đói (Fasting Glucose)', value: '168 mg/dL → 104 mg/dL' }
      ],
      protocols: [
        'Tách chiết hơn 100 triệu tế bào gốc sống chưa biệt hóa (SVF) tươi bằng phương pháp tiên tiến của AS Medical CPC',
        'Truyền tĩnh mạch trúng đích trong vòng 4 giờ ở trạng thái tươi không đông lạnh tại Tenjin Clinic (Tối đa hóa Homing Effect)',
        'Khôi phục khả năng tiết insulin của tế bào beta tụy và giải phóng yếu tố cận tiết (paracrine) tái sinh tế bào gan',
        'Đích thân TS.BS Kim Eung-seok giám sát: 1 liệu trình chuyên sâu và tái khám theo dõi chỉ số sinh học sau 1, 3, 6 tháng'
      ]
    },
    dermal: {
        code: 'PB7210002',
      type: 'Bộ Y tế Nhật Bản (MHLW) Phê duyệt Kế hoạch Y học Tái tạo Loại 3',
      title: 'Tế bào gốc Trung bì & Trẻ hóa Da Chuyên sâu',
      subtitle: 'Autologous Dermal Fibroblast & Stem Cell 3D Skin Matrix Regeneration',
      biomarkers: [
        { name: 'Chỉ số Hài lòng Đàn hồi VAS', value: '9,4 / 10,0 điểm (Mức độ hài lòng cao nhất)' },
        { name: 'Mật độ Trung bì qua Siêu âm', value: 'Tăng +340% (Tái tạo mạng lưới Collagen)' },
        { name: 'Mất nước qua Biểu bì (TEWL)', value: 'Cải thiện 62% (Tái thiết hàng rào da)' },
        { name: 'Độ sâu Nếp nhăn Nhỏ', value: 'Giảm trung bình -43,5%' }
      ],
      protocols: [
        'Chiết tách chọn lọc nguyên bào sợi và tế bào gốc hoạt tính cao từ mô trung bì sau tai',
        'Phác đồ nuôi cấy vô trùng kích hoạt tổng hợp bộ ba Collagen Type I, III và VII',
        'Công nghệ vi tiêm 3D đa tầng vi điểm phủ đều toàn bộ các lớp trung bì khuôn mặt',
        'Liệu trình khuyến nghị: Chu kỳ cao cấp 3 buổi (Tái sinh trung bì da bán vĩnh viễn)'
      ]
    },
    nk: {
        code: 'PC7220013',
      type: 'Bộ Y tế Nhật Bản (MHLW) Phê duyệt Kế hoạch Y học Tái tạo Loại 3',
      title: 'Liệu pháp Miễn dịch Tế bào NK Tự thân Siêu hoạt hóa',
      subtitle: 'Ultra-Activated Autologous NK Cell Immunotherapy & Systemic Boosting',
      biomarkers: [
        { name: 'Hoạt tính Tế bào NK (NK Activity)', value: '210 → 1.850 pg/mL (Siêu hoạt hóa 8,8 lần)' },
        { name: 'Lượng tiết IFN-γ (Interferon Gamma)', value: 'Tăng vọt 7,2 lần' },
        { name: 'Độ tinh khiết CD56+ CD16+', value: '98,1% (Khả năng tiêu diệt tế bào đích độ tinh khiết cao)' },
        { name: 'Tiêu diệt Tế bào Biến dị & Bất thường', value: 'Tăng cường 8,4 lần so với thông thường' }
      ],
      protocols: [
        'Lấy 50cc máu ngoại vi tự thân và nuôi cấy tăng sinh trong 2 tuần tại phòng sạch AS Medical CPC',
        'Nhân số lượng tế bào lên gấp hơn 1.000 lần, đạt 2 đến 5 tỷ tế bào NK siêu hoạt hóa chỉ sau 2 tuần',
        'Sau khi truyền tĩnh mạch, tế bào tuần hoàn theo hệ bạch huyết toàn thân để rà soát và tiêu diệt tế bào đột biến',
        'Liệu trình khuyến nghị: 1 chu kỳ gồm 3 đến 6 buổi tăng cường miễn dịch chuyên sâu'
      ]
    }
  },

  id: {
    metabolic: {
      code: 'PB7230009',
      type: 'Izin Rencana Kedokteran Regeneratif Kelas 2 Kementerian Kesehatan Jepang (MHLW)',
      title: 'Solusi Regenerasi Penyakit Metabolik Diabetes & Fungsi Hati',
      subtitle: 'Autologous Mesenchymal Stem Cell Therapy for Metabolic & Hepatic Regeneration',
      biomarkers: [
        { name: 'HbA1c (Hemoglobin Terglikasi)', value: '8,8% → 6,1% (Penurunan rata-rata -2,7%p)' },
        { name: 'AST / ALT (Enzim Hati)', value: '78/84 → 24/22 U/L (Normalisasi penuh)' },
        { name: 'HOMA-IR (Resistensi Insulin)', value: '3,8 → 1,9 (Perbaikan signifikan 48%)' },
        { name: 'Gula Darah Puasa (Fasting Glucose)', value: '168 mg/dL → 104 mg/dL' }
      ],
      protocols: [
        'Pemisahan lebih dari 100 juta sel punca hidup segar (SVF) melalui metode mutakhir AS Medical CPC',
        'Infus intravena terarah dalam waktu 4 jam dalam kondisi segar tanpa pembekuan di Tenjin Clinic (Homing Effect maksimal)',
        'Memulihkan sekresi insulin sel beta pankreas dan melepaskan faktor parakrin untuk regenerasi hepatosit',
        'Dipimpin langsung oleh Dr. Kim Eung-seok: 1 kali terapi intensif & pemantauan biomarker pada 1, 3, dan 6 bulan'
      ]
    },
    dermal: {
        code: 'PB7210002',
      type: 'Izin Rencana Kedokteran Regeneratif Kelas 3 Kementerian Kesehatan Jepang (MHLW)',
      title: 'Sel Punca Dermal & Anti-Penuaan Kulit',
      subtitle: 'Autologous Dermal Fibroblast & Stem Cell 3D Skin Matrix Regeneration',
      biomarkers: [
        { name: 'Skor Kepuasan Elastisitas VAS', value: '9,4 / 10,0 (Tingkat kepuasan tertinggi)' },
        { name: 'Kepadatan Dermis Ultrasonografi', value: 'Meningkat +340% (Matriks kolagen pulih)' },
        { name: 'Transepidermal Water Loss (TEWL)', value: 'Perbaikan signifikan 62% (Sawar kulit terbangun)' },
        { name: 'Kedalaman Kerutan Halus', value: 'Pengurangan rata-rata -43,5%' }
      ],
      protocols: [
        'Pemisahan selektif fibroblas dan sel punca aktif tinggi dari jaringan dermis belakang telinga',
        'Protokol kultur aseptik yang menginduksi sintesis rangkap tiga Kolagen Tipe I, III, dan VII',
        'Aplikasi teknologi mikro-injeksi 3D presisi tinggi ke seluruh lapisan dermis wajah',
        'Siklus yang disarankan: 3 sesi seri premium (Regenerasi dermis semi-permanen)'
      ]
    },
    nk: {
        code: 'PC7220013',
      type: 'Izin Rencana Kedokteran Regeneratif Kelas 3 Kementerian Kesehatan Jepang (MHLW)',
      title: 'Terapi Imun Sel NK Autologus Super-Aktif',
      subtitle: 'Ultra-Activated Autologous NK Cell Immunotherapy & Systemic Boosting',
      biomarkers: [
        { name: 'Aktivitas Sel NK (NK Activity)', value: '210 → 1.850 pg/mL (Super-aktif 8,8x)' },
        { name: 'Sekresi IFN-γ (Interferon Gamma)', value: 'Lonjakan eksponensial 7,2x lipat' },
        { name: 'Kemurnian Ekspresi CD56+ CD16+', value: '98,1% (Daya bunuh target kemurnian tinggi)' },
        { name: 'Sitotoksisitas Sel Mutan & Abnormal', value: 'Daya bunuh meningkat 8,4 kali lipat' }
      ],
      protocols: [
        'Pengambilan 50cc darah perifer autologus & perbanyakan 2 minggu di ruang bersih steril AS Medical CPC',
        'Proliferasi masif 1.000x lipat menjadi 2–5 miliar sel NK super-aktif hanya dalam 2 minggu',
        'Saat diinfuskan, beredar melalui sistem limfatik tubuh untuk mendeteksi dan memusnahkan sel abnormal',
        'Siklus yang disarankan: 1 siklus berisi 3–6 sesi penguatan imun intensif'
      ]
    }
  },

  zh: {
  "metabolic": {
    "code": "PB7230009",
    "type": "日本厚生劳动省第2类再生医疗计划官方许可",
    "title": "代谢疾病 · 糖尿病与肝功能再生方案",
    "subtitle": "Autologous Mesenchymal Stem Cell Therapy for Metabolic & Hepatic Regeneration",
    "biomarkers": [
      {
        "name": "糖化血红蛋白 (HbA1c)",
        "value": "8.8% → 6.1% (平均降低 -2.7%p)"
      },
      {
        "name": "AST / ALT (肝酶指标)",
        "value": "78/84 → 24/22 U/L (全项完全恢复正常)"
      },
      {
        "name": "HOMA-IR (胰岛素抵抗指数)",
        "value": "3.8 → 1.9 (改善显著达 48%)"
      },
      {
        "name": "空腹血糖",
        "value": "168 mg/dL → 104 mg/dL"
      }
    ],
    "protocols": [
      "采用专利 3D 技术分离提取 1亿个以上未分化高纯度鲜活原生干细胞 (SVF)",
      "日本天神诊所 4小时内无冷冻靶向静脉回输 (归巢修复效应最大化)",
      "显著修复胰岛 β 细胞分泌能力，并大量释放促进肝细胞再生核心细胞因子",
      "大韩干细胞治疗学会会长金应锡亲诊：术后第 1、3、6个月跟踪复查评估"
    ]
  },
  "dermal": {
    "code": "PB7210002",
    "type": "日本厚生劳动省第3类再生医疗计划官方许可",
    "title": "真皮干细胞全面抗衰老再生",
    "subtitle": "Autologous Dermal Fibroblast & Stem Cell 3D Skin Matrix Regeneration",
    "biomarkers": [
      {
        "name": "VAS 弹性满意度",
        "value": "9.4 / 10.0 (顶级满意度评价)"
      },
      {
        "name": "超声真皮层厚度与密度",
        "value": "+340% 显著提升 (胶原网状结构新生)"
      },
      {
        "name": "经表皮水分流失率 (TEWL)",
        "value": "大幅改善 62% (肌肤锁水屏障全面重建)"
      },
      {
        "name": "微细皱纹深度",
        "value": "平均缩减 -43.5%"
      }
    ],
    "protocols": [
      "严选耳后微量组织中高活性自体成纤维细胞与活性基质干细胞",
      "超洁净无菌培养技术，强效诱导 I型、III型、VII型三重复合胶原蛋白合成",
      "全颜面真皮层高精度 3D 分层微量精准回输靶向技术",
      "推荐疗程：3次一周期至尊疗程 (长效持久重塑青春真皮基质)"
    ]
  },
  "nk": {
    "code": "PC7220013",
    "type": "日本厚生劳动省第3类再生医疗计划官方许可",
    "title": "超高活性自体 NK 细胞免疫疗法",
    "subtitle": "Ultra-Activated Autologous NK Cell Immunotherapy & Systemic Boosting",
    "biomarkers": [
      {
        "name": "NK 细胞杀伤活性",
        "value": "210 → 1,850 pg/mL (超高活性扩增 8.8倍)"
      },
      {
        "name": "IFN-γ 干扰素释放量",
        "value": "爆发性激增 7.2倍"
      },
      {
        "name": "CD56+ CD16+ 细胞纯度",
        "value": "98.1% (超高纯度靶向杀伤)"
      },
      {
        "name": "突变异常细胞杀伤力",
        "value": "杀伤效能提升 8.4倍"
      }
    ],
    "protocols": [
      "安全采集 50cc 自体外周血，在 AS Medical CPC 超洁净无菌室培养 2周",
      "2周内实现 1,000倍惊人倍增，获得 20~50亿个超活性自体 NK 细胞",
      "静脉回输后迅速进入全身淋巴循环，主动巡航并精准摧毁变异与受损细胞",
      "推荐疗程：1周期 3~6次强化免疫提振方案"
    ]
  }
},

  ru: {
  "metabolic": {
    "code": "PB7230009",
    "type": "Официально одобренный план регенеративной медицины Класс 2 MHLW Японии",
    "title": "Метаболическая терапия, диабет и восстановление функций печени",
    "subtitle": "Autologous Mesenchymal Stem Cell Therapy for Metabolic & Hepatic Regeneration",
    "biomarkers": [
      {
        "name": "HbA1c (Гликированный гемоглобин)",
        "value": "8.8% → 6.1% (Снижение в среднем на -2.7%p)"
      },
      {
        "name": "АСТ / АЛТ (Печеночные ферменты)",
        "value": "78/84 → 24/22 Ед/л (Полная нормализация)"
      },
      {
        "name": "HOMA-IR (Инсулинорезистентность)",
        "value": "3.8 → 1.9 (Улучшение на 48%)"
      },
      {
        "name": "Глюкоза натощак",
        "value": "168 мг/дл → 104 мг/дл"
      }
    ],
    "protocols": [
      "Выделение свыше 100 млн интактных живых стволовых клеток (SVF) по запатентованной 3D-методике",
      "Прицельная внутривенная инфузия за 4 часа без заморозки в клинике Tenjin (максимальный хоуминг-эффект)",
      "Восстановление секреции инсулина бета-клетками и секреция факторов для регенерации гепатоцитов",
      "Курация д-ра Ким Ынсока: контрольные чек-апы биомаркеров через 1, 3 и 6 месяцев"
    ]
  },
  "dermal": {
    "code": "PB7210002",
    "type": "Официально одобренный план регенеративной медицины Класс 3 MHLW Японии",
    "title": "Омоложение дермы стволовыми клетками",
    "subtitle": "Autologous Dermal Fibroblast & Stem Cell 3D Skin Matrix Regeneration",
    "biomarkers": [
      {
        "name": "Индекс эластичности VAS",
        "value": "9.4 / 10.0 (Высшая оценка удовлетворенности)"
      },
      {
        "name": "УЗИ-плотность дермы",
        "value": "+340% прирост (восстановление коллагенового каркаса)"
      },
      {
        "name": "Трансэпидермальная потеря влаги (TEWL)",
        "value": "Улучшение на 62% (восстановление барьера)"
      },
      {
        "name": "Глубина микроморщин",
        "value": "Сокращение в среднем на -43.5%"
      }
    ],
    "protocols": [
      "Селективное выделение сверхактивных фибробластов и стволовых клеток заушной зоны",
      "Стерильный протокол стимуляции синтеза коллагена I, III и VII типов",
      "Высокоточное 3D-микроинъецирование по всем слоям дермы лица",
      "Рекомендуемый курс: премиальная серия из 3 сеансов (долгосрочное структурное омоложение)"
    ]
  },
  "nk": {
    "code": "PC7220013",
    "type": "Официально одобренный план регенеративной медицины Класс 3 MHLW Японии",
    "title": "Сверхактивированная аутологичная NK-иммунотерапия",
    "subtitle": "Ultra-Activated Autologous NK Cell Immunotherapy & Systemic Boosting",
    "biomarkers": [
      {
        "name": "Активность естественных киллеров",
        "value": "210 → 1,850 пг/мл (активация в 8.8 раза)"
      },
      {
        "name": "Секреция IFN-γ",
        "value": "Взрывной рост в 7.2 раза"
      },
      {
        "name": "Чистота CD56+ CD16+",
        "value": "98.1% (высокая цитотоксическая точность)"
      },
      {
        "name": "Цитотоксичность к атипичным клеткам",
        "value": "Увеличение поражающей способности в 8.4 раза"
      }
    ],
    "protocols": [
      "Забор 50 мл аутологичной венозной крови и 2 недели экспансии в чистых помещениях AS Medical CPC",
      "Масштабная пролиферация в 1,000 раз до 2–5 миллиардов сверхактивных NK-клеток за 2 недели",
      "После инфузии клетки циркулируют по лимфатической системе, уничтожая атипичные и мутантные клетки",
      "Рекомендуемый курс: интенсивный иммунный протокол из 3–6 сеансов"
    ]
  }
}
};

let currentLanguage = 'ko';
const SUPPORTED_LANGUAGES = ['ko', 'en', 'ja', 'zh', 'ru', 'vi', 'id', 'es', 'fr', 'de', 'ar', 'th', 'pt', 'it', 'hi'];

const LANG_INFO = {
  ko: { flag: '🇰🇷', code: 'KR', subCode: 'KO', name: '한국어', native: '한국어', subName: '(Korean)' },
  en: { flag: '🇺🇸', code: 'US', subCode: 'EN', name: 'English', native: 'English', subName: '(Global)' },
  ja: { flag: '🇯🇵', code: 'JP', subCode: 'JA', name: '日本語', native: '日本語', subName: '(Japanese)' },
  zh: { flag: '🇨🇳', code: 'CN', subCode: 'ZH', name: '简体中文', native: '简体中文', subName: '(Chinese)' },
  ru: { flag: '🇷🇺', code: 'RU', subCode: 'RU', name: 'Русский', native: 'Русский', subName: '(Russian)' },
  vi: { flag: '🇻🇳', code: 'VN', subCode: 'VI', name: 'Tiếng Việt', native: 'Tiếng Việt', subName: '(Vietnamese)' },
  id: { flag: '🇮🇩', code: 'ID', subCode: 'ID', name: 'Bahasa Indo', native: 'Bahasa Indonesia', subName: '(Indonesian)' },
  es: { flag: '🇪🇸', code: 'ES', subCode: 'ES', name: 'Español', native: 'Español', subName: '(Spanish)' },
  fr: { flag: '🇫🇷', code: 'FR', subCode: 'FR', name: 'Français', native: 'Français', subName: '(French)' },
  de: { flag: '🇩🇪', code: 'DE', subCode: 'DE', name: 'Deutsch', native: 'Deutsch', subName: '(German)' },
  ar: { flag: '🇸🇦', code: 'SA', subCode: 'AR', name: 'العربية', native: 'العربية', subName: '(Arabic)' },
  th: { flag: '🇹🇭', code: 'TH', subCode: 'TH', name: 'ไทย', native: 'ไทย', subName: '(Thai)' },
  pt: { flag: '🇧🇷', code: 'BR', subCode: 'PT', name: 'Português', native: 'Português', subName: '(Portuguese)' },
  it: { flag: '🇮🇹', code: 'IT', subCode: 'IT', name: 'Italiano', native: 'Italiano', subName: '(Italian)' },
  hi: { flag: '🇮🇳', code: 'IN', subCode: 'HI', name: 'हिन्दी', native: 'हिन्दी', subName: '(Hindi)' }
};


function selectLang(code) {
  setLanguage(code);
  closeAllLangDropdowns();
}

function toggleLangDropdown(e) {
  if (e) {
    e.stopPropagation();
    e.preventDefault();
  }
  const menu = document.getElementById('desktop-lang-menu');
  const chevron = document.getElementById('desktop-lang-chevron');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  closeAllLangDropdowns();
  if (isHidden) {
    menu.classList.remove('hidden');
    if (chevron) chevron.classList.add('rotate-180');
  }
}

function toggleMobileLangDropdown(e) {
  if (e) {
    e.stopPropagation();
    e.preventDefault();
  }
  const menu = document.getElementById('mobile-header-lang-menu');
  const chevron = document.getElementById('mobile-lang-chevron');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  closeAllLangDropdowns();
  if (isHidden) {
    menu.classList.remove('hidden');
    if (chevron) chevron.classList.add('rotate-180');
  }
}

function closeAllLangDropdowns() {
  const dMenu = document.getElementById('desktop-lang-menu');
  const mMenu = document.getElementById('mobile-header-lang-menu');
  const dChevron = document.getElementById('desktop-lang-chevron');
  const mChevron = document.getElementById('mobile-lang-chevron');
  if (dMenu) dMenu.classList.add('hidden');
  if (mMenu) mMenu.classList.add('hidden');
  if (dChevron) dChevron.classList.remove('rotate-180');
  if (mChevron) mChevron.classList.remove('rotate-180');
}

// Global click & escape handlers
if (typeof document !== 'undefined') {
  document.addEventListener('click', function(e) {
    const dWrapper = document.getElementById('lang-switcher-wrapper');
    const mWrapper = document.getElementById('mobile-lang-wrapper');
    if (dWrapper && !dWrapper.contains(e.target) && mWrapper && !mWrapper.contains(e.target)) {
      closeAllLangDropdowns();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeAllLangDropdowns();
    }
  });
}

function setLanguage(lang) {
  if (!SUPPORTED_LANGUAGES.includes(lang)) return;
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.title = (lang === 'ja' ? 'グローバル再生医療 ラファセル・ザ・プライベート' : (lang === 'en' ? 'Global Regenerative Medicine - RaphaCell The Private' : '글로벌재생의료 라파셀더프라이빗'));
  const metaDesc = document.querySelector('meta[name="description"]');
  const ogDesc = document.querySelector('meta[property="og:description"]');
  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (lang === 'ko') {
    const descContent = '일본 현지 시술부터 한국 밀착 케어까지, 환자만을 위한 투명한 동행';
    if (metaDesc) metaDesc.setAttribute('content', descContent);
    if (ogDesc) ogDesc.setAttribute('content', descContent);
    if (twDesc) twDesc.setAttribute('content', descContent);
  }
  try {
    localStorage.setItem('raphacell_lang', lang);
  } catch (e) {
    console.warn('localStorage not accessible:', e);
  }

  const info = LANG_INFO[lang] || LANG_INFO.ko;

  // Update desktop dropdown label and flag
  const dFlag = document.getElementById('desktop-current-lang-flag');
  const dName = document.getElementById('desktop-current-lang-name');
  if (dFlag) dFlag.textContent = info.flag;
  if (dName) dName.textContent = info.name;

  // Update mobile header language trigger
  const mFlag = document.getElementById('mobile-current-lang-flag');
  const mCode = document.getElementById('mobile-current-lang-code');
  if (mFlag) mFlag.textContent = info.flag;
  if (mCode) mCode.textContent = info.code;

  // Update dropdown headers: Code + Native Name (e.g. KR 한국어)
  const dHeaderCur = document.getElementById('desktop-lang-header-current');
  if (dHeaderCur) dHeaderCur.textContent = `${info.code} ${info.name}`;
  const mHeaderCur = document.getElementById('mobile-lang-header-current');
  if (mHeaderCur) mHeaderCur.textContent = `${info.code} ${info.name}`;

  // Update language buttons visual active state across desktop, mobile bar, and mobile menu
  SUPPORTED_LANGUAGES.forEach(l => {
    const btn = document.getElementById(`lang-btn-${l}`);
    const mobileBtn = document.getElementById(`mobile-lang-btn-${l}`);
    const menuBtn = document.getElementById(`menu-lang-btn-${l}`);
    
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

    if (menuBtn) {
      if (l === lang) {
        menuBtn.classList.add('bg-emerald-950/60', 'text-emerald-300', 'border-emerald-500', 'shadow-sm');
        menuBtn.classList.remove('text-slate-300', 'border-brand-border/60', 'bg-brand-surface/60');
      } else {
        menuBtn.classList.remove('bg-emerald-950/60', 'text-emerald-300', 'border-emerald-500', 'shadow-sm');
        menuBtn.classList.add('text-slate-300', 'border-brand-border/60', 'bg-brand-surface/60');
      }
    }

    // Dropdown item active states & checkmarks
    const dropItem = document.getElementById(`dropdown-lang-${l}`);
    const checkEl = document.getElementById(`check-${l}`);
    if (dropItem) {
      if (l === lang) {
        dropItem.classList.add('bg-emerald-950/60', 'text-emerald-300', 'font-semibold');
        dropItem.classList.remove('text-slate-200');
      } else {
        dropItem.classList.remove('bg-emerald-950/60', 'text-emerald-300', 'font-semibold');
        dropItem.classList.add('text-slate-200');
      }
    }
    if (checkEl) {
      if (l === lang) {
        checkEl.classList.remove('hidden');
      } else {
        checkEl.classList.add('hidden');
      }
    }

    // Mobile quick dropdown checks
    const mCheckEl = document.getElementById(`m-check-${l}`);
    const mQuickItem = document.getElementById(`m-quick-${l}`);
    if (mCheckEl) {
      if (l === lang) {
        mCheckEl.classList.remove('hidden');
      } else {
        mCheckEl.classList.add('hidden');
      }
    }
    if (mQuickItem) {
      if (l === lang) {
        mQuickItem.classList.add('bg-emerald-950/60', 'text-emerald-300', 'font-semibold');
      } else {
        mQuickItem.classList.remove('bg-emerald-950/60', 'text-emerald-300', 'font-semibold');
      }
    }
  });

  // Apply translations to all DOM elements with data-i18n
  const t = TRANSLATIONS_DATA[lang] || TRANSLATIONS_DATA.ko;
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
    // Fallback to English if key missing
    if (value === null && TRANSLATIONS_DATA['en']) {
      let fallback = TRANSLATIONS_DATA['en'];
      for (const k of keyPath) {
        if (fallback && fallback[k] !== undefined) {
          fallback = fallback[k];
        } else {
          fallback = null;
          break;
        }
      }
      value = fallback;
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
    if (value === null && TRANSLATIONS_DATA['en']) {
      let fallback = TRANSLATIONS_DATA['en'];
      for (const k of keyPath) {
        if (fallback && fallback[k] !== undefined) {
          fallback = fallback[k];
        } else {
          fallback = null;
          break;
        }
      }
      value = fallback;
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
window.SUPPORTED_LANGUAGES = SUPPORTED_LANGUAGES;
window.LANG_INFO = LANG_INFO;
window.TRANSLATIONS_DATA = TRANSLATIONS_DATA;
window.MULTI_PROGRAM_DATA = MULTI_PROGRAM_DATA;
window.setLanguage = setLanguage;
window.selectLang = selectLang;
window.toggleLangDropdown = toggleLangDropdown;
window.toggleMobileLangDropdown = toggleMobileLangDropdown;
window.closeAllLangDropdowns = closeAllLangDropdowns;
window.getCurrentLanguage = () => currentLanguage;
