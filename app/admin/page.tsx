'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowLeft, Save, Trash2, Plus } from 'lucide-react'
import Link from 'next/link'
import { Template, CATEGORIES, DEFAULT_TEMPLATES } from '@/data/templates'
import { getCustomTemplates, saveCustomTemplate, deleteCustomTemplate, getAllTemplates } from '@/lib/templates'
import TemplateThumb from '@/components/TemplateThumb'

const TYPES = ['dashboard','kpi','stat','bar','pie','line','area','pyramid','workflow',
  'steps','cycle','radar','h_timeline','roadmap','gantt','matrix','vs','pros_cons',
  'table','tree','grid','cards','mixed','gap','bmc','stacked_bar','checklist','progress','three_col']

function emptyTemplate(): Template {
  return {
    id: `custom_${Date.now()}`,
    name: '', cat: '스마트팩토리/DX',
    bg: '#FFFFFF', text: '#1F2937', accent: '#0EA5E9', sec: '#F0F9FF',
    dc: ['#0EA5E9','#059669','#F59E0B','#DC2626'],
    mood: '', viz: '', layout: '', chars: [''], type: 'dashboard',
  }
}

export default function AdminPage() {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const editId       = searchParams.get('edit')

  const [customs, setCustoms]   = useState<Template[]>([])
  const [form, setForm]         = useState<Template>(emptyTemplate())
  const [editing, setEditing]   = useState(false)
  const [saved, setSaved]       = useState(false)
  const [dcStr, setDcStr]       = useState('#0EA5E9,#059669,#F59E0B,#DC2626')
  const [charsStr, setCharsStr] = useState('')

  useEffect(() => {
    setCustoms(getCustomTemplates())
    if (editId) {
      const all = getAllTemplates()
      const found = all.find(t => t.id === editId)
      if (found) {
        setForm({ ...found })
        setDcStr(found.dc.join(','))
        setCharsStr(found.chars.join(','))
        setEditing(true)
      }
    }
  }, [editId])

  const startNew = () => {
    const t = emptyTemplate()
    setForm(t); setDcStr('#0EA5E9,#059669,#F59E0B,#DC2626'); setCharsStr(''); setEditing(true)
  }

  const startEdit = (t: Template) => {
    setForm({ ...t }); setDcStr(t.dc.join(',')); setCharsStr(t.chars.join(',')); setEditing(true)
  }

  const handleSave = () => {
    if (!form.name.trim()) { alert('템플릿 이름을 입력해주세요.'); return }
    const toSave: Template = {
      ...form,
      dc: dcStr.split(',').map(s => s.trim()).filter(Boolean),
      chars: charsStr.split(',').map(s => s.trim()).filter(Boolean),
    }
    saveCustomTemplate(toSave)
    setCustoms(getCustomTemplates())
    setSaved(true); setTimeout(() => setSaved(false), 2000)
    setEditing(false)
  }

  const handleDelete = (id: string) => {
    if (!confirm('삭제하시겠습니까?')) return
    deleteCustomTemplate(id)
    setCustoms(getCustomTemplates())
    if (editing && form.id === id) setEditing(false)
  }

  const f = (k: keyof Template, v: string) => setForm(prev => ({ ...prev, [k]: v }))

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <div className="border-b border-zinc-800 sticky top-0 z-10 bg-zinc-950/90 backdrop-blur-sm p-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors text-xs font-bold">
            <ArrowLeft className="w-3.5 h-3.5" /> 목록으로
          </Link>
          <h1 className="text-sm font-black">템플릿 관리</h1>
          <button onClick={startNew}
            className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-bold transition-colors">
            <Plus className="w-3 h-3" /> 새 템플릿
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-4">

        {/* Editor */}
        {editing && (
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-5 mb-6">
            <h2 className="text-sm font-bold mb-4">{form.id.startsWith('custom_') ? '새 템플릿 추가' : '템플릿 편집'}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {/* Name */}
              <div className="sm:col-span-2">
                <label className="text-[11px] text-zinc-400 block mb-1">템플릿 이름 *</label>
                <input value={form.name} onChange={e=>f('name',e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500" placeholder="예: OEE 분析 대시보드"/>
              </div>

              {/* Category */}
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">카테고리</label>
                <select value={form.cat} onChange={e=>f('cat',e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500">
                  {CATEGORIES.filter(c=>c!=='전체').map(c=><option key={c}>{c}</option>)}
                </select>
              </div>

              {/* Type */}
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">차트 유형</label>
                <select value={form.type} onChange={e=>f('type',e.target.value as Template['type'])}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500">
                  {TYPES.map(ty=><option key={ty}>{ty}</option>)}
                </select>
              </div>

              {/* Colors */}
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">배경색</label>
                <div className="flex gap-2">
                  <input type="color" value={form.bg} onChange={e=>f('bg',e.target.value)} className="w-10 h-9 rounded border border-zinc-700 bg-zinc-800 cursor-pointer"/>
                  <input value={form.bg} onChange={e=>f('bg',e.target.value)} className="flex-1 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"/>
                </div>
              </div>
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">강조색</label>
                <div className="flex gap-2">
                  <input type="color" value={form.accent} onChange={e=>f('accent',e.target.value)} className="w-10 h-9 rounded border border-zinc-700 bg-zinc-800 cursor-pointer"/>
                  <input value={form.accent} onChange={e=>f('accent',e.target.value)} className="flex-1 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"/>
                </div>
              </div>
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">텍스트색</label>
                <div className="flex gap-2">
                  <input type="color" value={form.text} onChange={e=>f('text',e.target.value)} className="w-10 h-9 rounded border border-zinc-700 bg-zinc-800 cursor-pointer"/>
                  <input value={form.text} onChange={e=>f('text',e.target.value)} className="flex-1 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"/>
                </div>
              </div>
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">보조 배경색</label>
                <div className="flex gap-2">
                  <input type="color" value={form.sec} onChange={e=>f('sec',e.target.value)} className="w-10 h-9 rounded border border-zinc-700 bg-zinc-800 cursor-pointer"/>
                  <input value={form.sec} onChange={e=>f('sec',e.target.value)} className="flex-1 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"/>
                </div>
              </div>

              {/* Data Colors */}
              <div className="sm:col-span-2">
                <label className="text-[11px] text-zinc-400 block mb-1">데이터 컬러 (쉼표 구분, 예: #3B82F6,#10B981,#F59E0B)</label>
                <input value={dcStr} onChange={e=>setDcStr(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"/>
              </div>

              {/* Mood */}
              <div className="sm:col-span-2">
                <label className="text-[11px] text-zinc-400 block mb-1">무드 & 레퍼런스</label>
                <input value={form.mood} onChange={e=>f('mood',e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500" placeholder="예: McKinsey 스타일, 제조 대시보드"/>
              </div>

              {/* Viz */}
              <div className="sm:col-span-2">
                <label className="text-[11px] text-zinc-400 block mb-1">데이터 시각화</label>
                <input value={form.viz} onChange={e=>f('viz',e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500" placeholder="예: OEE 게이지 + 생산량 바 차트"/>
              </div>

              {/* Layout */}
              <div className="sm:col-span-2">
                <label className="text-[11px] text-zinc-400 block mb-1">레이아웃 설명</label>
                <input value={form.layout} onChange={e=>f('layout',e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500" placeholder="예: 상단 KPI 4개 + 중앙 차트 + 하단 알림"/>
              </div>

              {/* Chars */}
              <div className="sm:col-span-2">
                <label className="text-[11px] text-zinc-400 block mb-1">핵심 요소 (쉼표 구분)</label>
                <input value={charsStr} onChange={e=>setCharsStr(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500" placeholder="예: OEE/MTBF,실시간 센서,생산량 추이"/>
              </div>
            </div>

            {/* Preview */}
            <div className="mb-4">
              <p className="text-[11px] text-zinc-400 mb-2">미리보기</p>
              <div className="w-48">
                <TemplateThumb t={{
                  ...form,
                  dc: dcStr.split(',').map(s=>s.trim()).filter(Boolean),
                  chars: charsStr.split(',').map(s=>s.trim()).filter(Boolean),
                }}/>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={handleSave}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-bold transition-all ${saved ? 'bg-emerald-600 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}>
                <Save className="w-4 h-4" /> {saved ? '저장됨!' : '저장'}
              </button>
              <button onClick={() => setEditing(false)}
                className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-sm font-bold transition-colors">
                취소
              </button>
            </div>
          </div>
        )}

        {/* Custom Templates List */}
        <div>
          <h2 className="text-sm font-bold mb-3 text-zinc-400">내 커스텀 템플릿 ({customs.length}개)</h2>
          {customs.length === 0 ? (
            <div className="text-center py-10 bg-zinc-900 rounded-xl border border-zinc-800">
              <p className="text-zinc-600 text-sm mb-2">아직 커스텀 템플릿이 없습니다</p>
              <button onClick={startNew} className="text-blue-400 text-xs hover:text-blue-300">+ 새 템플릿 추가하기</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {customs.map(t => (
                <div key={t.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-3">
                  <TemplateThumb t={t} size="sm" />
                  <p className="text-[11px] font-bold text-white mt-1.5 truncate">{t.name}</p>
                  <p className="text-[9px] text-zinc-600 truncate mb-2">{t.cat}</p>
                  <div className="flex gap-1.5">
                    <button onClick={() => startEdit(t)}
                      className="flex-1 py-1 bg-zinc-700 hover:bg-zinc-600 rounded text-[10px] font-bold transition-colors">편집</button>
                    <button onClick={() => handleDelete(t.id)}
                      className="p-1 bg-zinc-700 hover:bg-red-600 rounded text-[10px] transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Default Templates (read-only) */}
        <div className="mt-8">
          <h2 className="text-sm font-bold mb-3 text-zinc-400">기본 템플릿 ({DEFAULT_TEMPLATES.length}개) <span className="text-[10px] font-normal">읽기 전용</span></h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {DEFAULT_TEMPLATES.map(t => (
              <Link key={t.id} href={`/template/${t.id}`} className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 hover:border-zinc-600 transition-colors block">
                <TemplateThumb t={t} size="sm" />
                <p className="text-[11px] font-bold text-white mt-1.5 truncate">{t.name}</p>
                <p className="text-[9px] text-zinc-600 truncate">{t.cat}</p>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}