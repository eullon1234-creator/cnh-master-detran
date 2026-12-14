import React, { useState, useEffect } from 'react'
import {
  CheckCircle2,
  Circle,
  Lightbulb,
  AlertOctagon,
  ChevronDown,
  ChevronUp,
  PlayCircle,
  BookOpen,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { CATEGORIES, STUDY_MODULES } from '../data/studyContent'
import { isSpeechSupported, speakText, stopSpeaking } from '../utils/speech'

export default function StudyGuide({
  completedModules,
  onToggleComplete,
  onStartPractice,
}) {
  const [selectedCat, setSelectedCat] = useState('all')
  const [expandedId, setExpandedId] = useState(STUDY_MODULES[0].id)
  const [speakingId, setSpeakingId] = useState(null)

  useEffect(() => {
    return () => stopSpeaking()
  }, [])

  const handleSpeakModule = (mod) => {
    if (speakingId === mod.id) {
      stopSpeaking()
      setSpeakingId(null)
      return
    }
    const textParts = [
      mod.title,
      mod.summary,
      ...mod.sections.map((s) =>
        s.type === 'bullets'
          ? `${s.heading}. ${s.items.join('. ')}`
          : `${s.heading}. ${s.rows.map((r) => r.join(': ')).join('. ')}`
      ),
      `Macete para decorar: ${mod.mnemonic}`,
      `Cuidado com a pegadinha: ${mod.trap}`,
    ]
    setSpeakingId(mod.id)
    speakText(textParts.join('. '), () => setSpeakingId(null))
  }

  const filteredModules =
    selectedCat === 'all'
      ? STUDY_MODULES
      : STUDY_MODULES.filter((m) => m.categoryId === selectedCat)

  const getCatName = (catId) =>
    CATEGORIES.find((c) => c.id === catId)?.shortName || catId

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          Guia Didático — Aprenda o que é cada coisa
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Resumos diretos ao ponto com tabelas oficiais, macetes de memorização e pegadinhas que derrubam candidatos na prova.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setSelectedCat('all')}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
            selectedCat === 'all'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          Todas ({STUDY_MODULES.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCat(cat.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
              selectedCat === cat.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>

      {/* Modules List */}
      <div className="space-y-4">
        {filteredModules.map((mod) => {
          const isExpanded = expandedId === mod.id
          const isDone = completedModules.includes(mod.id)

          return (
            <div
              key={mod.id}
              className={`rounded-2xl bg-white dark:bg-slate-800 border transition shadow-sm overflow-hidden ${
                isDone
                  ? 'border-emerald-300 dark:border-emerald-700/70'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              {/* Header */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : mod.id)}
                className="w-full flex items-start justify-between gap-3 p-4 sm:p-5 text-left cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-700/30 transition"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2 py-0.5 text-[11px] font-bold">
                      {getCatName(mod.categoryId)}
                    </span>
                    <span className="rounded-md bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 px-2 py-0.5 text-[11px] font-bold">
                      {mod.tag}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Estudado
                      </span>
                    )}
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {mod.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {mod.summary}
                  </p>
                </div>
                <div className="shrink-0 mt-1 text-slate-400">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Content */}
              {isExpanded && (
                <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-slate-100 dark:border-slate-700/70 space-y-5">
                  {mod.sections.map((sec, idx) => (
                    <div key={idx} className="space-y-2">
                      <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                        {sec.heading}
                      </h3>

                      {sec.type === 'table' && (
                        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-slate-100 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200">
                              <tr>
                                {sec.headers.map((h, i) => (
                                  <th key={i} className="px-3 py-2.5 font-bold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                              {sec.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="bg-white dark:bg-slate-800/60"
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-3 py-2.5 ${
                                        cIdx === row.length - 1
                                          ? 'font-bold text-blue-700 dark:text-blue-300'
                                          : 'text-slate-700 dark:text-slate-300'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {sec.type === 'bullets' && (
                        <ul className="space-y-2">
                          {sec.items.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  {/* Macete */}
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 p-3.5 flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                        Macete para Decorar
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-100 mt-0.5 font-medium">
                        {mod.mnemonic}
                      </p>
                    </div>
                  </div>

                  {/* Pegadinha */}
                  <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 p-3.5 flex items-start gap-3">
                    <AlertOctagon className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                        Cuidado com a Pegadinha de Prova
                      </p>
                      <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-100 mt-0.5">
                        {mod.trap}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 pt-2">
                    {isSpeechSupported() && (
                      <button
                        onClick={() => handleSpeakModule(mod)}
                        className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                          speakingId === mod.id
                            ? 'bg-amber-500 text-white'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-600'
                        }`}
                      >
                        {speakingId === mod.id ? (
                          <>
                            <VolumeX className="w-4 h-4" /> Parar Áudio
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-4 h-4" /> Ouvir Aula
                          </>
                        )}
                      </button>
                    )}
                    <button
                      onClick={() => onToggleComplete(mod.id)}
                      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                        isDone
                          ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200'
                          : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90'
                      }`}
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> Concluído (Desmarcar)
                        </>
                      ) : (
                        <>
                          <Circle className="w-4 h-4" /> Marcar Aula como Estudada
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => onStartPractice(mod.categoryId)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4" />
                      Treinar Questões de {getCatName(mod.categoryId)}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
