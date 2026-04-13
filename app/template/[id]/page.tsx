'use client'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Star, Copy, Check, ArrowLeft, Share2, Pencil } from 'lucide-react'
import { Template } from '@/data/templates'
import { getAllTemplates, generatePrompt, buildShareUrl, isCustomTemplate } from '@/lib/templates'
import { toggleFavorite, isFavorite } from '@/lib/favorites'
import TemplateThumb from '@/components/TemplateThumb'
import Link from 'next/link'

const ORIENTATIONS = [
  { key: 'horizontal', label: '가로 16:9' },
  { key: 'vertical',   label: '세로 9:16' },
  { key: 'square',     label: '정사각형 1:1' },
  { key: 'a4',         label: 'A4 보고서' },
]
const DETAILS = [
  { key: 'brief',    label: '간결' },
  { key: 'standard', label: '표준' },
  { key: 'detailed', label: '상세' },
]

export default function TemplatePage() {
  const params   = useParams()
  const router   = useRouter()
  const id       = params.id as string

  const [t, setT]               = useState<Template | null>(null)
  const [fav, setFav]           = useState(false)
  const [copied, setCopied]     = useState(false)
  const [shared, setShared]     = useState(false)
  const [orient, setOrient]     = useState('horizontal')
  const [detail, setDetail]     = useState('standard')
  const [isCustom, setIsCustom] = useState(false)

  useEffect(() => {
    const all = getAllTemplates()
    const found = all.find(x => x.id === id)
    if (!found) { router.push('/'); return }
    setT(found)
    setFav(isFavorite(id))
    setIsCustom(isCustomTemplate(id))

    // 공유 링크 파라미터 복원
    const sp = new URLSearchParams(window.location.search)
    if (sp.get('o')) setOrient(sp.get('o')!)
    if (sp.get('d')) setDetail(sp.get('d')!)
  }, [id, router])

  if (!t) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="text-zinc-500 text-sm">로딩 중...</div></div>

  const prompt = generatePrompt(t, orient, detail)

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt).catch(() => {
      const ta = document.createElement('textarea'); ta.value = prompt
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta)
    })
    setCopied(true); setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = () => {
    const url = buildShareUrl(t.id, orient, detail)
    navigator.clipboard.writeText(url).catch(() => {})
    setShared(true); setTimeout(() => setShared(false), 2000)
  }

  const handleFav = () => {
    const next = toggleFavorite(t.id)
    setFav(next.includes(t.id))
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <div className="border-b border-zinc-800 sticky top-0 z-10 bg-zinc-950/90 backdrop-blur-sm p-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors text-xs font-bold">
            <ArrowLeft className="w-3.5 h-3.5" /> 목록으로
          </Link>
          <div className="flex items-center gap-2">
            <button onClick={handleFav} className={`p-1.5 rounded-lg transition-colors ${fav ? 'bg-yellow-500 text-black' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}>
              <Star className="w-4 h-4" />
            </button>
            <button onClick={handleShare} className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${shared ? 'bg-emerald-600 text-white' : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'}`}>
              {shared ? <><Check className="w-3 h-3" /> 복사됨!</> : <><Share2 className="w-3 h-3" /> 공유 링크</>}
            </button>
            <button onClick={handleCopy} className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${copied ? 'bg-emerald-600 text-white' : 'bg-white text-black hover:bg-zinc-200'}`}>
              {copied ? <><Check className="w-3 h-3" /> 복사됨!</> : <><Copy className="w-3 h-3" /> 복사</>}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-4">
        {/* Template Info */}
        <div className="flex items-start gap-3 mb-5">
          <div className="w-32 h-20 rounded-lg overflow-hidden border border-zinc-700 flex-shrink-0">
            <TemplateThumb t={t} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-base font-bold truncate">{t.name}</h1>
              {isCustom && <span className="px-1.5 py-0.5 bg-blue-600 rounded text-[9px] font-bold flex-shrink-0">커스텀</span>}
            </div>
            <p className="text-xs text-zinc-500 mb-1">{t.cat}</p>
            <p className="text-[10px] text-zinc-600 line-clamp-2">{t.mood}</p>
            {isCustom && (
              <Link href={`/admin?edit=${t.id}`} className="inline-flex items-center gap-1 mt-2 text-[10px] text-blue-400 hover:text-blue-300">
                <Pencil className="w-3 h-3" /> 편집
              </Link>
            )}
          </div>
        </div>

        {/* Options */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4 mb-4 space-y-4">
          <div>
            <p className="text-[11px] font-bold text-zinc-400 mb-2">출력 방향</p>
            <div className="flex flex-wrap gap-1.5">
              {ORIENTATIONS.map(({ key, label }) => (
                <button key={key} onClick={() => setOrient(key)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${orient === key ? 'bg-white text-black' : 'bg-zinc-800 text-zinc-500 hover:text-zinc-300'}`}>
                  {orient === key && <span className="text-emerald-500 mr-1">✓</span>}{label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold text-zinc-400 mb-2">정보 밀도</p>
            <div className="inline-flex bg-zinc-800 rounded-full p-0.5">
              {DETAILS.map(({ key, label }) => (
                <button key={key} onClick={() => setDetail(key)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all ${detail === key ? 'bg-white text-black' : 'text-zinc-500 hover:text-zinc-300'}`}>
                  {detail === key && <span className="text-emerald-500 mr-1">✓</span>}{label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Color Palette */}
        <div className="flex gap-1.5 flex-wrap mb-4">
          {[{l:'BG',c:t.bg},{l:'강조',c:t.accent},...t.dc.map((c,i)=>({l:`D${i+1}`,c}))].map(({l,c},i)=>(
            <div key={i} className="flex items-center gap-1">
              <div className="w-4 h-4 rounded border border-zinc-700" style={{backgroundColor:c}}/>
              <span className="text-[9px] text-zinc-600">{l}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {t.chars.map((c,i) => (
            <span key={i} className="px-2 py-0.5 bg-zinc-800 rounded-full text-[10px] text-zinc-400">{c}</span>
          ))}
        </div>

        {/* Prompt */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4 mb-4">
          <pre className="text-[12px] text-zinc-300 whitespace-pre-wrap font-mono leading-relaxed">{prompt}</pre>
        </div>

        <button onClick={handleCopy}
          className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all mb-8 ${copied ? 'bg-emerald-600 text-white' : 'bg-white text-black hover:bg-zinc-200'}`}>
          {copied ? '✓ 복사 완료!' : '📋 프롬프트 복사하기'}
        </button>
      </div>
    </div>
  )
}