export type TemplateType =
  | 'dashboard' | 'kpi' | 'stat' | 'bar' | 'pie' | 'line'
  | 'area' | 'pyramid' | 'workflow' | 'steps' | 'cycle'
  | 'radar' | 'h_timeline' | 'roadmap' | 'gantt' | 'matrix'
  | 'vs' | 'pros_cons' | 'table' | 'tree' | 'grid'
  | 'cards' | 'mixed' | 'gap' | 'bmc' | 'stacked_bar'
  | 'checklist' | 'progress' | 'three_col'

export interface Template {
  id: string
  name: string
  cat: string
  bg: string
  text: string
  accent: string
  sec: string
  dc: string[]
  mood: string
  viz: string
  layout: string
  chars: string[]
  type: TemplateType
}

export const CATEGORIES = [
  '전체', '스마트팩토리/DX', 'AX·AI 전환', '컨설팅 보고서',
  '프로세스/공정', '비교 분析', '타임라인/로드맵', '데이터/KPI',
  '교육/학습', '글로벌/협력', '성과/트렌드', '전문가 보고서', '크리에이티브',
]

export const DEFAULT_TEMPLATES: Template[] = [
  // ── 스마트팩토리/DX ──────────────────────────────────────
  { id:'sf_dashboard', name:'스마트팩토리 대시보드', cat:'스마트팩토리/DX',
    bg:'#0B1120', text:'#E2E8F0', accent:'#38BDF8', sec:'#1E293B',
    dc:['#38BDF8','#34D399','#FBBF24','#F472B6'],
    mood:'Siemens MindSphere 관제 대시보드',
    viz:'OEE 게이지 + 생산량 바 + KPI 카드',
    layout:'상단 KPI 4개 + 중앙 라인차트 + 하단 알림',
    chars:['OEE/MTBF/MTTR','실시간 센서','알림 인디케이터','생산량 추이'], type:'dashboard' },

  { id:'dx_maturity', name:'DX 성숙도 모델', cat:'스마트팩토리/DX',
    bg:'#FFFFFF', text:'#1E293B', accent:'#0EA5E9', sec:'#F0F9FF',
    dc:['#0EA5E9','#38BDF8','#7DD3FC','#BAE6FD','#E0F2FE'],
    mood:'McKinsey DX Maturity, Gartner 성숙도',
    viz:'5단계 피라미드 성숙도 레벨',
    layout:'Level 1~5 계층 + 각 단계 설명',
    chars:['디지털화→디지털전환','Level 1~5','역량 기술','진단 체크리스트'], type:'pyramid' },

  { id:'iiot_architecture', name:'IIoT 아키텍처', cat:'스마트팩토리/DX',
    bg:'#0F172A', text:'#F1F5F9', accent:'#22D3EE', sec:'#1E293B',
    dc:['#22D3EE','#A78BFA','#34D399','#FB923C'],
    mood:'AWS IoT, Azure IoT Hub 아키텍처',
    viz:'현장→엣지→클라우드→분석 4계층 플로우',
    layout:'계층별 서비스 + 데이터 흐름 화살표',
    chars:['센서/PLC 레이어','엣지 게이트웨이','클라우드 플랫폼','분석/BI 레이어'], type:'workflow' },

  { id:'oee_breakdown', name:'OEE 분해 분석', cat:'스마트팩토리/DX',
    bg:'#FFFFFF', text:'#1F2937', accent:'#059669', sec:'#ECFDF5',
    dc:['#059669','#F59E0B','#DC2626','#6366F1'],
    mood:'TPM, 생산효율 분석 보고서',
    viz:'OEE = 가용률 × 성능률 × 품질률 도넛',
    layout:'3요소 도넛 + 손실 유형 분류',
    chars:['가용률','성능률','품질률','6대 로스 분류'], type:'pie' },

  { id:'digital_twin', name:'디지털 트윈', cat:'스마트팩토리/DX',
    bg:'#1A1A2E', text:'#EAEAEA', accent:'#A855F7', sec:'#16213E',
    dc:['#A855F7','#22D3EE','#F59E0B','#34D399'],
    mood:'Siemens Digital Twin 솔루션 개념도',
    viz:'물리 현실 ↔ 디지털 가상 미러링',
    layout:'좌(물리공장) ↔ 우(디지털트윈) 대칭',
    chars:['실시간 동기화','시뮬레이션','예측 유지보수','최적화 피드백'], type:'vs' },

  { id:'cbm_flow', name:'예지보전(CBM) 흐름', cat:'스마트팩토리/DX',
    bg:'#FFFFFF', text:'#0F172A', accent:'#7C3AED', sec:'#F5F3FF',
    dc:['#7C3AED','#0891B2','#059669','#F59E0B'],
    mood:'PdM, Condition-Based Maintenance',
    viz:'센서수집→분석→예측→조치 4단계',
    layout:'4단계 쉐브론 + 단계별 기술 설명',
    chars:['센서 데이터 수집','이상 탐지 AI','고장 예측','선제적 조치'], type:'steps' },

  { id:'lean_8waste', name:'Lean 8대 낭비', cat:'스마트팩토리/DX',
    bg:'#FFFBEB', text:'#78350F', accent:'#D97706', sec:'#FEF3C7',
    dc:['#D97706','#DC2626','#059669','#2563EB','#7C3AED','#F59E0B'],
    mood:'Toyota Production System, Lean Manufacturing',
    viz:'8대 낭비 아이콘 카드 그리드',
    layout:'낭비 유형 8개 + TIMWOODS 약어',
    chars:['과잉생산','재고','운반','동작','대기','불량'], type:'grid' },

  { id:'pdca_cycle', name:'PDCA 사이클', cat:'스마트팩토리/DX',
    bg:'#FFFFFF', text:'#1F2937', accent:'#0891B2', sec:'#ECFEFF',
    dc:['#0891B2','#7C3AED','#059669','#F59E0B'],
    mood:'PDCA, Deming Cycle 지속 개선',
    viz:'계획→실행→확인→조치 4단계 순환',
    layout:'4분면 원형 순환 다이어그램',
    chars:['Plan 계획','Do 실행','Check 확인','Act 조치'], type:'cycle' },

  // ── AX·AI 전환 ────────────────────────────────────────────
  { id:'ai_roadmap', name:'AI 공장 전환 로드맵', cat:'AX·AI 전환',
    bg:'#0F172A', text:'#F8FAFC', accent:'#A855F7', sec:'#1E293B',
    dc:['#A855F7','#22D3EE','#F59E0B','#34D399'],
    mood:'AI 전환(AX) 전략 로드맵, McKinsey AI',
    viz:'단기/중기/장기 AI 도입 로드맵',
    layout:'3단계 로드맵 + 기술 마일스톤',
    chars:['기반구축→도입→최적화','기술별 우선순위','ROI 예측','조직 역량'], type:'roadmap' },

  { id:'ai_use_cases', name:'AI 활용 사례 맵', cat:'AX·AI 전환',
    bg:'#FFFFFF', text:'#1F2937', accent:'#6366F1', sec:'#EEF2FF',
    dc:['#6366F1','#EC4899','#14B8A6','#F97316','#10B981'],
    mood:'제조업 AI 활용 사례, Deloitte AI 현황',
    viz:'도입용이성 × 가치 2×2 매트릭스',
    layout:'사분면 AI 사례 포지셔닝 맵',
    chars:['예지보전','품질검사','수요예측','공정최적화','물류AI'], type:'matrix' },

  { id:'ax_roi', name:'AX 투자 효과(ROI)', cat:'AX·AI 전환',
    bg:'#FFFFFF', text:'#1F2937', accent:'#059669', sec:'#ECFDF5',
    dc:['#059669','#0891B2','#F59E0B','#DC2626'],
    mood:'AI 투자 ROI 분석, BCG AI 수익성 보고서',
    viz:'투자비용 vs 효과 비교 바 차트',
    layout:'투자 대비 효과 바 + ROI % 표시',
    chars:['초기 투자','연간 절감','매출 증대','ROI 기간'], type:'bar' },

  { id:'ml_ops', name:'MLOps 파이프라인', cat:'AX·AI 전환',
    bg:'#0D1117', text:'#C9D1D9', accent:'#3FB950', sec:'#161B22',
    dc:['#3FB950','#58A6FF','#D29922','#F85149'],
    mood:'MLOps, Kubeflow, MLflow 파이프라인',
    viz:'데이터→학습→평가→배포→모니터링',
    layout:'단계별 파이프라인 + 자동화 포인트',
    chars:['데이터 파이프라인','모델 학습','A/B 테스트','모델 드리프트'], type:'workflow' },

  { id:'data_flywheel', name:'AI 데이터 플라이휠', cat:'AX·AI 전환',
    bg:'#0F172A', text:'#F8FAFC', accent:'#34D399', sec:'#1E293B',
    dc:['#34D399','#22D3EE','#A78BFA','#F59E0B','#F472B6'],
    mood:'AI 선순환 구조, Data Flywheel 개념',
    viz:'데이터→모델→예측→피드백 순환',
    layout:'5단계 순환 + 가속 효과 설명',
    chars:['데이터 수집','모델 학습','서비스 적용','피드백 루프','선순환'], type:'cycle' },

  // ── 컨설팅 보고서 ────────────────────────────────────────
  { id:'exec_summary', name:'경영진 요약 보고서', cat:'컨설팅 보고서',
    bg:'#FFFFFF', text:'#0F172A', accent:'#0EA5E9', sec:'#F1F5F9',
    dc:['#0EA5E9','#059669','#F59E0B','#DC2626'],
    mood:'McKinsey Executive Summary, 경영진 보고',
    viz:'핵심 발견 3개 + KPI 카드 + 권고사항',
    layout:'상단 핵심지표 → 중앙 분석 → 하단 권고',
    chars:['핵심 발견','현황 지표','문제 원인','권고 사항'], type:'stat' },

  { id:'gap_roadmap', name:'갭 분析 & 로드맵', cat:'컨설팅 보고서',
    bg:'#FFFFFF', text:'#1E293B', accent:'#7C3AED', sec:'#F5F3FF',
    dc:['#7C3AED','#F59E0B','#059669','#DC2626'],
    mood:'Gap Analysis + Roadmap, 전략 컨설팅',
    viz:'현재 수준 vs 목표 수준 갭 바 + 로드맵',
    layout:'갭 분析 상단 + 로드맵 하단',
    chars:['현재 수준','목표 수준','갭 크기','개선 로드맵'], type:'gap' },

  { id:'issue_tree', name:'이슈 트리', cat:'컨설팅 보고서',
    bg:'#FFFFFF', text:'#374151', accent:'#DC2626', sec:'#FEF2F2',
    dc:['#DC2626','#F59E0B','#0891B2','#059669'],
    mood:'MECE 이슈 트리, BCG 문제 분해',
    viz:'핵심 문제 → 원인 분해 트리',
    layout:'루트 문제 → 중간 원인 → 세부 원인',
    chars:['MECE 구조','문제 분해','원인 계층','우선순위'], type:'tree' },

  { id:'roi_analysis', name:'ROI 분析 보고서', cat:'컨설팅 보고서',
    bg:'#FFFFFF', text:'#0F172A', accent:'#059669', sec:'#ECFDF5',
    dc:['#059669','#2563EB','#F59E0B','#DC2626'],
    mood:'투자 수익성 분析, Business Case ROI',
    viz:'투자비용 + NPV + 회수기간 + IRR 혼합',
    layout:'재무 지표 카드 + 손익분기 라인 차트',
    chars:['초기 투자','NPV','IRR','손익분기 기간'], type:'mixed' },

  { id:'risk_register', name:'리스크 매트릭스', cat:'컨설팅 보고서',
    bg:'#FFFFFF', text:'#1F2937', accent:'#DC2626', sec:'#FEF2F2',
    dc:['#16A34A','#F59E0B','#EF4444','#DC2626'],
    mood:'프로젝트 리스크 관리, PMBOK 리스크 매트릭스',
    viz:'5×5 리스크 영향 × 발생 확률 히트맵',
    layout:'매트릭스 + 리스크 항목 표시',
    chars:['리스크 ID','발생 확률','영향도','완화 전략'], type:'matrix' },

  { id:'implementation_plan', name:'실행 계획표', cat:'컨설팅 보고서',
    bg:'#FFFFFF', text:'#374151', accent:'#4F46E5', sec:'#EEF2FF',
    dc:['#4F46E5','#0891B2','#059669','#F59E0B','#DC2626'],
    mood:'실행 계획, 과제별 일정 간트차트',
    viz:'과제별 기간 간트 바 + 담당자',
    layout:'과제 리스트 + 기간 간트 차트',
    chars:['과제 분류','기간 배분','담당자','마일스톤'], type:'gantt' },

  // ── 프로세스/공정 ────────────────────────────────────────
  { id:'value_stream', name:'가치흐름지도(VSM)', cat:'프로세스/공정',
    bg:'#FFFBEB', text:'#78350F', accent:'#D97706', sec:'#FEF3C7',
    dc:['#D97706','#DC2626','#059669','#2563EB'],
    mood:'Value Stream Mapping, Lean 도구',
    viz:'고객→생산→공급업체 전체 흐름 + 재고/시간',
    layout:'공급업체~고객 전체 VSM',
    chars:['Push/Pull 화살표','재고 삼각형','리드타임','부가가치 시간'], type:'workflow' },

  { id:'fmea', name:'FMEA 分析', cat:'프로세스/공정',
    bg:'#FFFFFF', text:'#1F2937', accent:'#DC2626', sec:'#FEF2F2',
    dc:['#16A34A','#F59E0B','#EF4444','#DC2626'],
    mood:'FMEA, 고장 유형 영향 分析',
    viz:'고장 유형 × 심각도/발생도/검출도 RPN 표',
    layout:'FMEA 워크시트 형식',
    chars:['고장 유형','잠재 영향','RPN 점수','개선 조치'], type:'table' },

  { id:'takt_time', name:'택트타임 分析', cat:'프로세스/공정',
    bg:'#FFFFFF', text:'#1E293B', accent:'#0EA5E9', sec:'#F0F9FF',
    dc:['#0EA5E9','#EF4444','#F59E0B','#10B981'],
    mood:'택트타임 vs 사이클타임 생산 分析',
    viz:'공정별 사이클타임 바 + 택트타임 기준선',
    layout:'공정별 바 차트 + 병목 공정 표시',
    chars:['택트타임 기준선','사이클타임 바','병목 공정 강조','여유율'], type:'bar' },

  { id:'pareto', name:'불량 파레토 分析', cat:'프로세스/공정',
    bg:'#FFFFFF', text:'#1F2937', accent:'#DC2626', sec:'#FEF2F2',
    dc:['#DC2626','#F59E0B','#2563EB','#059669'],
    mood:'파레토 차트, 80/20 불량 원인 分析',
    viz:'불량 유형별 바 + 누적 % 라인 (파레토)',
    layout:'바 차트 + 누적선 + 80% 기준선',
    chars:['불량 유형','발생 건수','누적 %','중점 관리 대상'], type:'bar' },

  // ── 비교 分析 ────────────────────────────────────────────
  { id:'make_buy', name:'Make vs Buy 分析', cat:'비교 分析',
    bg:'#FFFFFF', text:'#1F2937', accent:'#2563EB', sec:'#DBEAFE',
    dc:['#2563EB','#DC2626','#059669','#F59E0B'],
    mood:'자체 개발 vs 외주 구매 의사결정',
    viz:'Make 장단점 vs Buy 장단점 좌우 비교',
    layout:'좌(직접제조) vs 우(외주구매) 비교',
    chars:['비용 비교','통제 수준','품질 관리','납기 유연성'], type:'pros_cons' },

  { id:'erp_compare', name:'ERP 시스템 비교', cat:'비교 分析',
    bg:'#FFFFFF', text:'#1E293B', accent:'#0050B3', sec:'#E6F4FF',
    dc:['#0050B3','#FF8C00','#0078D4','#00A650'],
    mood:'SAP vs Oracle vs Microsoft ERP 비교',
    viz:'4개 ERP 시스템 기능 레이더 비교',
    layout:'레이더 차트 + 항목별 강약점',
    chars:['기능 완성도','제조 특화','가격','한국 지원','구축 기간'], type:'radar' },

  { id:'cloud_onprem', name:'클라우드 vs On-Premise', cat:'비교 分析',
    bg:'#FFFFFF', text:'#1E293B', accent:'#0EA5E9', sec:'#F0F9FF',
    dc:['#0EA5E9','#374151','#059669','#F59E0B'],
    mood:'Cloud vs On-Premise 인프라 비교',
    viz:'비용/유연성/보안/관리 항목별 비교',
    layout:'클라우드 vs On-Prem 대칭 비교',
    chars:['TCO 비교','확장 유연성','보안 통제','운영 복잡성'], type:'vs' },

  // ── 타임라인/로드맵 ──────────────────────────────────────
  { id:'dx_roadmap', name:'DX 전환 로드맵', cat:'타임라인/로드맵',
    bg:'#FFFFFF', text:'#0F172A', accent:'#2563EB', sec:'#DBEAFE',
    dc:['#2563EB','#7C3AED','#059669','#F59E0B'],
    mood:'3년 DX 전환 로드맵, 단계별 추진 계획',
    viz:'3년 분기별 DX 이니셔티브 로드맵',
    layout:'기반→도입→확산→최적화 단계 로드맵',
    chars:['기반 구축','파일럿 도입','전사 확산','지속 최적화'], type:'roadmap' },

  { id:'sf_journey', name:'스마트팩토리 여정', cat:'타임라인/로드맵',
    bg:'#0F172A', text:'#F8FAFC', accent:'#F59E0B', sec:'#1E293B',
    dc:['#F59E0B','#22D3EE','#A78BFA','#34D399'],
    mood:'스마트팩토리 구축 여정, 단계별 발전',
    viz:'기초→연결→가시화→분析→자율 5단계',
    layout:'스마트팩토리 성숙도 단계 타임라인',
    chars:['기초 자동화','연결성 구축','데이터 가시화','AI 分析','자율 운영'], type:'h_timeline' },

  { id:'five_year', name:'5개년 경영 계획', cat:'타임라인/로드맵',
    bg:'#FFFFFF', text:'#1F2937', accent:'#1E40AF', sec:'#DBEAFE',
    dc:['#1E40AF','#0891B2','#059669','#F59E0B','#DC2626'],
    mood:'중장기 경영 계획, 5개년 전략 로드맵',
    viz:'연도별 전략 목표 및 추진 과제 로드맵',
    layout:'5년간 연도별 전략 마일스톤',
    chars:['연도별 목표','핵심 과제','투자 계획','성과 지표'], type:'roadmap' },

  // ── 데이터/KPI ────────────────────────────────────────────
  { id:'mfg_kpi', name:'제조 핵심 KPI', cat:'데이터/KPI',
    bg:'#FFFFFF', text:'#0F172A', accent:'#0EA5E9', sec:'#F0F9FF',
    dc:['#0EA5E9','#059669','#F59E0B','#DC2626'],
    mood:'제조 성과 KPI 대시보드',
    viz:'생산량/OEE/불량률/납기달성률 KPI 카드',
    layout:'4대 KPI 카드 + 트렌드 미니 차트',
    chars:['생산 목표 달성','OEE','불량률','납기 준수율'], type:'kpi' },

  { id:'cost_structure', name:'원가 구조 分析', cat:'데이터/KPI',
    bg:'#FFFFFF', text:'#1E293B', accent:'#6366F1', sec:'#EEF2FF',
    dc:['#6366F1','#0891B2','#059669','#F59E0B','#DC2626'],
    mood:'제품 원가 구조, BOM 원가 分析',
    viz:'원가 구성 스택 바 (재료/노무/제조간접)',
    layout:'원가 구성 + 년도별 추이 + 경쟁사 비교',
    chars:['재료비','노무비','제조간접비','판관비','이익'], type:'stacked_bar' },

  { id:'carbon_emission', name:'탄소 배출 현황', cat:'데이터/KPI',
    bg:'#022C22', text:'#ECFDF5', accent:'#10B981', sec:'#064E3B',
    dc:['#10B981','#34D399','#FBBF24','#F87171'],
    mood:'ESG 탄소중립, GHG 배출 현황 보고',
    viz:'Scope 1/2/3 배출량 + 감축 목표 대비',
    layout:'배출 현황 + 감축 경로 차트',
    chars:['Scope 1/2/3','감축 목표','감축 실적','넷제로 경로'], type:'mixed' },

  // ── 교육/학습 ────────────────────────────────────────────
  { id:'sf_intro', name:'스마트팩토리 입문', cat:'교육/학습',
    bg:'#FFFFFF', text:'#0F172A', accent:'#0EA5E9', sec:'#F0F9FF',
    dc:['#0EA5E9','#7C3AED','#059669','#F59E0B','#DC2626'],
    mood:'스마트팩토리 기초 교육 과정',
    viz:'스마트팩토리 핵심 개념 5단계 학습',
    layout:'개념→기술→사례→적용→평가 단계',
    chars:['개념 이해','기술 이해','사례 학습','실습 적용','평가'], type:'steps' },

  { id:'lean_training', name:'Lean 생산 교육', cat:'교육/학습',
    bg:'#FFFBEB', text:'#78350F', accent:'#D97706', sec:'#FEF3C7',
    dc:['#D97706','#DC2626','#059669','#0891B2','#7C3AED'],
    mood:'Lean Manufacturing 기초 교육',
    viz:'Lean 핵심 도구 학습 단계',
    layout:'5S→낭비제거→표준화→개선→정착 단계',
    chars:['5S 실습','낭비 식별','표준 작업','개선 활동','문화 정착'], type:'steps' },

  { id:'problem_solving', name:'문제 해결 방법론', cat:'교육/학습',
    bg:'#FFFFFF', text:'#1F2937', accent:'#7C3AED', sec:'#F5F3FF',
    dc:['#7C3AED','#0891B2','#059669','#F59E0B','#DC2626'],
    mood:'8D, A3, DMAIC 문제 해결 방법론 교육',
    viz:'문제 해결 단계별 방법론 흐름',
    layout:'문제 정의→분析→해결→검증→정착 단계',
    chars:['문제 정의','근본 원인','해결 방안','효과 검증','재발 방지'], type:'steps' },

  // ── 글로벌/협력 ──────────────────────────────────────────
  { id:'global_scm', name:'글로벌 공급망 맵', cat:'글로벌/협력',
    bg:'#0F172A', text:'#F8FAFC', accent:'#38BDF8', sec:'#1E293B',
    dc:['#38BDF8','#34D399','#F59E0B','#F472B6'],
    mood:'글로벌 공급망 가시화, 국제 SCM',
    viz:'공급업체→생산→물류→시장 글로벌 흐름',
    layout:'지역별 공급망 단계 연결 맵',
    chars:['원자재 원산지','생산 지역','물류 허브','최종 시장'], type:'workflow' },

  { id:'tech_transfer', name:'기술 이전 계획', cat:'글로벌/협력',
    bg:'#FFFFFF', text:'#0F172A', accent:'#7C3AED', sec:'#F5F3FF',
    dc:['#7C3AED','#0891B2','#059669','#F59E0B'],
    mood:'기술 이전, ODA 기술 협력 프로세스',
    viz:'기술 이전 단계별 흐름',
    layout:'역량 진단→계획→교육→실행→자립 단계',
    chars:['역량 진단','교육 계획','기술 교육','현장 실습','자립 역량'], type:'steps' },

  { id:'oda_framework', name:'ODA 사업 프레임워크', cat:'글로벌/협력',
    bg:'#FFFFFF', text:'#1F2937', accent:'#1E40AF', sec:'#DBEAFE',
    dc:['#1E40AF','#059669','#F59E0B','#DC2626','#7C3AED'],
    mood:'KOICA ODA 사업 구조, 개발 협력',
    viz:'ODA 사업 구조 캔버스',
    layout:'공여국/수원국/목표/방법/성과 캔버스',
    chars:['사업 목표','수혜 대상','협력 방법','성과 지표','지속가능성'], type:'bmc' },

  // ── 성과/트렌드 ──────────────────────────────────────────
  { id:'market_forecast', name:'시장 전망 分析', cat:'성과/트렌드',
    bg:'#0F172A', text:'#E2E8F0', accent:'#38BDF8', sec:'#1E293B',
    dc:['#38BDF8','#818CF8','#F472B6'],
    mood:'스마트팩토리 시장 규모, IDC/Gartner 전망',
    viz:'시장 규모 성장 영역 차트 + CAGR 표시',
    layout:'과거→현재→예측 성장 영역 차트',
    chars:['시장 규모','CAGR','예측 근거','세그먼트별'], type:'area' },

  { id:'esg_performance', name:'ESG 성과 보고', cat:'성과/트렌드',
    bg:'#FFFFFF', text:'#1E293B', accent:'#059669', sec:'#ECFDF5',
    dc:['#059669','#0891B2','#7C3AED'],
    mood:'ESG 성과 보고, 지속가능성 보고서',
    viz:'E/S/G 3개 영역 성과 레이더',
    layout:'레이더 차트 + 전년 대비 + 목표',
    chars:['환경(E)','사회(S)','거버넌스(G)','업계 대비'], type:'radar' },

  { id:'bsc_scorecard', name:'BSC 성과 스코어카드', cat:'성과/트렌드',
    bg:'#F8FAFC', text:'#0F172A', accent:'#4F46E5', sec:'#EEF2FF',
    dc:['#059669','#F59E0B','#DC2626','#4F46E5'],
    mood:'BSC 성과 스코어카드, 균형 성과표',
    viz:'BSC 4관점 KPI 스코어카드',
    layout:'재무/고객/프로세스/학습 4관점 KPI',
    chars:['재무 관점','고객 관점','프로세스 관점','학습·성장 관점'], type:'kpi' },

  // ── 전문가 보고서 ────────────────────────────────────────
  { id:'white_paper', name:'백서(White Paper)', cat:'전문가 보고서',
    bg:'#FFFFFF', text:'#0F172A', accent:'#0891B2', sec:'#ECFEFF',
    dc:['#0891B2','#7C3AED','#059669','#F59E0B'],
    mood:'산업 백서, 정책 제언 보고서',
    viz:'문제 현황 + 分析 + 정책 제언 혼합',
    layout:'현황→分析→제언 순서의 백서 구조',
    chars:['배경 및 목적','현황 分析','핵심 과제','정책 제언'], type:'mixed' },

  { id:'feasibility', name:'타당성 조사 보고서', cat:'전문가 보고서',
    bg:'#FFFFFF', text:'#1F2937', accent:'#059669', sec:'#ECFDF5',
    dc:['#059669','#F59E0B','#DC2626','#0891B2'],
    mood:'투자 타당성 分析, Feasibility Study',
    viz:'기술/경제/재무/운영 4개 타당성 평가',
    layout:'4개 타당성 매트릭스 + 종합 평가',
    chars:['기술적 타당성','경제적 타당성','재무적 타당성','운영 타당성'], type:'matrix' },

  { id:'proposal_dx', name:'DX 사업 제안서', cat:'전문가 보고서',
    bg:'#FFFFFF', text:'#1F2937', accent:'#4F46E5', sec:'#EEF2FF',
    dc:['#4F46E5','#0891B2','#059669','#F59E0B','#DC2626'],
    mood:'DX 컨설팅 제안서, 사업 제안',
    viz:'제안 구조 캔버스 형태 배치',
    layout:'고객 니즈→솔루션→가치→추진 구조',
    chars:['고객 니즈','제안 솔루션','기대 효과','추진 방안'], type:'bmc' },

  // ── 크리에이티브 ────────────────────────────────────────
  { id:'futuristic', name:'미래 공장 비전', cat:'크리에이티브',
    bg:'#050B18', text:'#E0F2FE', accent:'#38BDF8', sec:'#0C1A2E',
    dc:['#38BDF8','#A78BFA','#34D399','#F59E0B'],
    mood:'미래 스마트팩토리 비전, 사이버펑크',
    viz:'미래 공장 KPI + 기술 요소 혼합',
    layout:'미래 비전 포스터형 레이아웃',
    chars:['자율 생산','AI 두뇌','디지털 트윈','탄소 제로'], type:'mixed' },

  { id:'minimal_dx', name:'미니멀 DX 인포', cat:'크리에이티브',
    bg:'#FFFFFF', text:'#111111', accent:'#111111', sec:'#F5F5F5',
    dc:['#111111','#555555','#999999','#CCCCCC'],
    mood:'극단적 미니멀 DX 성과 보고',
    viz:'핵심 수치만 대형 타이포로 강조',
    layout:'여백 60% + 핵심 3개 수치만',
    chars:['극단적 여백','흑백 모노','타이포 중심','프리미엄 느낌'], type:'stat' },

  { id:'dark_tech', name:'다크 테크 인포', cat:'크리에이티브',
    bg:'#0A0A12', text:'#00FF88', accent:'#FF0088', sec:'#12121E',
    dc:['#00FF88','#FF0088','#00CCFF','#FFCC00'],
    mood:'사이버펑크 제조 기술 인포그래픽',
    viz:'네온 HUD 스타일 제조 데이터',
    layout:'터미널 스타일 사이버 대시보드',
    chars:['사이버펑크 미학','네온 컬러','HUD 스타일','미래 기술'], type:'dashboard' },
]