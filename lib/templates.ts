import { Template, DEFAULT_TEMPLATES } from '@/data/templates'

const KEY = 'mfg_custom_templates'

export function getCustomTemplates(): Template[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

export function getAllTemplates(): Template[] {
  return [...DEFAULT_TEMPLATES, ...getCustomTemplates()]
}

export function saveCustomTemplate(t: Template): void {
  const customs = getCustomTemplates()
  const idx = customs.findIndex(c => c.id === t.id)
  if (idx >= 0) customs[idx] = t
  else customs.push(t)
  localStorage.setItem(KEY, JSON.stringify(customs))
}

export function deleteCustomTemplate(id: string): void {
  const customs = getCustomTemplates().filter(c => c.id !== id)
  localStorage.setItem(KEY, JSON.stringify(customs))
}

export function isCustomTemplate(id: string): boolean {
  return getCustomTemplates().some(c => c.id === id)
}

// 공유 링크 생성
export function buildShareUrl(id: string, orientation: string, detail: string): string {
  if (typeof window === 'undefined') return ''
  const url = new URL(window.location.href)
  url.pathname = '/'
  url.searchParams.set('share', id)
  url.searchParams.set('o', orientation)
  url.searchParams.set('d', detail)
  return url.toString()
}

// 프롬프트 생성
export function generatePrompt(t: Template, orientation: string, detail: string): string {
  const orientMap: Record<string, { label: string; hint: string }> = {
    horizontal: { label: '가로 16:9', hint: '좌→우 시선 흐름으로 배치' },
    vertical:   { label: '세로 9:16', hint: '위→아래 스크롤 흐름으로 배치' },
    square:     { label: '정사각형 1:1', hint: '중앙 집중 레이아웃으로 배치' },
    a4:         { label: 'A4 보고서', hint: '상단 제목 + 본문 + 하단 출처로 배치' },
  }
  const detailMap: Record<string, string> = {
    brief:    '간결 — 핵심 수치 3개 이내, 여백 40% 이상, 임원 보고용',
    standard: '표준 — 핵심 데이터 + 보조 설명, 차트 1~2개 + 범례, 컨설팅 보고서 수준',
    detailed: '상세 — 다중 차트 2~4개, 데이터 테이블 + 각주 + 출처, 전문가 보고서 수준',
  }
  const o = orientMap[orientation] || orientMap.horizontal
  return `${t.name} 인포그래픽 (${o.label})

[컬러 시스템]
배경: ${t.bg} / 텍스트: ${t.text}
강조색: ${t.accent} / 보조 배경: ${t.sec}
데이터 컬러: ${t.dc.join(', ')}

[무드 & 레퍼런스]
${t.mood}

[레이아웃]
${t.layout}
${o.hint}
데이터 시각화: ${t.viz}

[핵심 요소]
${t.chars.join(' · ')}

[정보 밀도]
${detailMap[detail] || detailMap.standard}`
}