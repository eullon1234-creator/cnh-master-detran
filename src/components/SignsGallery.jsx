import React, { useState } from 'react'
import { Search, Layers, Grid, RotateCw, ChevronLeft, ChevronRight, Flame } from 'lucide-react'
import { SIGNS_DATA } from '../data/signsData'
import TrafficSign from './TrafficSign'

export default function SignsGallery() {
  const [mode, setMode] = useState('grid') // 'grid' | 'flashcard'
  const [filter, setFilter] = useState('all') // 'all' | 'hot' | 'Regulamentação' | 'Advertência'
  const [search, setSearch] = useState('')
  const [cardIdx, setCardIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const filtered = SIGNS_DATA.filter((s) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'hot'
        ? s.hot
        : s.category === filter
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q ||
      s.code.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q) ||
      s.meaning.toLowerCase().includes(q)
    return matchesFilter && matchesSearch
  })

  const activeCard = filtered[cardIdx % Math.max(filtered.length, 1)]

  const nextCard = () => {
    setFlipped(false)
    setCardIdx((prev) => (prev + 1) % filtered.length)
  }

  const prevCard = () => {
    setFlipped(false)
    setCardIdx((prev) => (prev - 1 + filtered.length) % filtered.length)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Placas que Mais Caem no DETRAN
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Regulamentação (vermelho = obrigação/proibição) e Advertência (amarelo = alerta de perigo).
          </p>
        </div>

        {/* Mode toggle */}
        <div className="inline-flex rounded-xl bg-slate-200/80 dark:bg-slate-800 p-1 self-start">
          <button
            onClick={() => setMode('grid')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              mode === 'grid'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Grid className="w-4 h-4" /> Catálogo
          </button>
          <button
            onClick={() => {
              setMode('flashcard')
              setCardIdx(0)
              setFlipped(false)
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              mode === 'flashcard'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Layers className="w-4 h-4" /> Modo Flashcard
          </button>
        </div>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setCardIdx(0)
            }}
            placeholder="Buscar placa por código (ex: R-28) ou nome..."
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'Todas' },
            { id: 'hot', label: 'Mais Cobradas' },
            { id: 'Regulamentação', label: 'Regulamentação' },
            { id: 'Advertência', label: 'Advertência' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setFilter(tab.id)
                setCardIdx(0)
                setFlipped(false)
              }}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                filter === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-10 text-center text-slate-500">
          Nenhuma placa encontrada para essa busca.
        </div>
      ) : mode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((sign) => (
            <div
              key={sign.code}
              className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 shadow-sm flex flex-col justify-between gap-3"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 rounded-xl bg-slate-50 dark:bg-slate-900/70 p-2 border border-slate-100 dark:border-slate-700">
                  <TrafficSign code={sign.code} size={76} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">
                      {sign.code}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        sign.category === 'Regulamentação'
                          ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                      }`}
                    >
                      {sign.category}
                    </span>
                    {sign.hot && (
                      <Flame className="w-3.5 h-3.5 text-orange-500" title="Cai muito na prova!" />
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm mt-1 leading-snug">
                    {sign.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {sign.meaning}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-700/60">
                <strong className="text-amber-600 dark:text-amber-400">Dica: </strong>
                {sign.tip}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Flashcard Mode */
        <div className="max-w-lg mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>
              Placa {(cardIdx % filtered.length) + 1} de {filtered.length}
            </span>
            <span>Toque no cartão para revelar a resposta</span>
          </div>

          <button
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[340px] rounded-3xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-blue-400 p-6 sm:p-8 shadow-md flex flex-col items-center justify-center text-center transition cursor-pointer"
          >
            <TrafficSign code={activeCard.code} size={132} />

            {!flipped ? (
              <div className="mt-6 space-y-2">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                  Qual é o nome e o significado desta placa?
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 px-4 py-1.5 text-xs font-bold">
                  <RotateCw className="w-3.5 h-3.5" /> Toque para virar
                </span>
              </div>
            ) : (
              <div className="mt-5 space-y-2.5 animate-fadeIn">
                <div className="inline-flex items-center gap-2">
                  <span className="rounded-md bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 px-2.5 py-0.5 text-xs font-extrabold">
                    {activeCard.code}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {activeCard.category}
                  </span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {activeCard.name}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeCard.meaning}
                </p>
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 p-3 text-xs text-amber-900 dark:text-amber-200 text-left">
                  <strong>Macete: </strong>
                  {activeCard.tip}
                </div>
              </div>
            )}
          </button>

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={prevCard}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Anterior
            </button>
            <button
              onClick={nextCard}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 py-3 text-sm font-bold text-white transition cursor-pointer"
            >
              Próxima <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
