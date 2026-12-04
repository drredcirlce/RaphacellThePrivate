import re

print("Starting update script...")

# 1. Update i18n.js
with open("i18n.js", "r", encoding="utf-8") as f:
    i18n_content = f.read()

# Update Korean in i18n.js
# 1) Authority Section
i18n_content = i18n_content.replace(
    "clinic2Role: '일본 후생성 제2종 신고·수리',",
    "clinic2Role: '일본 후생성 제2종·제3종 신고·수리',"
)
i18n_content = i18n_content.replace(
    "clinic2Title: '후쿠오카 텐진 · 일본 후생노동성 제2종 신고·수리 (계획번호 PB7230009)',",
    "clinic2Title: '후쿠오카 텐진 · 사전 진단 및 지방 채취·투여 전담 의료기관',"
)
i18n_content = i18n_content.replace(
    "clinic2Quote: '무균 환경 속 원스톱 정밀 표적 투여 클리닉',",
    "clinic2Quote: '사전 진단·환자 관리 & 지방 채취·정맥 점적 투여',"
)
i18n_content = i18n_content.replace(
    "clinic2P1: '일본 후생노동성 제2종 재생의료 제공계획 신고·수리 의료기관',",
    "clinic2P1: '일본 후생노동성 제2종(지방줄기세포/섬유아세포)·제3종(NK) 신고·수리 의료기관',"
)
i18n_content = i18n_content.replace(
    "clinic2P2: '최고 수준 무균 시술실 및 프라이빗 VVIP 회복실 완비',",
    "clinic2P2: '<strong>핵심 역할:</strong> 사전 진단 · 환자 관리와 피하지방 채취 및 정맥 점적 투여',"
)
i18n_content = i18n_content.replace(
    "clinic2P3: '96%이상 고생존율 배양줄기세포 당일 무균 투여 완료',",
    "clinic2P3: '<strong>치료 흐름:</strong> 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후, 방일 최소 2회)',"
)
i18n_content = i18n_content.replace(
    "clinic2P4: '전문 의료진의 1:1 맞춤형 정밀 시술 체계',",
    "clinic2P4: '최고 수준 무균 시술실 및 프라이빗 VVIP 회복실 완비',"
)
i18n_content = i18n_content.replace(
    "clinic2MetaVal: '후쿠오카시 텐진 (Fukuoka Tenjin)',",
    "clinic2MetaVal: '사전 진단·환자 관리 & 지방 채취·투여 (후쿠오카 텐진)',"
)

# 2) Dual Gate / 3-Step Protocol
i18n_content = i18n_content.replace(
    "dualGateDesc: '무분별한 시술을 철저히 배제하고, [Step 1] 한국에서 김응석 원장의 정밀 검진으로 치료 적합성을 판정하고, [Step 2] 라파셀의원에서 자가활성세포 시술로 체내 환경을 최적화한 뒤, [Step 3] 일본 후쿠오카 텐진HBC 클리닉에서 후생성 신고·수리 기준에 맞춰 배양줄기세포를 안전하게 투여하는 3단계 연계 보증 체계입니다.',",
    "dualGateDesc: '무분별한 시술을 철저히 배제하고, [Step 1] 한국에서 김응석 원장의 정밀 검진으로 치료 적합성을 판정하고, [Step 2] 라파셀의원에서 자가활성세포 시술로 체내 환경을 최적화한 뒤, [Step 3] 일본 후쿠오카 텐진HBC에서 1회차 지방 채취 후 AS메디컬서포트에서 약 6주간 안전 배양을 거쳐 2회차 정맥 점적으로 안전하게 투여하는 3단계 연계 보증 체계입니다. (일본 방문 최소 2회)',"
)
i18n_content = i18n_content.replace(
    "gate3Badge: 'Step 3: 일본 텐진HBC 배양줄기세포 재생치료',",
    "gate3Badge: 'Step 3: 일본 텐진HBC 지방 채취 및 배양줄기세포 투여',"
)
i18n_content = i18n_content.replace(
    "gate3Desc: '일본 후쿠오카 텐진HBC 클리닉에서 후생성 신고·수리 기준에 맞춰 배양줄기세포를 안전하게 무균 당일 투여합니다.',",
    "gate3Desc: '텐진HBC에서 1회차 내원 시 피하지방을 채취하고 약 6주간 AS메디컬서포트 무균 배양 후, 2회차 이후 내원 시 정맥 점적으로 안전하게 투여합니다. (일본 방문 최소 2회)',"
)
i18n_content = i18n_content.replace(
    "gate3Tag: '후생성 신고·수리 본시술'",
    "gate3Tag: '방일 최소 2회 (채취→6주배양→점적)'"
)

# 3) Technology Section
i18n_content = i18n_content.replace(
    "desc: '자가지방 줄기세포(AS MEDICAL SUPPORT) · 자가진피 섬유아세포(CellBank) · 자가NK 암면역세포(MEDINET) — 일본 후생노동성에 재생의료 제공계획을 정식 신고·수리한 각 분야 1위 최첨단 배양기술 라인업',",
    "desc: '줄기세포 배양은 AS메디컬서포트, NK세포는 메디넷, 섬유아세포는 셀뱅크 — 일본 후생노동성에 재생의료 제공계획을 정식 신고·수리한 각 분야 최고 권위 배양기술 라인업',"
)
i18n_content = i18n_content.replace(
    "c1Badge: '일본 1위 자가지방 배양 CPC · 후생노동성 인정',",
    "c1Badge: '자가지방 줄기세포 배양 전담 · 후생성 제2종 신고·수리',"
)
i18n_content = i18n_content.replace(
    "c1Tech: '자가지방 줄기세포 (ADSC) 3D 무동결 신선 배양기술',",
    "c1Tech: '자가지방 줄기세포 (당뇨병 PB7230009 / 간장애 PB7200020 / 만성통증 PB7230008)',"
)
i18n_content = i18n_content.replace(
    "c1Desc: '일본 자가지방 유래 중간엽 줄기세포(ADSC) 배양 분야 독보적 1위 기업으로, 냉동 손상을 완전히 극복한 96%이상 신선 생세포 당일 무균 투여 시스템을 확립하였습니다.',",
    "c1Desc: '일본 자가지방 유래 중간엽 줄기세포(ADSC) 배양 전문기관입니다. 텐진HBC에서 채취된 피하지방 조직을 3D 부직포 추출법으로 분리하여 약 6주간 안전 배양한 후, 냉동 손상이 없는 96%이상 신선 생세포를 출하합니다.',"
)
i18n_content = i18n_content.replace(
    "c1Feat3T: '96%이상 FACS 공인 생존율 당일 투여',",
    "c1Feat3T: '약 6주 배양 후 96%이상 생세포 정맥 점적',"
)
i18n_content = i18n_content.replace(
    "c1Feat3D: '4시간 이내 즉시 투여하여 미토콘드리아 호흡 활성 및 파라크라인 성장인자 분비량 3.8배 극대화',",
    "c1Feat3D: '약 6주간 안전 배양 완료 후 4시간 이내 무동결 신선 상태로 텐진HBC로 이송하여 2회차 내원 시 정맥 점적 투여 (방일 최소 2회)',"
)
i18n_content = i18n_content.replace(
    "c1Stat2: '소요시간 4시간 원스톱',",
    "c1Stat2: '약 6주 정밀 안전 배양',"
)
i18n_content = i18n_content.replace(
    "c2Badge: '일본 피부 재생의료 1위 기업 · 후생성 특정세포가공물 제조허가',",
    "c2Badge: '자가진피 섬유아세포 피부재생 배양 전담 · 후생성 제2종',"
)
i18n_content = i18n_content.replace(
    "c2Tech: '자가진피 섬유아세포 (Fibroblast) 이식요법 및 세포 뱅킹',",
    "c2Tech: '피부 재생 (섬유아세포) 배양 · 후생성 계획번호 PB7210002',"
)
i18n_content = i18n_content.replace(
    "c3Badge: '도쿄증권거래소 상장사 (TSE Growth 2370) · 일본 최초 암 면역세포치료',",
    "c3Badge: '자가 NK 암 면역세포 배양 전담 · 후생성 제3종',"
)
i18n_content = i18n_content.replace(
    "c3Tech: '자가NK 암 면역세포 (Natural Killer Cell) 고활성 대량 증식기술',",
    "c3Tech: '암 NK세포 배양 치료 · 후생성 계획번호 PC7220013',"
)

# 4) Timeline
i18n_content = i18n_content.replace(
    "timelineTitle: 'AS MEDICAL SUPPORT 단 4시간 무동결 원스톱 프로세스 (4-Hour Live Protocol)',",
    "timelineTitle: '자가지방 줄기세포 치료 프로토콜: 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후) [방일 최소 2회]',"
)
i18n_content = i18n_content.replace(
    "time1T: '최소 침습 추출',",
    "time1T: '지방 채취 (1회차 내원)',"
)
i18n_content = i18n_content.replace(
    "time1D: '텐진 클리닉 전담 집도의가 15분 내 고품질 자가 지방 안전 채취',",
    "time1D: '후쿠오카 텐진HBC 내원, 사전 진단 및 국소마취 하에 15~30분 내 피하지방 조직 소량 채취 후 당일 귀국',"
)
i18n_content = i18n_content.replace(
    "time2T: '3D 부직포 초정밀 분리',",
    "time2T: 'AS메디컬서포트 6주 배양',"
)
i18n_content = i18n_content.replace(
    "time2D: 'AS Medical CPC 무균 클린룸에서 SVF 및 생세포 손상 없이 분리',",
    "time2D: '전문 CPC AS메디컬서포트 무균 클린룸에서 약 6주간 자가지방 줄기세포 안전 고순도 배양',"
)
i18n_content = i18n_content.replace(
    "time3T: '96%이상 활성화 검증',",
    "time3T: '96%이상 생존율 검증 & 출하',"
)
i18n_content = i18n_content.replace(
    "time3D: '유세포 분석기(FACS)를 통해 실시간 생존율 96%이상 즉시 확인',",
    "time3D: '유세포 분석기(FACS) 실시간 생존율 96%이상 검증 후 4시간 이내 무동결 신선 상태로 텐진HBC 안전 운송',"
)
i18n_content = i18n_content.replace(
    "time4T: '표적 정밀 투여',",
    "time4T: '정맥 점적 (2회차 이후 내원)',"
)
i18n_content = i18n_content.replace(
    "time4D: '정맥 및 국소 타겟 부위로 100% 신선 생세포 즉각 주입 및 회복'",
    "time4D: '2회차 방일 내원, 텐진HBC에서 전담의 관리 하에 무균 배양된 신선 생세포 정맥 점적 투여 및 회복 (방일 최소 2회)'"
)

# 5) Programs Section
i18n_content = i18n_content.replace(
    "card1Code: '신고·수리 PB7230009',",
    "card1Code: '신고·수리 PB7230009 / PB7200020 / PB7230008',"
)
i18n_content = i18n_content.replace(
    "card1Type: '제2종 재생의료',",
    "card1Type: '제2종 재생의료 (AS메디컬서포트 배양)',"
)
i18n_content = i18n_content.replace(
    "card1Title: '자가지방 배양줄기세포<br /><span class=\"text-sm sm:text-base font-semibold text-brand-goldLight block mt-1\">만성통증, 당뇨·간기능 대사질환, 항노화</span>',",
    "card1Title: '자가지방 배양줄기세포<br /><span class=\"text-sm sm:text-base font-semibold text-brand-goldLight block mt-1\">당뇨병 · 간장애 · 만성통증 (제2종)</span>',"
)
i18n_content = i18n_content.replace(
    "card1Desc: '인슐린 저항성 개선, 비알코올성 지방간(NAFLD) 및 간경변 수치 정상화, 췌장 베타세포 회복.',",
    "card1Desc: '당뇨병(PB7230009, 인슐린 저항성 개선 및 췌도 보호) · 간장애(PB7200020, 간수치 정상화 및 간세포 재생) · 만성통증(PB7230008, 관절·척추 만성 염증 및 신경 통증 완화). 텐진HBC 채취·투여 & AS메디컬서포트 약 6주 배양 (방일 최소 2회).',"
)
i18n_content = i18n_content.replace(
    "card2Code: '신고·수리 PB7200020',",
    "card2Code: '신고·수리 PB7210002',"
)
i18n_content = i18n_content.replace(
    "card2Type: '제3종 재생의료',",
    "card2Type: '제2종 재생의료 (셀뱅크 배양)',"
)
i18n_content = i18n_content.replace(
    "card2Title: '자가진피 배양줄기세포<br /><span class=\"text-sm sm:text-base font-semibold text-brand-goldLight block mt-1\">자가진피 섬유아세포 이식, 피부리버스에이징</span>',",
    "card2Title: '자가진피 섬유아세포<br /><span class=\"text-sm sm:text-base font-semibold text-brand-goldLight block mt-1\">피부 재생 (섬유아세포) 이식, 리버스에이징</span>',"
)
i18n_content = i18n_content.replace(
    "card2Desc: '자가 진피 섬유아세포 재건, 콜라겐 3중 밀도 복원, 깊은 주름 및 노화 피부 장벽의 근본적 재생.',",
    "card2Desc: '귀 뒤 미세 피부에서 채취한 자가 섬유아세포를 셀뱅크(CellBank)에서 10,000배 고배율 증식 배양, 콜라겐 3중 밀도 복원, 깊은 주름 및 노화 피부 장벽의 근본적 재생.',"
)
i18n_content = i18n_content.replace(
    "card3Code: '신고·수리 PB7230008',",
    "card3Code: '신고·수리 PC7220013',"
)
i18n_content = i18n_content.replace(
    "card3Type: '제3종 재생의료',",
    "card3Type: '제3종 재생의료 (메디넷 배양)',"
)
i18n_content = i18n_content.replace(
    "card3Title: '자가NK 배양세포<br /><span class=\"text-sm sm:text-base font-semibold text-brand-goldLight block mt-1\">항암, 면역증진, 항노화</span>',",
    "card3Title: '자가NK 배양세포<br /><span class=\"text-sm sm:text-base font-semibold text-brand-goldLight block mt-1\">암 NK세포 치료, 면역 증진, 항노화</span>',"
)
i18n_content = i18n_content.replace(
    "card3Desc: '자가 NK세포 20억~50억 개 2주 무균 고순도 대량 증식, 암세포 및 변이세포 살상능 8배 극대화.',",
    "card3Desc: '자가 말초혈액에서 선별한 NK세포를 메디넷(MEDINET)에서 20억~50억 개 무균 고순도 대량 증식, 암세포 및 변이세포 살상능 8배 극대화.',"
)

# 6) Global Loop
i18n_content = i18n_content.replace(
    "s2Tag: 'STEP 02 (VIP TRANSIT)',",
    "s2Tag: 'STEP 02 (방일 1회차)',"
)
i18n_content = i18n_content.replace(
    "s2Title: '후쿠오카 시술 일정 진행 (사전예약 및 방문일정 조율)',",
    "s2Title: '방일 1회차: 텐진HBC 내원 및 피하지방 채취',"
)
i18n_content = i18n_content.replace(
    "s2Desc: '후쿠오카 공항 도착후 사전 협의된 일정에 따른 VIP 컨시어저 진행 / 사전요청시 동행서비스 제공',",
    "s2Desc: '후쿠오카 텐진HBC 내원, 의료진 1:1 진단 후 국소마취 하에 소량의 피하지방 조직을 안전하게 채취(15~30분 소요)하고 당일 귀국',"
)
i18n_content = i18n_content.replace(
    "s2Meta: '후쿠오카 텐진 클리닉 시술후 맞춤 일정 진행후 귀국',",
    "s2Meta: '방일 1회차 내원 (지방 채취 소요시간 1~2시간)',"
)
i18n_content = i18n_content.replace(
    "s3Tag: 'STEP 03 (TENJIN HBC CLINIC)',",
    "s3Tag: 'STEP 03 (방일 2회차)',"
)
i18n_content = i18n_content.replace(
    "s3Title: '96%이상 생세포 당일 시술',",
    "s3Title: '방일 2회차: 약 6주 배양 후 정맥 점적 투여',"
)
i18n_content = i18n_content.replace(
    "s3Desc: 'AS Medical CPC 3D 비직조 분리 기술로 추출된 96%이상 신선 생세포를 무균 환경에서 4시간 이내에 안전하게 표적 투여',",
    "s3Desc: 'AS메디컬서포트에서 약 6주간 안전 배양된 96%이상 신선 생세포를 2회차 내원 시 텐진HBC에서 정맥 점적으로 안전하게 투여 (일본 방문 최소 2회)',"
)
i18n_content = i18n_content.replace(
    "s3Meta: '당일 4시간 내 완료 & 당일 회복',",
    "s3Meta: '방일 2회차 내원 (정맥 점적 & VVIP 회복)',"
)

# 7) Reservation Options
i18n_content = i18n_content.replace(
    "programOpt1: '자가지방 배양줄기세포 — 만성통증, 당뇨·간기능 대사질환, 항노화 (신고·수리 PB7230009)',",
    "programOpt1: '자가지방 배양줄기세포 — 당뇨병 재생치료 (제2종 신고·수리 PB7230009 / AS메디컬서포트 배양)',"
)
i18n_content = i18n_content.replace(
    "programOpt2: '자가진피 배양줄기세포 — 자가진피 섬유아세포 이식, 피부리버스에이징 (신고·수리 PB7200020)',",
    "programOpt2: '자가지방 배양줄기세포 — 간장애(간경변·지방간) 재생치료 (제2종 신고·수리 PB7200020 / AS메디컬서포트 배양)',"
)
i18n_content = i18n_content.replace(
    "programOpt3: '자가NK 배양세포 — 항암, 면역증진, 항노화 (신고·수리 PB7230008)',",
    "programOpt3: '자가지방 배양줄기세포 — 만성통증(관절·척추) 재생치료 (제2종 신고·수리 PB7230008 / AS메디컬서포트 배양)',"
)
# Add programOpt4 / 5 in reservation
if "programOpt5:" not in i18n_content:
    i18n_content = i18n_content.replace(
        "programOpt4: 'VVIP 복합 항노화 줄기세포 & NK 통합 재생 패키지',",
        "programOpt4: '자가진피 섬유아세포 — 피부 재생(섬유아세포) 이식 (제2종 신고·수리 PB7210002 / 셀뱅크 배양)',\n      programOpt5: '자가NK 배양세포 — 암 NK세포 면역치료 (제3종 신고·수리 PC7220013 / 메디넷 배양)',\n      programOpt6: 'VVIP 복합 항노화 줄기세포 & NK 통합 재생 패키지',"
    )

# 8) Footer
i18n_content = i18n_content.replace(
    "brandSub: '일본 후생노동성 제2종 신고·수리 일본 텐진 HBC (Holystic Beauty Clinic)',",
    "brandSub: '일본 후생노동성 제2종·제3종 신고·수리 텐진 HBC (사전 진단·환자 관리 & 지방 채취·투여 전담)',"
)
i18n_content = i18n_content.replace(
    "disclaimer: '본 웹사이트의 임상 데이터 및 신고·수리 계획번호는 일본 후생노동성 재생의료 심의 결과에 기반하며, 실제 치료 효과는 개인의 건강 상태와 기저질환에 따라 차이가 있을 수 있습니다. 모든 시술은 김응석 원장의 1:1 사전 정밀 문진을 거쳐 적합성이 판정된 분에 한하여 진행됩니다.'",
    "disclaimer: '본 웹사이트의 임상 데이터 및 신고·수리 계획번호는 일본 후생노동성 재생의료 제공계획 수리 결과에 기반합니다. [수리번호 안내] 당뇨병(PB7230009), 간장애(PB7200020), 만성통증(PB7230008) — 이상 자가지방줄기세포 제2종 / 피부 재생(섬유아세포 PB7210002, 제2종) / 암 NK세포(PC7220013, 제3종). 치료흐름: 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후), 일본 방문은 최소 2회입니다. 텐진HBC의 역할은 사전 진단·환자 관리와 지방 채취·투여이며, 줄기세포 배양은 AS메디컬서포트, NK세포는 메디넷, 섬유아세포는 셀뱅크가 전담합니다.'"
)

# 9) Update PROGRAM_DATA in i18n.js
# Update metabolic in PROGRAM_DATA
old_metabolic_pattern = r"metabolic:\s*\{[\s\S]*?code:\s*'PB7230009'[\s\S]*?title:[\s\S]*?protocols:\s*\[[\s\S]*?\]\s*\}"
# We replace metabolic block and add diabetes, liver, pain, dermal (PB7210002), nk (PC7220013)
# Lets find where PROGRAM_DATA is defined
prog_data_marker = "const PROGRAM_DATA = {"
if prog_data_marker in i18n_content:
    print("Found PROGRAM_DATA in i18n.js")

with open("i18n.js", "w", encoding="utf-8") as f:
    f.write(i18n_content)

with open("public/i18n.js", "w", encoding="utf-8") as f:
    f.write(i18n_content)

print("Updated i18n.js and public/i18n.js successfully.")
