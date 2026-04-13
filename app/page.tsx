'use client'
import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { Star, Search, Plus } from 'lucide-react'
import { CATEGORIES, Template } from '@/data/templates'
import { getAllTemplates } from '@/lib/templates'
import { getFavorites, toggleFavorite } from '@/lib/favorites'
import TemplateThumb from '@/components/TemplateThumb'

export default function HomePage() {
  const [cat, setCat]         = useState('전체')
  const [q, setQ]             = useState('')
  const [favOnly, setFavOnly] = useState(false)
  const [favs, setFavs]       = useState<string[]>([])
  const [templates, setTemplates] = useState<Template[]>([])

  useEffect(() => {
    setTemplates(getAllTemplates())
    setFavs(getFavorites())
  }, [])

  const filtered = useMemo(() => templates.filter(t => {
    const mc = cat === '전체' || t.cat === cat
    const mq = !q || t.name.includes(q) || t.mood.toLowerCase().includes(q.toLowerCase()) || t.cat.includes(q)
    const mf = !favOnly || favs.includes(t.id)
    return mc && mq && mf
  }), [templates, cat, q, favOnly, favs])

  const counts = useMemo(() => {
    const c: Record<string, number> = { '전체': templates.length }
    templates.forEach(t => { c[t.cat] = (c[t.cat] || 0) + 1 })
    return c
  }, [templates])

  const handleFav = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setFavs(toggleFavorite(id))
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 sticky top-0 z-20 bg-zinc-950/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div>
            <h1 className="font-black text-sm leading-tight">⚙️ 제조·DX·컨설팅 인포그래픽</h1>
            <p className="text-[9px] text-zinc-500">스마트팩토리 · AX · 컨설팅 · 교육 · 전문 보고서</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFavOnly(!favOnly)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${favOnly ? 'bg-yellow-500 text-black' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
            >
              <Star className="w-3 h-3" /> 즐겨찾기
            </button>
            <Link
              href="/admin"
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-blue-600 hover:bg-blue-500 transition-colors"
            >
              <Plus className="w-3 h-3" /> 추가/편집
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* Search */}
        <div className="relative max-w-sm mb-4">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600" />
          <input
            type="text"
            placeholder="OEE, 디지털트윈, FMEA, 로드맵..."
            value={q}
            onChange={e => setQ(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 mb-5 no-scrollbar">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-2.5 py-1.5 rounded-full text-[10px] font-medium whitespace-nowrap transition-colors ${cat === c ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'}`}
            >
              {c} <span className="opacity-50">{counts[c] || 0}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {filtered.map(t => (
            <div key={t.id} className="group relative">
              <Link href={`/template/${t.id}`}>
                <div className="transition-transform duration-150 group-hover:scale-[1.03]">
                  <TemplateThumb t={t} />
                </div>
                <div className="mt-1.5 px-0.5">
                  <p className="text-[11px] font-bold text-white group-hover:text-blue-400 truncate transition-colors">{t.name}</p>
                  <p className="text-[9px] text-zinc-600 truncate">{t.cat}</p>
                </div>
              </Link>
              {/* Favorite Button */}
              <button
                onClick={e => handleFav(e, t.id)}
                className={`absolute top-1.5 right-1.5 w-6 h-6 flex items-center justify-center rounded-full transition-all ${favs.includes(t.id) ? 'bg-yellow-500 text-black opacity-100' : 'bg-black/50 text-zinc-400 opacity-0 group-hover:opacity-100'}`}
              >
                <Star className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-600 text-sm">검색 결과가 없습니다</p>
            {favOnly && <button onClick={() => setFavOnly(false)} className="mt-2 text-xs text-blue-400">전체 보기</button>}
          </div>
        )}
      </div>
    </div>
  )
}