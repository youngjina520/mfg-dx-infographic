'use client'
import { Template } from '@/data/templates'

const LABELS: Record<string, string[]> = {
  sf_dashboard:       ['OEE 87%','생산 2,450','불량 0.3%','가동 94%'],
  dx_maturity:        ['Level5 지능화','Level4 최적화','Level3 분析','Level2 가시화','Level1 연결'],
  iiot_architecture:  ['센서/PLC','엣지 게이트웨이','클라우드','분析/BI'],
  oee_breakdown:      ['가용률 91%','성능률 96%','품질률 99%','OEE 87%'],
  digital_twin:       ['물리 공장','↔','디지털 트윈'],
  cbm_flow:           ['센서 수집','이상 탐지','고장 예측','선제 조치'],
  lean_8waste:        ['과잉생산','재고','운반','동작','대기','불량'],
  pdca_cycle:         ['Plan','Do','Check','Act'],
  ai_roadmap:         ['기반 구축','파일럿','전사 확산','AI 자율화'],
  ai_use_cases:       ['예지보전','품질검사','수요예측','공정최적화'],
  ax_roi:             ['투자비용','비용절감','매출증대','ROI 180%'],
  ml_ops:             ['데이터','학습','평가','배포','모니터'],
  data_flywheel:      ['데이터','모델','예측','피드백','선순환'],
  exec_summary:       ['핵심 발견','현황 지표','문제 원인','권고 사항'],
  gap_roadmap:        ['현재 수준','목표 수준','GAP 分析','로드맵'],
  issue_tree:         ['핵심 문제','중간 원인','세부 원인','우선순위'],
  roi_analysis:       ['초기 투자','NPV','IRR','손익분기'],
  risk_register:      ['높은 위험','중간 위험','낮은 위험','관리 필요'],
  implementation_plan:['기획','설계','구현','테스트','배포'],
  value_stream:       ['공급업체','생산','재고','고객'],
  fmea:               ['고장 유형','발생도','심각도','RPN'],
  takt_time:          ['공정1','공정2','공정3','택트타임'],
  pareto:             ['표면 결함','치수 불량','도장 불량','기타'],
  make_buy:           ['직접 제조','vs','외주 구매'],
  erp_compare:        ['SAP','Oracle','Microsoft','Infor'],
  cloud_onprem:       ['클라우드','vs','On-Premise'],
  dx_roadmap:         ['기반 구축','파일럿','전사 확산','최적화'],
  sf_journey:         ['기초','연결','가시화','分析','자율'],
  five_year:          ['1년차','2년차','3년차','4년차','5년차'],
  mfg_kpi:            ['생산량 달성','OEE 87%','불량 0.3%','납기 98%'],
  cost_structure:     ['재료비 62%','노무비 18%','제조간접 12%','판관비 8%'],
  carbon_emission:    ['Scope1','Scope2','Scope3','감축 목표'],
  sf_intro:           ['개념','기술','사례','적용','평가'],
  lean_training:      ['5S','낭비제거','표준화','개선','정착'],
  problem_solving:    ['문제 정의','원인 분析','해결 방안','효과 검증','재발 방지'],
  global_scm:         ['원자재 공급','글로벌 생산','물류 허브','최종 시장'],
  tech_transfer:      ['역량 진단','교육 계획','기술 교육','현장 실습','자립'],
  oda_framework:      ['목표','대상','방법','성과','지속가능성'],
  market_forecast:    ['$100B 2020','$180B 2023','$280B 2025','$500B 2030'],
  esg_performance:    ['환경(E)','사회(S)','거버넌스(G)','업계 대비'],
  bsc_scorecard:      ['재무 관점','고객 관점','프로세스 관점','학습 관점'],
  white_paper:        ['배경 목적','현황 分析','핵심 과제','정책 제언'],
  feasibility:        ['기술적','경제적','재무적','운영 타당성'],
  proposal_dx:        ['고객 니즈','솔루션','기대 효과','추진 방안'],
  futuristic:         ['자율 생산','AI 두뇌','디지털 트윈','탄소 제로'],
  minimal_dx:         ['OEE','+15%','비용','-28%'],
  dark_tech:          ['LIVE','AI ON','ZERO DEFECT','AUTONOMOUS'],
}

interface Props { t: Template; size?: 'sm' | 'md' }

export default function TemplateThumb({ t, size = 'md' }: Props) {
  const L = LABELS[t.id] || ['항목A','항목B','항목C','항목D']
  const s = { bg: t.bg, text: t.text, accent: t.accent, sec: t.sec, dc: t.dc }

  const renders: Record<string, () => React.ReactNode> = {
    dashboard: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,4).map((l,i)=><g key={i}><rect x={4+i*39} y="8" width="36" height="16" rx="2" fill={s.sec}/><text x={22+i*39} y="19" textAnchor="middle" fontSize="3.5" fontWeight="800" fill={s.dc[i%s.dc.length]}>{l.slice(0,8)}</text></g>)}
      <rect x="4" y="28" width="74" height="58" rx="2" fill={s.sec}/>
      {[35,45,28,52,38,48,30].map((h,i)=><rect key={i} x={10+i*9} y={82-h} width="6" height={h} rx="1" fill={s.dc[i%s.dc.length]} opacity="0.8"/>)}
      <rect x="82" y="28" width="74" height="58" rx="2" fill={s.sec}/>
      <circle cx="119" cy="57" r="16" fill="none" stroke={s.dc[0]} strokeWidth="5" strokeDasharray="30 70.8"/>
      <circle cx="119" cy="57" r="16" fill="none" stroke={s.dc[1]} strokeWidth="5" strokeDasharray="25 75.8" strokeDashoffset="-30"/>
      <circle cx="119" cy="57" r="10" fill={s.bg}/>
    </>,
    kpi: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,4).map((l,i)=><g key={i}><rect x={4+i*39} y="8" width="36" height="34" rx="3" fill={s.sec} stroke={s.dc[i%s.dc.length]} strokeWidth="0.5"/><text x={22+i*39} y="28" textAnchor="middle" fontSize="4.5" fontWeight="900" fill={s.dc[i%s.dc.length]}>{l.slice(0,7)}</text></g>)}
      <path d="M10,80 Q30,68 60,72 T110,60 T150,62" fill="none" stroke={s.accent} strokeWidth="1.5"/>
    </>,
    stat: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,3).map((l,i)=><g key={i}><rect x={4+i*52} y="5" width="48" height="32" rx="3" fill={s.sec}/><text x={28+i*52} y="24" textAnchor="middle" fontSize="5" fontWeight="900" fill={s.dc[i%s.dc.length]}>{l.slice(0,8)}</text></g>)}
      <rect x="4" y="42" width="152" height="44" rx="3" fill={s.sec} opacity="0.4"/>
      {[100,75,120,60].map((w,i)=><rect key={i} x="10" y={48+i*9} width={w} height="4" rx="1" fill={s.dc[i%s.dc.length]} opacity="0.6"/>)}
    </>,
    bar: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,6).map((l,i)=>{const h=[65,85,45,90,55,75][i%6];return <g key={i}><rect x={20+i*23} y={78-h*0.7} width="18" height={h*0.7} rx="1.5" fill={s.dc[i%s.dc.length]} opacity="0.85"/><text x={29+i*23} y="85" textAnchor="middle" fontSize="2.5" fill={s.text} opacity="0.4">{l.slice(0,4)}</text></g>;})}
      <line x1="15" y1="78" x2="155" y2="78" stroke={s.text} strokeWidth="0.4" opacity="0.2"/>
    </>,
    pie: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      <circle cx="55" cy="48" r="28" fill="none" stroke={s.dc[0]} strokeWidth="10" strokeDasharray="50 126" transform="rotate(-90 55 48)"/>
      <circle cx="55" cy="48" r="28" fill="none" stroke={s.dc[1]} strokeWidth="10" strokeDasharray="35 141" strokeDashoffset="-50" transform="rotate(-90 55 48)"/>
      <circle cx="55" cy="48" r="28" fill="none" stroke={s.dc[2]} strokeWidth="10" strokeDasharray="41 135" strokeDashoffset="-85" transform="rotate(-90 55 48)"/>
      <circle cx="55" cy="48" r="18" fill={s.bg}/>
      <text x="55" y="50" textAnchor="middle" fontSize="4.5" fontWeight="900" fill={s.text}>{(L[0]||'').slice(0,6)}</text>
      {L.slice(0,4).map((l,i)=><g key={i}><rect x="98" y={18+i*16} width="5" height="5" rx="1" fill={s.dc[i%s.dc.length]}/><text x="106" y={22+i*16} fontSize="3.2" fill={s.text} opacity="0.6">{l.slice(0,10)}</text></g>)}
    </>,
    area: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      <defs><linearGradient id={`ag${t.id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={s.accent} stopOpacity="0.4"/><stop offset="100%" stopColor={s.accent} stopOpacity="0.02"/></linearGradient></defs>
      <path d={`M0,80 Q30,70 60,60 T110,38 T160,32 L160,90 L0,90 Z`} fill={`url(#ag${t.id})`}/>
      <path d="M0,80 Q30,70 60,60 T110,38 T160,32" fill="none" stroke={s.accent} strokeWidth="2"/>
      <text x="12" y="22" fontSize="8" fontWeight="900" fill={s.accent}>{(L[0]||'').slice(0,8)}</text>
    </>,
    pyramid: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,5).map((l,i)=>{const w=[30,55,80,110,140][i];return <g key={i}><rect x={(160-w)/2} y={4+i*16} width={w} height="14" rx="2" fill={s.dc[i%s.dc.length]} opacity="0.75"/><text x="80" y={13+i*16} textAnchor="middle" fontSize="3.2" fontWeight="700" fill={s.bg}>{l.slice(0,10)}</text></g>;})}
    </>,
    workflow: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,4).map((l,i)=>{const x=18+i*36;return <g key={i}><rect x={x-14} y="30" width="28" height="26" rx="3" fill={s.dc[i%s.dc.length]} opacity="0.15" stroke={s.dc[i%s.dc.length]} strokeWidth="0.8"/><text x={x} y="45" textAnchor="middle" fontSize="2.8" fontWeight="600" fill={s.dc[i%s.dc.length]}>{l.slice(0,6)}</text>{i<3&&<polygon points={`${x+14},42 ${x+19},45 ${x+14},48`} fill={s.accent} opacity="0.5"/>}</g>;})}
    </>,
    steps: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,4).map((l,i)=><g key={i}><rect x={4+i*39} y="15" width="35" height="55" rx="4" fill={s.dc[i%s.dc.length]} opacity="0.1"/><circle cx={21+i*39} cy="28" r="8" fill={s.dc[i%s.dc.length]} opacity="0.85"/><text x={21+i*39} y="31" textAnchor="middle" fontSize="7" fontWeight="900" fill={s.bg}>{i+1}</text><text x={21+i*39} y="48" textAnchor="middle" fontSize="2.5" fill={s.text} opacity="0.5">{l.slice(0,8)}</text>{i<3&&<polygon points={`${39+i*39},42 ${43+i*39},45 ${39+i*39},48`} fill={s.accent} opacity="0.4"/>}</g>)}
    </>,
    cycle: () => {
      const cx=80,cy=48,r=28,n=Math.min(L.length,5)||5
      const angles=[...Array(n)].map((_,i)=>i*(360/n)-90)
      return <>{
        [<rect key="bg" width="160" height="90" fill={s.bg}/>,
        <circle key="c" cx={cx} cy={cy} r={r} fill="none" stroke={s.accent} strokeWidth="1" opacity="0.15" strokeDasharray="4,3"/>,
        ...angles.map((a,i)=>{const rad=a*Math.PI/180,x=cx+r*Math.cos(rad),y=cy+r*Math.sin(rad);return <g key={i}><circle cx={x} cy={y} r="9" fill={s.dc[i%s.dc.length]} opacity="0.85"/><text x={x} y={y+1.5} textAnchor="middle" fontSize="2.8" fontWeight="800" fill={s.bg}>{(L[i]||'').slice(0,3)}</text></g>;})]
      }</>
    },
    radar: () => {
      const cx=80,cy=48,r=30,n=Math.min(L.length,6)||6
      const angles=[...Array(n)].map((_,i)=>i*(360/n)-90)
      const mp=(a:number,d:number)=>{const rad=a*Math.PI/180;return[cx+d*Math.cos(rad),cy+d*Math.sin(rad)]}
      const v=[0.9,0.6,0.8,0.5,0.7,0.85].slice(0,n)
      return <>{[
        <rect key="bg" width="160" height="90" fill={s.bg}/>,
        ...[0.33,0.66,1].map((sc,si)=><polygon key={si} points={angles.map(a=>mp(a,r*sc).join(',')).join(' ')} fill="none" stroke={s.text} strokeWidth="0.3" opacity="0.1"/>),
        <polygon key="v" points={angles.map((a,i)=>mp(a,r*v[i]).join(',')).join(' ')} fill={s.dc[0]} fillOpacity="0.2" stroke={s.dc[0]} strokeWidth="1.2"/>,
        ...L.slice(0,n).map((l,i)=>{const[x,y]=mp(angles[i],r+8);return <text key={i} x={x} y={y+1} textAnchor="middle" fontSize="2.8" fill={s.text} opacity="0.4">{l.slice(0,5)}</text>})
      ]}</>
    },
    h_timeline: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      <line x1="10" y1="45" x2="150" y2="45" stroke={s.accent} strokeWidth="1.5" opacity="0.3"/>
      {L.slice(0,4).map((l,i)=>{const x=25+i*35;return <g key={i}><circle cx={x} cy="45" r="4" fill={s.dc[i%s.dc.length]} stroke={s.bg} strokeWidth="1.5"/><text x={x} y={i%2===0?36:58} textAnchor="middle" fontSize="2.8" fill={s.text} opacity="0.5">{l.slice(0,7)}</text><rect x={x-14} y={i%2===0?16:60} width="28" height="13" rx="2" fill={s.sec}/></g>;})}
    </>,
    roadmap: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,4).map((l,i)=><g key={i}><rect x={5+i*39} y="4" width="36" height="10" rx="2" fill={s.dc[i%s.dc.length]} opacity="0.2"/><text x={23+i*39} y="11" textAnchor="middle" fontSize="3.5" fontWeight="700" fill={s.dc[i%s.dc.length]}>{l.slice(0,6)}</text></g>)}
      {[0,1,2].map(row=><g key={row}><rect x="5" y={20+row*22} width="150" height="18" rx="1.5" fill={s.sec} opacity="0.2"/>{[0,1,2].map((_,c)=><rect key={c} x={8+[0,40,85][c]} y={23+row*22} width={[35,30,40][c]} height="12" rx="2" fill={s.dc[(row+c)%s.dc.length]} opacity="0.35"/>)}</g>)}
    </>,
    gantt: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,6).map((l,i)=><g key={i}><rect x="3" y={6+i*13} width="32" height="11" rx="1" fill={s.sec} opacity="0.3"/><text x="7" y={13+i*13} fontSize="2.8" fill={s.text} opacity="0.4">{l.slice(0,8)}</text><rect x={38+[0,15,8,25,5,20][i%6]*1.5} y={7+i*13} width={[45,35,55,30,50,40][i%6]*1.3} height="9" rx="2" fill={s.dc[i%s.dc.length]} opacity="0.65"/></g>)}
    </>,
    matrix: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {([[5,5,73,38],[82,5,73,38],[5,48,73,38],[82,48,73,38]] as number[][]).map(([x,y,w,h],i)=><rect key={i} x={x} y={y} width={w} height={h} rx="3" fill={s.dc[i%s.dc.length]} opacity="0.1"/>)}
      <line x1="80" y1="5" x2="80" y2="86" stroke={s.text} strokeWidth="0.5" opacity="0.15"/>
      <line x1="5" y1="45" x2="155" y2="45" stroke={s.text} strokeWidth="0.5" opacity="0.15"/>
      {L.slice(0,4).map((l,i)=>{const pos=[[40,25],[120,25],[40,67],[120,67]][i];return <text key={i} x={pos[0]} y={pos[1]} textAnchor="middle" fontSize="3.5" fontWeight="600" fill={s.dc[i%s.dc.length]}>{l.slice(0,8)}</text>;})}
    </>,
    vs: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      <rect x="0" y="0" width="77" height="90" fill={s.accent} opacity="0.06"/>
      <rect x="83" y="0" width="77" height="90" fill={s.sec} opacity="0.3"/>
      <text x="38" y="30" textAnchor="middle" fontSize="7" fontWeight="900" fill={s.dc[0]}>{(L[0]||'A').slice(0,8)}</text>
      <circle cx="80" cy="45" r="10" fill={s.bg} stroke={s.text} strokeWidth="0.8" opacity="0.3"/>
      <text x="80" y="48" textAnchor="middle" fontSize="5.5" fontWeight="900" fill={s.text} opacity="0.6">VS</text>
      <text x="122" y="30" textAnchor="middle" fontSize="7" fontWeight="900" fill={s.text} opacity="0.6">{(L[2]||L[1]||'B').slice(0,8)}</text>
    </>,
    pros_cons: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      <rect x="3" y="3" width="74" height="84" rx="3" fill={s.dc[0]} opacity="0.06"/>
      <rect x="83" y="3" width="74" height="84" rx="3" fill={s.sec} opacity="0.15"/>
      <line x1="80" y1="5" x2="80" y2="85" stroke={s.text} strokeWidth="0.3" opacity="0.1"/>
      <text x="14" y="15" fontSize="5" fontWeight="800" fill={s.dc[0]}>{(L[0]||'').slice(0,7)}</text>
      <text x="94" y="15" fontSize="5" fontWeight="800" fill={s.text} opacity="0.5">{(L[1]||'').slice(0,7)}</text>
      {[0,1,2,3].map(i=><g key={i}><rect x="12" y={24+i*16} width={[45,38,50,30][i]} height="2.5" rx="1" fill={s.dc[0]} opacity="0.25"/><rect x="92" y={24+i*16} width={[40,48,35,42][i]} height="2.5" rx="1" fill={s.text} opacity="0.12"/></g>)}
    </>,
    table: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      <rect x="5" y="5" width="150" height="12" rx="2" fill={s.accent} opacity="0.15"/>
      {[0,1,2,3,4].map(r=><g key={r}><rect x="5" y={20+r*13} width="150" height="12" rx="1" fill={s.sec} opacity={r%2===0?0.3:0.1}/>{[0,1,2,3].map(c=><rect key={c} x={8+c*38} y={24+r*13} width={[20,15,12,18][c]} height="2.5" rx="0.5" fill={c===0?s.text:s.dc[c%s.dc.length]} opacity={c===0?0.15:0.3}/>)}</g>)}
    </>,
    tree: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      <rect x="55" y="5" width="50" height="14" rx="3" fill={s.accent} opacity="0.8"/>
      <text x="80" y="14" textAnchor="middle" fontSize="3.5" fontWeight="700" fill={s.bg}>{(L[0]||'').slice(0,7)}</text>
      <line x1="80" y1="19" x2="80" y2="28" stroke={s.accent} strokeWidth="0.8" opacity="0.3"/>
      <line x1="30" y1="28" x2="130" y2="28" stroke={s.accent} strokeWidth="0.8" opacity="0.3"/>
      {[30,80,130].map((x,i)=><g key={i}><line x1={x} y1="28" x2={x} y2="33" stroke={s.accent} strokeWidth="0.8" opacity="0.3"/><rect x={x-18} y="33" width="36" height="12" rx="2.5" fill={s.dc[i%s.dc.length]} opacity="0.2" stroke={s.dc[i%s.dc.length]} strokeWidth="0.8"/><text x={x} y="41" textAnchor="middle" fontSize="2.8" fill={s.dc[i%s.dc.length]}>{(L[i+1]||'').slice(0,7)}</text></g>)}
    </>,
    grid: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,6).map((l,i)=>{const col=i%3,row=Math.floor(i/3);return <g key={i}><rect x={5+col*52} y={5+row*43} width="48" height="39" rx="4" fill={s.sec} opacity="0.5"/><circle cx={29+col*52} cy={18+row*43} r="7" fill={s.dc[i%s.dc.length]} opacity="0.25"/><circle cx={29+col*52} cy={18+row*43} r="3.5" fill={s.dc[i%s.dc.length]}/><text x={29+col*52} y={34+row*43} textAnchor="middle" fontSize="2.8" fontWeight="600" fill={s.text} opacity="0.5">{l.slice(0,8)}</text></g>;})}
    </>,
    cards: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,6).map((l,i)=>{const col=i%3,row=Math.floor(i/3);return <g key={i}><rect x={4+col*52} y={5+row*43} width="48" height="39" rx="3" fill={s.sec} stroke={s.dc[i%s.dc.length]} strokeWidth="0.5" opacity="0.6"/><rect x={4+col*52} y={5+row*43} width="48" height="12" rx="3" fill={s.dc[i%s.dc.length]} opacity="0.15"/><text x={28+col*52} y={13+row*43} textAnchor="middle" fontSize="3" fontWeight="700" fill={s.dc[i%s.dc.length]}>{l.slice(0,8)}</text></g>;})}
    </>,
    mixed: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      <rect x="4" y="3" width="152" height="12" rx="2.5" fill={s.accent} opacity="0.1"/>
      <text x="12" y="11" fontSize="4.5" fontWeight="800" fill={s.accent}>{(L[0]||'').slice(0,12)}</text>
      {L.slice(1,4).map((l,i)=><g key={i}><rect x={4+i*52} y="18" width="48" height="22" rx="3" fill={s.sec}/><text x={28+i*52} y="32" textAnchor="middle" fontSize="5" fontWeight="900" fill={s.dc[i%s.dc.length]}>{l.slice(0,8)}</text></g>)}
      <rect x="4" y="44" width="152" height="42" rx="3" fill={s.sec} opacity="0.4"/>
      {[0,1,2].map(i=><rect key={i} x="10" y={50+i*10} width={[90,65,110][i]} height="5" rx="1" fill={s.dc[i%s.dc.length]} opacity="0.5"/>)}
    </>,
    gap: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {[{c:60,t:90},{c:45,t:85},{c:70,t:80},{c:35,t:75}].map(({c,t:tv},i)=><g key={i}><rect x="35" y={18+i*16} width={tv} height="4" rx="2" fill={s.accent} opacity="0.12"/><rect x="35" y={18+i*16} width={c} height="4" rx="2" fill={s.dc[0]} opacity="0.7"/><line x1={35+tv} y1={16+i*16} x2={35+tv} y2={24+i*16} stroke={s.accent} strokeWidth="0.8" strokeDasharray="1.5,1"/></g>)}
    </>,
    bmc: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {([[0,0,32,44],[32,0,32,22],[32,22,32,22],[64,0,32,44],[96,0,32,22],[96,22,32,22],[128,0,32,44],[0,44,80,22],[80,44,80,22]] as number[][]).map(([x,y,w,h],i)=><g key={i}><rect x={x+1} y={y+1} width={w-2} height={h-2} rx="2" fill={s.dc[i%s.dc.length]} opacity="0.08" stroke={s.dc[i%s.dc.length]} strokeWidth="0.5"/><text x={x+w/2} y={y+h/2+1.5} textAnchor="middle" fontSize="3" fontWeight="700" fill={s.dc[i%s.dc.length]} opacity="0.6">{(L[i]||'').slice(0,4)}</text></g>)}
    </>,
    stacked_bar: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {[0,1,2,3,4,5].map(i=>{const h=[60,48,55,65,42,58][i],segs=[0.35,0.3,0.2,0.15];let y=76;return <g key={i}>{segs.map((seg,j)=>{const sh=h*seg;y-=sh;return <rect key={j} x={20+i*22} y={y} width="16" height={sh} fill={s.dc[j%s.dc.length]} opacity="0.8"/>;})}</g>;})}
    </>,
    checklist: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,5).map((l,i)=>{const ck=i<3;return <g key={i}><rect x="8" y={12+i*15} width="7" height="7" rx="1.5" fill={ck?s.accent:'transparent'} stroke={ck?s.accent:s.text} strokeWidth="0.8" opacity={ck?0.8:0.2}/>{ck&&<text x="11.5" y={17+i*15} textAnchor="middle" fontSize="5" fontWeight="900" fill={s.bg}>✓</text>}<text x="20" y={18+i*15} fontSize="3.5" fill={s.text} opacity={ck?0.35:0.5}>{l.slice(0,16)}</text></g>;})}
    </>,
    progress: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,5).map((l,i)=>{const w=[85,62,78,45,90][i%5];return <g key={i}><text x="8" y={18+i*15} fontSize="2.8" fill={s.text} opacity="0.5">{l.slice(0,9)}</text><rect x="52" y={13+i*15} width="95" height="6" rx="3" fill={s.sec}/><rect x="52" y={13+i*15} width={w*0.95} height="6" rx="3" fill={s.dc[i%s.dc.length]} opacity="0.8"/></g>;})}
    </>,
    three_col: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      {L.slice(0,3).map((l,i)=><g key={i}><rect x={6+i*52} y="5" width="46" height="80" rx="4" fill={s.sec} stroke={i===1?s.accent:'transparent'} strokeWidth={i===1?1.5:0}/>{i===1&&<rect x={6+i*52} y="3" width="46" height="5" rx="2" fill={s.accent}/>}<text x={29+i*52} y="42" textAnchor="middle" fontSize="5.5" fontWeight="900" fill={i===1?s.accent:s.text} opacity={i===1?1:0.5}>{l.slice(0,8)}</text></g>)}
    </>,
    line: () => <>
      <rect width="160" height="90" fill={s.bg}/>
      <path d="M20,75 Q40,65 60,55 T100,38 T140,32" fill="none" stroke={s.dc[0]} strokeWidth="2"/>
      <line x1="20" y1="50" x2="145" y2="50" stroke={s.dc[2]||s.accent} strokeWidth="0.8" strokeDasharray="3,2" opacity="0.5"/>
      {[[20,75],[60,55],[100,38],[140,32]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2.5" fill={s.bg} stroke={s.dc[0]} strokeWidth="1.2"/>)}
    </>,
  }

  const fn = renders[t.type] ?? renders.mixed
  const cls = size === 'sm' ? 'aspect-video rounded-md overflow-hidden' : 'aspect-video rounded-lg overflow-hidden'

  return (
    <div className={cls}>
      <svg viewBox="0 0 160 90" className="w-full h-full">
        {fn()}
      </svg>
    </div>
  )
}