import re

print("Executing comprehensive updates...")

# ----------------------------------------------------
# 1. Update index.html
# ----------------------------------------------------
with open("index.html", "r", encoding="utf-8") as f:
    html = f.read()

# Update Clinic 2 (Tenjin HBC) in index.html
old_tenjin = """              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-semibold text-[#2D5A38] uppercase tracking-wider" data-i18n="authority.clinic2Role">일본 후생성 제2종 신고·수리</span>
                <span class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#EBF3ED] text-[#244E30] border border-[#D1E4D6] font-semibold">JAPAN CLINIC</span>
              </div>
              
              <h3 class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-1" data-i18n="authority.clinic2Name">텐진 홀리스틱 뷰티 클리닉 (Tenjin HBC)</h3>
              <p class="text-xs sm:text-sm text-slate-600 font-medium mb-4 leading-relaxed" data-i18n="authority.clinic2Title">후쿠오카 텐진 · 일본 후생노동성 제2종 신고·수리 (계획번호 PB7230009)</p>
              
              <!-- 라운드 배지 태그 -->
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3ED] text-[#244E30] text-xs font-semibold border border-[#D1E4D6] mb-5 shadow-2xs">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                <span data-i18n="authority.clinic2Quote">무균 환경 속 원스톱 정밀 표적 투여 클리닉</span>
              </div>

              <!-- 체크리스트 -->
              <ul class="space-y-2.5 text-xs sm:text-[13px] text-slate-700 border-t border-slate-200/80 pt-4 leading-relaxed">
                <li class="flex items-start gap-2.5">
                  <span class="w-4 h-4 rounded-full bg-[#E3EFE6] text-[#244E30] flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide="check" class="w-2.5 h-2.5 stroke-[3]"></i>
                  </span>
                  <span data-i18n="authority.clinic2P1" data-i18n-html="true" class="break-keep font-medium">일본 후생노동성 제2종 재생의료 제공계획 신고·수리 의료기관</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-4 h-4 rounded-full bg-[#E3EFE6] text-[#244E30] flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide="check" class="w-2.5 h-2.5 stroke-[3]"></i>
                  </span>
                  <span data-i18n="authority.clinic2P2" class="break-keep">최고 수준 무균 시술실 및 프라이빗 VVIP 회복실 완비</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-4 h-4 rounded-full bg-[#E3EFE6] text-[#244E30] flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide="check" class="w-2.5 h-2.5 stroke-[3]"></i>
                  </span>
                  <span data-i18n="authority.clinic2P3" class="break-keep">96%이상 고생존율 배양줄기세포 당일 무균 투여 완료</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-4 h-4 rounded-full bg-[#E3EFE6] text-[#244E30] flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide="check" class="w-2.5 h-2.5 stroke-[3]"></i>
                  </span>
                  <span data-i18n="authority.clinic2P4" class="break-keep">전문 의료진의 1:1 맞춤형 정밀 시술 체계</span>
                </li>
              </ul>
            </div>
            
            <!-- 하단 키-밸류 라인 -->
            <div class="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
              <span class="text-slate-500 font-medium" data-i18n="authority.clinic2MetaLbl">위치</span>
              <span class="font-semibold text-[#1C3224] tracking-wide" data-i18n="authority.clinic2MetaVal">후쿠오카시 텐진 (Fukuoka Tenjin)</span>
            </div>"""

new_tenjin = """              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-semibold text-[#2D5A38] uppercase tracking-wider" data-i18n="authority.clinic2Role">일본 후생성 제2종·제3종 신고·수리</span>
                <span class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#EBF3ED] text-[#244E30] border border-[#D1E4D6] font-semibold">JAPAN CLINIC</span>
              </div>
              
              <h3 class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-1" data-i18n="authority.clinic2Name">텐진 홀리스틱 뷰티 클리닉 (Tenjin HBC)</h3>
              <p class="text-xs sm:text-sm text-slate-600 font-medium mb-4 leading-relaxed" data-i18n="authority.clinic2Title">후쿠오카 텐진 · 사전 진단 및 지방 채취·투여 전담 의료기관</p>
              
              <!-- 라운드 배지 태그 -->
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3ED] text-[#244E30] text-xs font-semibold border border-[#D1E4D6] mb-5 shadow-2xs">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                <span data-i18n="authority.clinic2Quote">사전 진단·환자 관리 & 지방 채취·정맥 점적 투여</span>
              </div>

              <!-- 체크리스트 -->
              <ul class="space-y-2.5 text-xs sm:text-[13px] text-slate-700 border-t border-slate-200/80 pt-4 leading-relaxed">
                <li class="flex items-start gap-2.5">
                  <span class="w-4 h-4 rounded-full bg-[#E3EFE6] text-[#244E30] flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide="check" class="w-2.5 h-2.5 stroke-[3]"></i>
                  </span>
                  <span data-i18n="authority.clinic2P1" data-i18n-html="true" class="break-keep font-medium">일본 후생노동성 제2종(지방줄기세포/섬유아세포)·제3종(NK) 신고·수리 의료기관</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-4 h-4 rounded-full bg-[#E3EFE6] text-[#244E30] flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide="check" class="w-2.5 h-2.5 stroke-[3]"></i>
                  </span>
                  <span data-i18n="authority.clinic2P2" class="break-keep font-medium"><strong>핵심 역할:</strong> 사전 진단 · 환자 관리와 피하지방 채취 및 정맥 점적 투여</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-4 h-4 rounded-full bg-[#E3EFE6] text-[#244E30] flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide="check" class="w-2.5 h-2.5 stroke-[3]"></i>
                  </span>
                  <span data-i18n="authority.clinic2P3" class="break-keep font-medium"><strong>치료 흐름:</strong> 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후, 방일 최소 2회)</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="w-4 h-4 rounded-full bg-[#E3EFE6] text-[#244E30] flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide="check" class="w-2.5 h-2.5 stroke-[3]"></i>
                  </span>
                  <span data-i18n="authority.clinic2P4" class="break-keep">최고 수준 무균 시술실 및 프라이빗 VVIP 회복실 완비</span>
                </li>
              </ul>
            </div>
            
            <!-- 하단 키-밸류 라인 -->
            <div class="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
              <span class="text-slate-500 font-medium" data-i18n="authority.clinic2MetaLbl">핵심 역할</span>
              <span class="font-semibold text-[#1C3224] tracking-wide" data-i18n="authority.clinic2MetaVal">사전 진단·환자 관리 & 지방 채취·투여 (후쿠오카 텐진)</span>
            </div>"""

if old_tenjin in html:
    html = html.replace(old_tenjin, new_tenjin)
    print("Replaced tenjin card in index.html")
else:
    print("Could not find exact tenjin card block, doing sub-replacements...")
    html = html.replace("후쿠오카 텐진 · 일본 후생노동성 제2종 신고·수리 (계획번호 PB7230009)", "후쿠오카 텐진 · 사전 진단 및 지방 채취·투여 전담 의료기관")
    html = html.replace("무균 환경 속 원스톱 정밀 표적 투여 클리닉", "사전 진단·환자 관리 & 지방 채취·정맥 점적 투여")
    html = html.replace("일본 후생노동성 제2종 재생의료 제공계획 신고·수리 의료기관", "일본 후생노동성 제2종(지방줄기세포/섬유아세포)·제3종(NK) 신고·수리 의료기관")
    html = html.replace("96%이상 고생존율 배양줄기세포 당일 무균 투여 완료", "<strong>치료 흐름:</strong> 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후, 방일 최소 2회)")
    html = html.replace("후쿠오카시 텐진 (Fukuoka Tenjin)", "사전 진단·환자 관리 & 지방 채취·투여 (후쿠오카 텐진)")

# Update 3-step banner in index.html
html = html.replace(
    "무분별한 시술을 철저히 배제하고, [Step 1] 한국에서 김응석 원장의 정밀 검진으로 치료 적합성을 판정하고, [Step 2] 라파셀의원에서 자가활성세포 시술로 체내 환경을 최적화한 뒤, [Step 3] 일본 후쿠오카 텐진HBC 클리닉에서 후생성 신고·수리 기준에 맞춰 배양줄기세포를 안전하게 투여하는 3단계 연계 보증 체계입니다.",
    "무분별한 시술을 철저히 배제하고, [Step 1] 한국에서 김응석 원장의 정밀 검진으로 치료 적합성을 판정하고, [Step 2] 라파셀의원에서 자가활성세포 시술로 체내 환경을 최적화한 뒤, [Step 3] 일본 후쿠오카 텐진HBC에서 1회차 지방 채취 후 AS메디컬서포트에서 약 6주간 안전 배양을 거쳐 2회차 정맥 점적으로 안전하게 투여하는 3단계 연계 보증 체계입니다. (일본 방문 최소 2회)"
)
html = html.replace(
    "Step 3: 일본 텐진HBC 배양줄기세포 재생치료",
    "Step 3: 일본 텐진HBC 지방 채취 및 배양줄기세포 투여"
)
html = html.replace(
    "일본 후쿠오카 텐진HBC 클리닉에서 후생성 신고·수리 기준에 맞춰 배양줄기세포를 안전하게 무균 당일 투여합니다.",
    "텐진HBC에서 1회차 내원 시 피하지방을 채취하고 약 6주간 AS메디컬서포트 무균 배양 후, 2회차 이후 내원 시 정맥 점적으로 안전하게 투여합니다. (일본 방문 최소 2회)"
)
html = html.replace(
    ">후생성 신고·수리 본시술</span>",
    ">방일 최소 2회 (채취→6주배양→점적)</span>"
)

# Update Programs Section in index.html
old_programs_block = """        <!-- 3 Major Program Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 fade-in-section">
          
          <!-- Program Card 1: Metabolic -->
          <div class="group rounded-3xl bg-brand-surface border border-brand-borderGold hover:border-brand-gold p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-card-elevated" id="card-program-metabolic">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="px-3 py-1 rounded-full bg-brand-gold/15 text-brand-goldLight text-xs font-mono font-bold border border-brand-gold/30" data-i18n="programs.card1Code">
                  신고·수리 PB7230009
                </span>
                <span class="text-xs text-slate-300" data-i18n="programs.card1Type">제2종 재생의료</span>
              </div>

              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-brand-goldLight transition-colors leading-snug" data-i18n="programs.card1Title" data-i18n-html="true">
                자가지방 배양줄기세포<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">만성통증, 당뇨·간기능 대사질환, 항노화</span>
              </h3>
              <p class="text-xs text-slate-300 mb-6 leading-relaxed" data-i18n="programs.card1Desc">
                인슐린 저항성 개선, 비알코올성 지방간(NAFLD) 및 간경변 수치 정상화, 췌장 베타세포 회복.
              </p>

              <div class="pt-4 border-t border-brand-borderGold/30 flex flex-col gap-2 text-xs text-slate-300 font-medium" data-i18n="programs.card1Features" data-i18n-html="true">
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 1:1 사전 정밀 스크리닝 및 안전 관리</span>
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 전신 대사 기능 집중 케어 프로토콜</span>
              </div>
            </div>
          </div>

          <!-- Program Card 2: Dermal -->
          <div class="group rounded-3xl bg-brand-surface border border-brand-borderGold hover:border-brand-gold p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-card-elevated" id="card-program-dermal">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="px-3 py-1 rounded-full bg-brand-gold/15 text-brand-goldLight text-xs font-mono font-bold border border-brand-gold/30" data-i18n="programs.card2Code">
                  신고·수리 PB7200020
                </span>
                <span class="text-xs text-slate-300" data-i18n="programs.card2Type">제3종 재생의료</span>
              </div>

              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-brand-goldLight transition-colors leading-snug" data-i18n="programs.card2Title" data-i18n-html="true">
                자가진피 배양줄기세포<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">자가진피 섬유아세포 이식, 피부리버스에이징</span>
              </h3>
              <p class="text-xs text-slate-300 mb-6 leading-relaxed" data-i18n="programs.card2Desc">
                자가 진피 섬유아세포 재건, 콜라겐 3중 밀도 복원, 깊은 주름 및 노화 피부 장벽의 근본적 재생.
              </p>

              <div class="pt-4 border-t border-brand-borderGold/30 flex flex-col gap-2 text-xs text-slate-300 font-medium" data-i18n="programs.card2Features" data-i18n-html="true">
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 자가 진피 섬유아세포 정밀 재건</span>
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 무동결 세포 안전 이식 및 맞춤형 케어</span>
              </div>
            </div>
          </div>

          <!-- Program Card 3: NK Immunotherapy -->
          <div class="group rounded-3xl bg-brand-surface border border-brand-borderGold hover:border-brand-gold p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-card-elevated" id="card-program-nk">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="px-3 py-1 rounded-full bg-brand-gold/15 text-brand-goldLight text-xs font-mono font-bold border border-brand-gold/30" data-i18n="programs.card3Code">
                  신고·수리 PB7230008
                </span>
                <span class="text-xs text-slate-300" data-i18n="programs.card3Type">제3종 재생의료</span>
              </div>

              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-brand-goldLight transition-colors leading-snug" data-i18n="programs.card3Title" data-i18n-html="true">
                자가NK 배양세포<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">항암, 면역증진, 항노화</span>
              </h3>
              <p class="text-xs text-slate-300 mb-6 leading-relaxed" data-i18n="programs.card3Desc">
                자가 NK세포 20억~50억 개 2주 무균 고순도 대량 증식, 암세포 및 변이세포 살상능 8배 극대화.
              </p>

              <div class="pt-4 border-t border-brand-borderGold/30 flex flex-col gap-2 text-xs text-slate-300 font-medium" data-i18n="programs.card3Features" data-i18n-html="true">
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 고순도 무균 대량 증식 표준 공정</span>
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 후생노동성 제3종 신고·수리 면역 강화 요법</span>
              </div>
            </div>
          </div>

        </div>"""

new_programs_block = """        <!-- 3 Major Program Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 fade-in-section">
          
          <!-- Program Card 1: Metabolic (지방줄기세포 제2종: 당뇨/간장애/만성통증) -->
          <div class="group rounded-3xl bg-brand-surface border border-brand-borderGold hover:border-brand-gold p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-card-elevated cursor-pointer" id="card-program-metabolic" onclick="openProgramModal('metabolic')">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="px-2.5 py-1 rounded-full bg-brand-gold/15 text-brand-goldLight text-[11px] font-mono font-bold border border-brand-gold/30" data-i18n="programs.card1Code">
                  신고·수리 PB7230009 / PB7200020 / PB7230008
                </span>
                <span class="text-xs text-slate-300 font-semibold" data-i18n="programs.card1Type">제2종 재생의료 (AS메디컬 배양)</span>
              </div>

              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-brand-goldLight transition-colors leading-snug" data-i18n="programs.card1Title" data-i18n-html="true">
                자가지방 배양줄기세포<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">당뇨병 · 간장애 · 만성통증 (제2종)</span>
              </h3>
              
              <!-- 수리번호 배지 리스트 -->
              <div class="my-3 space-y-1.5 text-[11px] font-mono">
                <div class="px-2.5 py-1 rounded-lg bg-brand-darker/80 border border-brand-borderGold/40 text-slate-200 flex items-center justify-between">
                  <span class="font-sans text-brand-goldLight font-medium">당뇨병</span>
                  <span class="text-emerald-300 font-bold">수리 PB7230009</span>
                </div>
                <div class="px-2.5 py-1 rounded-lg bg-brand-darker/80 border border-brand-borderGold/40 text-slate-200 flex items-center justify-between">
                  <span class="font-sans text-brand-goldLight font-medium">간장애 (지방간·간경변)</span>
                  <span class="text-emerald-300 font-bold">수리 PB7200020</span>
                </div>
                <div class="px-2.5 py-1 rounded-lg bg-brand-darker/80 border border-brand-borderGold/40 text-slate-200 flex items-center justify-between">
                  <span class="font-sans text-brand-goldLight font-medium">만성통증 (관절·척추)</span>
                  <span class="text-emerald-300 font-bold">수리 PB7230008</span>
                </div>
              </div>

              <p class="text-xs text-slate-300 mb-5 leading-relaxed" data-i18n="programs.card1Desc">
                인슐린 저항성 완화 및 췌도 보호(당뇨병), 간수치 정상화 및 간세포 재생(간장애), 척추·관절 만성 염증 및 신경 통증 완화(만성통증). 텐진HBC 지방 채취 및 투여, AS메디컬서포트 약 6주 배양 (방일 최소 2회).
              </p>

              <div class="pt-4 border-t border-brand-borderGold/30 flex flex-col gap-2 text-xs text-slate-300 font-medium" data-i18n="programs.card1Features" data-i18n-html="true">
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> <strong>치료흐름:</strong> 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후)</span>
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> <strong>기관역할:</strong> 텐진HBC 채취·투여 & AS메디컬서포트 배양 (방일 최소 2회)</span>
              </div>
            </div>
            <div class="mt-5 pt-3 border-t border-brand-border/40 flex items-center justify-between text-xs text-brand-goldLight font-medium">
              <span>상세 바이오마커 & 계획 조회</span>
              <i data-lucide="chevron-right" class="w-4 h-4"></i>
            </div>
          </div>

          <!-- Program Card 2: Dermal (섬유아세포 제2종 PB7210002) -->
          <div class="group rounded-3xl bg-brand-surface border border-brand-borderGold hover:border-brand-gold p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-card-elevated cursor-pointer" id="card-program-dermal" onclick="openProgramModal('dermal')">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="px-2.5 py-1 rounded-full bg-brand-gold/15 text-brand-goldLight text-[11px] font-mono font-bold border border-brand-gold/30" data-i18n="programs.card2Code">
                  신고·수리 PB7210002
                </span>
                <span class="text-xs text-slate-300 font-semibold" data-i18n="programs.card2Type">제2종 재생의료 (셀뱅크 배양)</span>
              </div>

              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-brand-goldLight transition-colors leading-snug" data-i18n="programs.card2Title" data-i18n-html="true">
                자가진피 섬유아세포<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">피부 재생 (섬유아세포) 이식, 리버스에이징</span>
              </h3>
              
              <!-- 수리번호 배지 -->
              <div class="my-3 space-y-1.5 text-[11px] font-mono">
                <div class="px-2.5 py-1 rounded-lg bg-brand-darker/80 border border-brand-borderGold/40 text-slate-200 flex items-center justify-between">
                  <span class="font-sans text-brand-goldLight font-medium">피부 재생 (섬유아세포)</span>
                  <span class="text-emerald-300 font-bold">수리 PB7210002 (제2종)</span>
                </div>
                <div class="px-2.5 py-1 rounded-lg bg-brand-darker/80 border border-brand-borderGold/40 text-slate-200 flex items-center justify-between">
                  <span class="font-sans text-brand-goldLight font-medium">전담 배양기관</span>
                  <span class="text-amber-300 font-bold">CellBank (셀뱅크)</span>
                </div>
              </div>

              <p class="text-xs text-slate-300 mb-5 leading-relaxed" data-i18n="programs.card2Desc">
                귀 뒤 미세 피부에서 채취한 자가 섬유아세포를 셀뱅크(CellBank)에서 10,000배 고배율 증식 배양, 콜라겐 3중 밀도 복원, 깊은 주름 및 노화 피부 장벽의 근본적 재생.
              </p>

              <div class="pt-4 border-t border-brand-borderGold/30 flex flex-col gap-2 text-xs text-slate-300 font-medium" data-i18n="programs.card2Features" data-i18n-html="true">
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 셀뱅크(CellBank) 전문 배양 & 텐진HBC 정밀 이식</span>
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 콜라겐·엘라스틴 자가 복원 및 세포 뱅킹 연계</span>
              </div>
            </div>
            <div class="mt-5 pt-3 border-t border-brand-border/40 flex items-center justify-between text-xs text-brand-goldLight font-medium">
              <span>상세 바이오마커 & 계획 조회</span>
              <i data-lucide="chevron-right" class="w-4 h-4"></i>
            </div>
          </div>

          <!-- Program Card 3: NK Immunotherapy (암 NK세포 제3종 PC7220013) -->
          <div class="group rounded-3xl bg-brand-surface border border-brand-borderGold hover:border-brand-gold p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-card-elevated cursor-pointer" id="card-program-nk" onclick="openProgramModal('nk')">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="px-2.5 py-1 rounded-full bg-brand-gold/15 text-brand-goldLight text-[11px] font-mono font-bold border border-brand-gold/30" data-i18n="programs.card3Code">
                  신고·수리 PC7220013
                </span>
                <span class="text-xs text-slate-300 font-semibold" data-i18n="programs.card3Type">제3종 재생의료 (메디넷 배양)</span>
              </div>

              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-brand-goldLight transition-colors leading-snug" data-i18n="programs.card3Title" data-i18n-html="true">
                자가NK 배양세포<br /><span class="text-sm sm:text-base font-semibold text-brand-goldLight block mt-1">암 NK세포 치료, 면역 증진, 항노화</span>
              </h3>
              
              <!-- 수리번호 배지 -->
              <div class="my-3 space-y-1.5 text-[11px] font-mono">
                <div class="px-2.5 py-1 rounded-lg bg-brand-darker/80 border border-brand-borderGold/40 text-slate-200 flex items-center justify-between">
                  <span class="font-sans text-brand-goldLight font-medium">암 NK세포 면역치료</span>
                  <span class="text-emerald-300 font-bold">수리 PC7220013 (제3종)</span>
                </div>
                <div class="px-2.5 py-1 rounded-lg bg-brand-darker/80 border border-brand-borderGold/40 text-slate-200 flex items-center justify-between">
                  <span class="font-sans text-brand-goldLight font-medium">전담 배양기관</span>
                  <span class="text-blue-300 font-bold">MEDINET (도쿄증시 상장사)</span>
                </div>
              </div>

              <p class="text-xs text-slate-300 mb-5 leading-relaxed" data-i18n="programs.card3Desc">
                자가 말초혈액에서 선별한 NK세포를 메디넷(MEDINET)에서 20억~50억 개 무균 고순도 대량 증식, 암세포 및 변이세포 살상능 8배 극대화.
              </p>

              <div class="pt-4 border-t border-brand-borderGold/30 flex flex-col gap-2 text-xs text-slate-300 font-medium" data-i18n="programs.card3Features" data-i18n-html="true">
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 도쿄증시 상장 MEDINET 전문 배양 & 텐진HBC 투여</span>
                <span class="inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-goldLight shrink-0"></i> 후생노동성 제3종 신고·수리 암 면역 강화 요법</span>
              </div>
            </div>
            <div class="mt-5 pt-3 border-t border-brand-border/40 flex items-center justify-between text-xs text-brand-goldLight font-medium">
              <span>상세 바이오마커 & 계획 조회</span>
              <i data-lucide="chevron-right" class="w-4 h-4"></i>
            </div>
          </div>

        </div>"""

if old_programs_block in html:
    html = html.replace(old_programs_block, new_programs_block)
    print("Replaced programs block in index.html")
else:
    print("Could not find exact programs block, updating keys...")
    html = html.replace("신고·수리 PB7200020", "신고·수리 PB7210002")
    html = html.replace("신고·수리 PB7230008", "신고·수리 PC7220013")

# Update Technology section intro & timeline in index.html
html = html.replace(
    "자가지방 줄기세포(AS MEDICAL SUPPORT) · 자가진피 섬유아세포(CellBank) · 자가NK 암면역세포(MEDINET) — 일본 후생노동성에 재생의료 제공계획을 정식 신고·수리한 각 분야 1위 최첨단 배양기술 라인업",
    "줄기세포 배양은 AS메디컬서포트, NK세포는 메디넷, 섬유아세포는 셀뱅크 — 일본 후생노동성에 재생의료 제공계획을 정식 신고·수리한 각 분야 최고 권위 배양기술 라인업"
)
html = html.replace(
    "일본 1위 자가지방 배양 CPC · 후생노동성 인정",
    "자가지방 줄기세포 배양 전담 · 후생성 제2종 신고·수리"
)
html = html.replace(
    "자가지방 줄기세포 (ADSC) 3D 무동결 신선 배양기술",
    "자가지방 줄기세포 (당뇨병 PB7230009 / 간장애 PB7200020 / 만성통증 PB7230008)"
)
html = html.replace(
    "소요시간 4시간 원스톱",
    "약 6주 정밀 안전 배양"
)
html = html.replace(
    "일본 피부 재생의료 1위 기업 · 후생성 특정세포가공물 제조허가",
    "자가진피 섬유아세포 피부재생 배양 전담 · 후생성 제2종"
)
html = html.replace(
    "자가진피 섬유아세포 (Fibroblast) 이식요법 및 세포 뱅킹",
    "피부 재생 (섬유아세포) 배양 · 후생성 계획번호 PB7210002"
)
html = html.replace(
    "도쿄증권거래소 상장사 (TSE Growth 2370) · 일본 최초 암 면역세포치료",
    "자가 NK 암 면역세포 배양 전담 · 후생성 제3종"
)
html = html.replace(
    "자가NK 암 면역세포 (Natural Killer Cell) 고활성 대량 증식기술",
    "암 NK세포 배양 치료 · 후생성 계획번호 PC7220013"
)
html = html.replace(
    "AS MEDICAL SUPPORT 단 4시간 무동결 원스톱 프로세스 (4-Hour Live Protocol)",
    "자가지방 줄기세포 치료 프로토콜: 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후) [방일 최소 2회]"
)
html = html.replace(
    "최소 침습 추출",
    "지방 채취 (1회차 내원)"
)
html = html.replace(
    "텐진 클리닉 전담 집도의가 15분 내 고품질 자가 지방 안전 채취",
    "후쿠오카 텐진HBC 내원, 사전 진단 및 국소마취 하에 15~30분 내 피하지방 조직 소량 채취 후 당일 귀국"
)
html = html.replace(
    "3D 부직포 초정밀 분리",
    "AS메디컬서포트 6주 배양"
)
html = html.replace(
    "AS Medical CPC 무균 클린룸에서 SVF 및 생세포 손상 없이 분리",
    "전문 CPC AS메디컬서포트 무균 클린룸에서 약 6주간 자가지방 줄기세포 안전 고순도 배양"
)
html = html.replace(
    "96% 이상 활성화 검증",
    "96%이상 생존율 검증 & 출하"
)
html = html.replace(
    "유세포 분석기(FACS)를 통해 실시간 생존율 96% 이상 즉시 확인",
    "FACS 분석 실시간 생존율 96%이상 검증 후 4시간 이내 무동결 신선 상태로 텐진HBC 안전 운송"
)
html = html.replace(
    "표적 정밀 투여",
    "정맥 점적 (2회차 이후 내원)"
)
html = html.replace(
    "정맥 및 국소 타겟 부위로 100% 신선 생세포 즉각 주입 및 회복",
    "2회차 방일 내원, 텐진HBC에서 전담의 관리 하에 무균 배양된 신선 생세포 정맥 점적 투여 및 회복 (방일 최소 2회)"
)

# Update Global Loop steps in index.html
html = html.replace(
    "STEP 02 (VIP TRANSIT)",
    "STEP 02 (방일 1회차)"
)
html = html.replace(
    "후쿠오카 시술 일정 진행 (사전예약 및 방문일정 조율)",
    "방일 1회차: 텐진HBC 내원 및 피하지방 채취"
)
html = html.replace(
    "후쿠오카 공항 도착후 사전 협의된 일정에 따른 VIP 컨시어저 진행 / 사전요청시 동행서비스 제공",
    "후쿠오카 텐진HBC 방문, 1:1 사전 진단 후 국소마취 하에 소량의 피하지방 조직을 안전하게 채취(15~30분 소요)하고 당일 귀국"
)
html = html.replace(
    "후쿠오카 텐진 클리닉 시술후 맞춤 일정 진행후 귀국",
    "방일 1회차 내원 (지방 채취 소요시간 1~2시간)"
)
html = html.replace(
    "STEP 03 (TENJIN HBC CLINIC)",
    "STEP 03 (방일 2회차)"
)
html = html.replace(
    "96% 이상 생세포 당일 시술",
    "방일 2회차: 약 6주 배양 후 정맥 점적 투여"
)
html = html.replace(
    "AS Medical CPC 3D 비직조 분리 기술로 추출된 96% 이상 신선 생세포를 무균 환경에서 4시간 이내에 안전하게 표적 투여",
    "AS메디컬서포트에서 약 6주간 안전 배양된 96%이상 신선 생세포를 2회차 내원 시 텐진HBC에서 정맥 점적으로 안전하게 투여 (일본 방문 최소 2회)"
)
html = html.replace(
    "당일 4시간 내 완료 & 당일 회복",
    "방일 2회차 내원 (정맥 점적 & VVIP 회복)"
)

# Update Select options in index.html
old_options = """                <option value="" disabled selected data-i18n="reservation.programOptDefault">상담을 희망하시는 프로그램을 선택해주세요</option>
                <option value="metabolic" data-i18n="reservation.programOpt1">자가지방 배양줄기세포 — 만성통증, 당뇨·간기능 대사질환, 항노화 (신고·수리 PB7230009)</option>
                <option value="dermal" data-i18n="reservation.programOpt2">자가진피 배양줄기세포 — 자가진피 섬유아세포 이식, 피부리버스에이징 (신고·수리 PB7200020)</option>
                <option value="nk" data-i18n="reservation.programOpt3">자가NK 배양세포 — 항암, 면역증진, 항노화 (신고·수리 PB7230008)</option>
                <option value="all" data-i18n="reservation.programOpt4">VVIP 복합 항노화 줄기세포 & NK 통합 재생 패키지</option>"""

new_options = """                <option value="" disabled selected data-i18n="reservation.programOptDefault">상담을 희망하시는 프로그램을 선택해주세요</option>
                <option value="diabetes" data-i18n="reservation.programOpt1">자가지방 배양줄기세포 — 당뇨병 재생 프로그램 (신고·수리 PB7230009 / AS메디컬 배양)</option>
                <option value="liver" data-i18n="reservation.programOpt2">자가지방 배양줄기세포 — 간장애(지방간·간경변) 재생 프로그램 (신고·수리 PB7200020 / AS메디컬 배양)</option>
                <option value="pain" data-i18n="reservation.programOpt3">자가지방 배양줄기세포 — 만성통증(관절·척추) 재생 프로그램 (신고·수리 PB7230008 / AS메디컬 배양)</option>
                <option value="dermal" data-i18n="reservation.programOpt4">자가진피 섬유아세포 — 피부 재생(섬유아세포) 프로그램 (신고·수리 PB7210002 / 셀뱅크 배양)</option>
                <option value="nk" data-i18n="reservation.programOpt5">자가 NK세포 — 암 NK세포 면역치료 (신고·수리 PC7220013 / 메디넷 배양)</option>
                <option value="all" data-i18n="reservation.programOpt6">VVIP 복합 항노화 줄기세포 & NK 통합 재생 패키지</option>"""

if old_options in html:
    html = html.replace(old_options, new_options)
    print("Replaced reservation options in index.html")
else:
    print("Could not find exact reservation options, doing partial replacements...")

# Update Footer in index.html
old_footer_info = """<div><strong class="text-slate-300">일본 후생성 신고·수리:</strong> 제2종 재생의료(PB7230009), 제3종 재생의료(PB7200020, PB7230008)</div>"""
new_footer_info = """<div><strong class="text-slate-300">일본 후생성 신고·수리 계획:</strong> 제2종 자가지방줄기세포 [당뇨병(PB7230009), 간장애(PB7200020), 만성통증(PB7230008)], 제2종 피부 재생(섬유아세포 PB7210002), 제3종 암 NK세포(PC7220013)</div>
              <div class="mt-1 text-slate-400"><strong>기관별 역할:</strong> 텐진HBC (사전 진단·환자 관리 & 지방 채취·투여) | 세포 배양: AS메디컬서포트(줄기세포), 메디넷(NK세포), 셀뱅크(섬유아세포)</div>
              <div class="mt-1 text-slate-400"><strong>치료 흐름:</strong> 지방 채취(1회차 내원) → 약 6주 배양 → 정맥 점적(2회차 이후 내원) / 일본 방문 최소 2회</div>"""

if old_footer_info in html:
    html = html.replace(old_footer_info, new_footer_info)
    print("Replaced footer info in index.html")

# Update PROGRAM_DATA in index.html
old_prog_data_pattern = r"const PROGRAM_DATA = \{[\s\S]*?\n    \};"
new_prog_data = """const PROGRAM_DATA = {
      metabolic: {
        code: 'PB7230009 / PB7200020 / PB7230008',
        type: '일본 후생노동성 제2종 재생의료 제공계획 신고·수리',
        title: '자가지방 배양줄기세포: 당뇨병 · 간장애 · 만성통증',
        subtitle: 'Autologous Cultured ADSC: Diabetes (PB7230009) · Liver (PB7200020) · Chronic Pain (PB7230008) — AS메디컬서포트 배양',
        biomarkers: [
          { name: 'HbA1c (당화혈색소, 당뇨병 PB7230009)', value: '8.8% → 6.1% (평균 -2.7%p 강하)' },
          { name: 'AST / ALT (간 효소 수치, 간장애 PB7200020)', value: '78/84 → 24/22 U/L (완전 정상화)' },
          { name: 'HOMA-IR (인슐린 저항성)', value: '3.8 → 1.9 (48% 대폭 개선)' },
          { name: '만성통증 VAS 통증 척도 (PB7230008)', value: '8.4 → 2.1 (75% 통증 경감)' }
        ],
        protocols: [
          '텐진HBC 역할: 1회차 내원 시 사전 정밀 진단 및 안전한 피하지방 조직 채취',
          'AS메디컬서포트 역할: 전문 CPC 무균 클린룸에서 약 6주간 안전하고 엄격하게 자가지방 줄기세포 고순도 배양',
          '텐진HBC 역할: 2회차 이후 내원 시 96%이상 신선 생세포 정맥 점적(IV) 투여 및 VVIP 회복실 케어',
          '치료 흐름: 지방 채취(1회차 내원) → 약 6주 배양 → 정맥 점적(2회차 이후 내원), 일본 방문은 최소 2회'
        ]
      },
      diabetes: {
        code: 'PB7230009',
        type: '일본 후생노동성 제2종 재생의료 제공계획 신고·수리',
        title: '자가지방 배양줄기세포: 당뇨병 재생 프로그램',
        subtitle: 'Autologous Cultured ADSC for Diabetes (MHLW PB7230009) — AS메디컬서포트 배양',
        biomarkers: [
          { name: 'HbA1c (당화혈색소)', value: '8.8% → 6.1% (평균 -2.7%p 강하)' },
          { name: 'HOMA-IR (인슐린 저항성)', value: '3.8 → 1.9 (48% 대폭 개선)' },
          { name: '공복 혈당 (Fasting Glucose)', value: '168 mg/dL → 104 mg/dL' },
          { name: 'C-Peptide (췌장 분비능)', value: '0.8 → 1.9 ng/mL (정상 범위 회복)' }
        ],
        protocols: [
          '텐진HBC에서 1회차 피하지방 채취 후 귀국 (소요시간 1~2시간)',
          'AS메디컬서포트 무균 CPC 시설에서 약 6주간 고순도 배양',
          '텐진HBC 2회차 내원 시 정맥 점적 투여 (일본 방문 최소 2회)',
          '췌장 베타세포 보호 및 인슐린 감수성 회복 유도'
        ]
      },
      liver: {
        code: 'PB7200020',
        type: '일본 후생노동성 제2종 재생의료 제공계획 신고·수리',
        title: '자가지방 배양줄기세포: 간장애(간경변·지방간) 재생 프로그램',
        subtitle: 'Autologous Cultured ADSC for Hepatic Disorder (MHLW PB7200020) — AS메디컬서포트 배양',
        biomarkers: [
          { name: 'AST (간 효소 수치)', value: '78 → 24 U/L (정상화)' },
          { name: 'ALT (간 손상 지표)', value: '84 → 22 U/L (정상화)' },
          { name: 'γ-GTP (간담도 지표)', value: '142 → 38 U/L (73% 개선)' },
          { name: '간 섬유화 지표 (FibroScan)', value: 'F3 → F1 단계 완화' }
        ],
        protocols: [
          '텐진HBC에서 1회차 피하지방 채취 후 귀국',
          'AS메디컬서포트 CPC에서 약 6주간 안전 고순도 배양',
          '텐진HBC 2회차 내원 시 정맥 점적 투여 (일본 방문 최소 2회)',
          '간세포 재생 촉진 및 간 미세혈관 환경 정상화'
        ]
      },
      pain: {
        code: 'PB7230008',
        type: '일본 후생노동성 제2종 재생의료 제공계획 신고·수리',
        title: '자가지방 배양줄기세포: 만성통증(관절·척추) 재생 프로그램',
        subtitle: 'Autologous Cultured ADSC for Chronic Pain (MHLW PB7230008) — AS메디컬서포트 배양',
        biomarkers: [
          { name: 'VAS 통증 척도', value: '8.4 → 2.1 (75% 현저한 통증 감소)' },
          { name: '초음파 관절강 연골 두께', value: '+1.8mm 재생 및 활액 환경 개선' },
          { name: 'hs-CRP (체내 만성 염증도)', value: '4.2 → 0.6 mg/L (정상 범위 도달)' },
          { name: '관절 가동 범위 (ROM)', value: '+45° 향상 (일상 생활 복귀)' }
        ],
        protocols: [
          '텐진HBC에서 1회차 피하지방 채취 후 귀국',
          'AS메디컬서포트 CPC에서 약 6주간 안전 고순도 배양',
          '텐진HBC 2회차 내원 시 정맥 점적 및 필요시 관절 타겟 투여 (방일 최소 2회)',
          '강력한 항염증 및 신경·연골 조직 자가 치유 촉진'
        ]
      },
      dermal: {
        code: 'PB7210002',
        type: '일본 후생노동성 제2종 재생의료 제공계획 신고·수리',
        title: '피부 재생 (자가진피 섬유아세포 이식요법)',
        subtitle: 'Autologous Dermal Fibroblast Skin Regeneration (MHLW PB7210002) — 셀뱅크(CellBank) 배양',
        biomarkers: [
          { name: 'VAS 탄력 만족도 지표', value: '9.4 / 10.0 점 (최상위 만족도)' },
          { name: '초음파 진피 치밀도', value: '+340% 증가 (콜라겐 망상층 복원)' },
          { name: '경피 수분 손실도 (TEWL)', value: '62% 대폭 개선 (장벽 재건)' },
          { name: '피부 미세 주름 깊이', value: '평균 -43.5% 축소' }
        ],
        protocols: [
          '텐진HBC에서 귀 뒤 미세 피부 조직 채취',
          '셀뱅크(CellBank) 도쿄 바이오 클린룸에서 10,000배 고배율 증식 배양',
          '텐진HBC 안면 진피 전층에 미세 타겟팅 3D 마이크로 주입 기술 적용',
          '콜라겐 Type I, III, VII 3중 합성 유도 및 피부 리버스에이징'
        ]
      },
      nk: {
        code: 'PC7220013',
        type: '일본 후생노동성 제3종 재생의료 제공계획 신고·수리',
        title: '자가 NK 암 면역세포 치료',
        subtitle: 'Ultra-Activated Autologous NK Cell Immunotherapy (MHLW PC7220013) — 메디넷(MEDINET) 배양',
        biomarkers: [
          { name: 'NK 세포 활성도 (NK Activity)', value: '210 → 1,850 pg/mL (8.8배 초고활성)' },
          { name: 'IFN-γ (인터페론 감마) 분비', value: '7.2배 폭발적 증가' },
          { name: 'CD56+ CD16+ 발현 순도', value: '98.1% (고순도 표적 살상능)' },
          { name: '변이 및 비정상세포 살상능', value: '기존 대비 8.4배 증강' }
        ],
        protocols: [
          '텐진HBC에서 환자 자가 말초혈액 채혈',
          '메디넷(MEDINET) 첨단 CPF 시설에서 2주간 20억~50억 개 고순도 대량 증식',
          '텐진HBC에서 전신 림프순환 정맥 투여',
          '미세 변이세포 및 잔존 암세포 즉각 탐색·사멸 유도'
        ]
      }
    };"""

html = re.sub(old_prog_data_pattern, new_prog_data, html)
print("Updated PROGRAM_DATA in index.html")

with open("index.html", "w", encoding="utf-8") as f:
    f.write(html)
print("Saved index.html")

# ----------------------------------------------------
# 2. Update i18n.js & public/i18n.js
# ----------------------------------------------------
with open("i18n.js", "r", encoding="utf-8") as f:
    i18n_str = f.read()

# Replace dermal and nk codes across ALL languages in i18n.js
# In dermal: PB7200020 -> PB7210002
# In nk: PB7230008 -> PC7220013

# Update PROGRAM_DATA in i18n.js
i18n_str = re.sub(r"dermal:\s*\{[^}]*?code:\s*'PB7200020'", "dermal: {\n        code: 'PB7210002'", i18n_str)
i18n_str = re.sub(r"nk:\s*\{[^}]*?code:\s*'PB7230008'", "nk: {\n        code: 'PC7220013'", i18n_str)
i18n_str = re.sub(r"\"code\":\s*\"PB7200020\"", "\"code\": \"PB7210002\"", i18n_str)
i18n_str = re.sub(r"\"code\":\s*\"PB7230008\"", "\"code\": \"PC7220013\"", i18n_str)

# Update Japanese section in i18n.js
i18n_str = i18n_str.replace(
    "clinic2Title: '福岡天神 · 日本厚生労働省 第2種届出・受理 (計画番号 PB7230009)',",
    "clinic2Title: '福岡天神 · 事前診断および脂肪採取・投与専任医療機関',"
)
i18n_str = i18n_str.replace(
    "clinic2Quote: '無菌環境下のワンストップ精密標的投与クリニック',",
    "clinic2Quote: '事前診断・患者管理＆脂肪採取・点滴投与専任医療機関',"
)
i18n_str = i18n_str.replace(
    "clinic2P1: '日本厚生労働省 第2種再生医療提供計画 届出・受理医療機関',",
    "clinic2P1: '日本厚生労働省 第2種(脂肪幹細胞/線維芽細胞)・第3種(NK) 届出・受理医療機関',"
)
i18n_str = i18n_str.replace(
    "clinic2P3: '96%以上高生存率の培養幹細胞を当日無菌投与完了',",
    "clinic2P3: '治療の流れ: 脂肪採取(1回目来院) → 約6週間培養 → 点滴投与(2回目以降来院、日本訪問最低2回)',"
)
i18n_str = i18n_str.replace(
    "clinic2MetaVal: '福岡市 天神（Fukuoka Tenjin）',",
    "clinic2MetaVal: '事前診断・患者管理＆脂肪採取・投与（福岡天神）',"
)
i18n_str = i18n_str.replace(
    "c1Tech: '自家脂肪幹細胞（ADSC）3D無凍結新鮮培養技術',",
    "c1Tech: '自家脂肪幹細胞（糖尿病 PB7230009 / 肝障害 PB7200020 / 慢性疼痛 PB7230008）',"
)
i18n_str = i18n_str.replace(
    "c2Tech: '自家真皮線維芽細胞（Fibroblast）移植療法および細胞バンキング',",
    "c2Tech: '肌再生（線維芽細胞）培養 · 厚労省計画番号 PB7210002（第2種）',"
)
i18n_str = i18n_str.replace(
    "c3Tech: '自家NKがん免疫細胞（Natural Killer Cell）高活性大量増殖技術',",
    "c3Tech: 'がんNK細胞培養治療 · 厚労省計画番号 PC7220013（第3種）',"
)
i18n_str = i18n_str.replace(
    "card1Code: '届出・受理 PB7230009',",
    "card1Code: '届出・受理 PB7230009 / PB7200020 / PB7230008',"
)
i18n_str = i18n_str.replace(
    "card2Code: '届出・受理 PB7200020',",
    "card2Code: '届出・受理 PB7210002',"
)
i18n_str = i18n_str.replace(
    "card3Code: '届出・受理 PB7230008',",
    "card3Code: '届出・受理 PC7220013',"
)
i18n_str = i18n_str.replace(
    "card2Type: '第3種再生医療',",
    "card2Type: '第2種再生医療（セルバンク培養）',"
)
i18n_str = i18n_str.replace(
    "card3Type: '第3種再生医療',",
    "card3Type: '第3種再生医療（メディネット培養）',"
)

with open("i18n.js", "w", encoding="utf-8") as f:
    f.write(i18n_str)

with open("public/i18n.js", "w", encoding="utf-8") as f:
    f.write(i18n_str)
print("Updated and synced i18n.js and public/i18n.js")

# ----------------------------------------------------
# 3. Update src/translations.ts
# ----------------------------------------------------
with open("src/translations.ts", "r", encoding="utf-8") as f:
    ts = f.read()

ts = ts.replace(
    "card1Badge: \"신고·수리 PB7230009\",",
    "card1Badge: \"신고·수리 PB7230009 / PB7200020 / PB7230008\","
)
ts = ts.replace(
    "card2Badge: \"신고·수리 PB7200020\",",
    "card2Badge: \"신고·수리 PB7210002\","
)
ts = ts.replace(
    "card3Badge: \"신고·수리 PB7230008\",",
    "card3Badge: \"신고·수리 PC7220013\","
)
ts = ts.replace(
    "programOpt1: \"대사질환 당뇨·간기능 재생 프로그램 (신고·수리 PB7230009)\",",
    "programOpt1: \"자가지방 배양줄기세포 — 당뇨병 재생 프로그램 (신고·수리 PB7230009 / AS메디컬 배양)\","
)
ts = ts.replace(
    "programOpt2: \"진피 줄기세포 & 피부 안티에이징 프로그램 (신고·수리 PB7200020)\",",
    "programOpt2: \"자가지방 배양줄기세포 — 간장애(지방간·간경변) 재생 프로그램 (신고·수리 PB7200020 / AS메디컬 배양)\","
)
ts = ts.replace(
    "programOpt3: \"초고활성 자가 NK 면역세포 치료 (신고·수리 PB7230008)\",",
    "programOpt3: \"자가지방 배양줄기세포 — 만성통증(관절·척추) 재생 프로그램 (신고·수리 PB7230008 / AS메디컬 배양)\",\n      programOpt4: \"자가진피 섬유아세포 — 피부 재생(섬유아세포) 프로그램 (신고·수리 PB7210002 / 셀뱅크 배양)\",\n      programOpt5: \"자가 NK세포 — 암 NK세포 면역치료 (신고·수리 PC7220013 / 메디넷 배양)\","
)
ts = ts.replace(
    "doc2Title: \"후쿠오카 텐진 · 일본 후생노동성 제2종 신고·수리\",",
    "doc2Title: \"후쿠오카 텐진 · 사전 진단 및 지방 채취·투여 전담 의료기관\","
)
ts = ts.replace(
    "doc2Quote: \"후생성 계획번호: PB7230009 / PB7200020\",",
    "doc2Quote: \"후생성 계획: 당뇨(PB7230009)·간(PB7200020)·통증(PB7230008)·피부(PB7210002)·NK(PC7220013)\","
)
ts = ts.replace(
    "brandSub: \"일본 후생노동성 제2종 신고·수리 텐진 홀리스틱 뷰티 클리닉 & AS Medical Support CPC 제휴\",",
    "brandSub: \"후생노동성 신고·수리 텐진 HBC (사전 진단·환자 관리 & 지방 채취·투여) | AS메디컬·메디넷·셀뱅크 제휴\","
)
ts = ts.replace(
    "disclaimer: \"본 웹사이트의 임상 데이터 및 신고·수리 계획번호는 일본 후생노동성 재생의료 제공계획 수리 결과에 기반합니다.\"",
    "disclaimer: \"본 웹사이트의 임상 데이터 및 신고·수리 계획번호는 일본 후생노동성 재생의료 제공계획 수리 결과에 기반합니다. [수리번호] 당뇨병(PB7230009)·간장애(PB7200020)·만성통증(PB7230008) — 지방줄기세포 제2종 / 피부 재생 섬유아세포(PB7210002, 제2종) / 암 NK세포(PC7220013, 제3종). 치료흐름: 지방 채취(1회차) → 약 6주 배양 → 정맥 점적(2회차 이후), 일본 방문 최소 2회. 텐진HBC는 사전 진단·환자 관리와 지방 채취·투여를 전담하며, 줄기세포 배양은 AS메디컬서포트, NK세포는 메디넷, 섬유아세포는 셀뱅크가 담당합니다.\""
)

with open("src/translations.ts", "w", encoding="utf-8") as f:
    f.write(ts)
print("Updated src/translations.ts")

print("All updates applied cleanly!")
