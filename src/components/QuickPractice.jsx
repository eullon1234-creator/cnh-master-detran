import React, { useState, useMemo, useEffect } from 'react'
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Brain,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { QUESTIONS } from '../data/questions'
import { CATEGORIES } from '../data/studyContent'
import TrafficSign from './TrafficSign'
import { isSpeechSupported, speakText, stopSpeaking } from '../utils/speech'

const LETTERS = ['A', 'B', 'C', 'D']

export default function QuickPractice({
  initialFilter = 'all',
  wrongQuestionIds = [],
  onAnswerResult,
}) {
  const [filter, setFilter] = useState(initialFilter)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [sessionStats, setSessionStats] = useState({ right: 0, wrong: 0 })
  const [isSpeaking, setIsSpeaking] = useState(false)

  useEffect(() => {
    return () => stopSpeaking()
  }, [])

  const pool = useMemo(() => {
    if (filter === 'errors') {
      return QUESTIONS.filter((q) => wrongQuestionIds.includes(q.id))
    }
    if (filter === 'all') return QUESTIONS
    return QUESTIONS.filter((q) => q.category === filter)
  }, [filter, wrongQuestionIds])

  const changeFilter = (newFilter) => {
    setFilter(newFilter)
    setIndex(0)
    setSelected(null)
  }

  const currentQ = pool[index]

  const handleSelect = (optIdx) => {
    if (selected !== null) return
    setSelected(optIdx)
    const isCorrect = optIdx === currentQ.correct
    setSessionStats((prev) => ({
      right: prev.right + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
    }))
    onAnswerResult(currentQ.id, isCorrect)
  }

  const handleNext = () => {
    stopSpeaking()
    setIsSpeaking(false)
    setSelected(null)
    if (index + 1 < pool.length) {
      setIndex((i) => i + 1)
    } else {
      setIndex(0)
    }
  }

  const handleToggleSpeech = () => {
    if (!currentQ) return
    if (isSpeaking) {
      stopSpeaking()
      setIsSpeaking(false)
      return
    }
    const baseText = `${currentQ.question}. Alternativa A: ${currentQ.options[0]}. Alternativa B: ${currentQ.options[1]}. Alternativa C: ${currentQ.options[2]}. Alternativa D: ${currentQ.options[3]}.`
    const fullText =
      selected !== null
        ? `${baseText} Resposta correta: letra ${LETTERS[currentQ.correct]}. ${currentQ.explanation}. Dica: ${currentQ.tip}`
        : baseText
    setIsSpeaking(true)
    speakText(fullText, () => setIsSpeaking(false))
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Brain className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Treino com Explicação na Hora
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Responda sem pressão de tempo e aprenda imediatamente o porquê de cada resposta.
          </p>
        </div>

        {(sessionStats.right > 0 || sessionStats.wrong > 0) && (
          <div className="inline-flex items-center gap-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-bold self-start">
            <span className="text-emerald-600 dark:text-emerald-400">
              ✓ {sessionStats.right}
            </span>
            <span className="text-rose-600 dark:text-rose-400">
              ✗ {sessionStats.wrong}
            </span>
          </div>
        )}
      </div>

      {/* Topic Selector */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => changeFilter('all')}
          className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          Todas ({QUESTIONS.length})
        </button>
        {wrongQuestionIds.length > 0 && (
          <button
            onClick={() => changeFilter('errors')}
            className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              filter === 'errors'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
            }`}
          >
            Meus Erros ({wrongQuestionIds.length})
          </button>
        )}
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => changeFilter(cat.id)}
            className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              filter === cat.id
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>

      {pool.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-8 text-center space-y-3">
          <Sparkles className="w-10 h-10 text-emerald-500 mx-auto" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Zero erros pendentes!
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Você já revisou todas as questões que tinha errado. Escolha outra matéria ou faça um Simulado Oficial.
          </p>
          <button
            onClick={() => changeFilter('all')}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-4 py-2.5 text-sm font-bold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Treinar Todas as Questões
          </button>
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span className="rounded-md bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2.5 py-1">
              {CATEGORIES.find((c) => c.id === currentQ.category)?.name}
            </span>
            <div className="flex items-center gap-2">
              {isSpeechSupported() && (
                <button
                  onClick={handleToggleSpeech}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                    isSpeaking
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" /> Parar
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" /> Ouvir
                    </>
                  )}
                </button>
              )}
              <span>
                Questão {index + 1} de {pool.length}
              </span>
            </div>
          </div>

          {currentQ.signCode && (
            <div className="flex justify-center py-2">
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 p-4">
                <TrafficSign code={currentQ.signCode} size={112} />
              </div>
            </div>
          )}

          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
            {currentQ.question}
          </h2>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, optIdx) => {
              const answered = selected !== null
              const isCorrectOpt = optIdx === currentQ.correct
              const isSelected = optIdx === selected

              let style =
                'border-slate-200 dark:border-slate-700 hover:border-blue-400 text-slate-700 dark:text-slate-200'
              if (answered) {
                if (isCorrectOpt) {
                  style =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-bold'
                } else if (isSelected && !isCorrectOpt) {
                  style =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100'
                } else {
                  style = 'border-slate-200 dark:border-slate-700 opacity-60'
                }
              }

              return (
                <button
                  key={optIdx}
                  disabled={answered}
                  onClick={() => handleSelect(optIdx)}
                  className={`w-full flex items-start gap-3.5 rounded-xl border-2 p-3.5 sm:p-4 text-left transition ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  } ${style}`}
                >
                  <span
                    className={`shrink-0 flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold ${
                      answered && isCorrectOpt
                        ? 'bg-emerald-600 text-white'
                        : answered && isSelected && !isCorrectOpt
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {LETTERS[optIdx]}
                  </span>
                  <span className="text-sm sm:text-base leading-snug pt-0.5 flex-1">
                    {opt}
                  </span>
                  {answered && isCorrectOpt && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {answered && isSelected && !isCorrectOpt && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Instant Feedback */}
          {selected !== null && (
            <div className="space-y-4 pt-2">
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  selected === currentQ.correct
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800'
                }`}
              >
                <p
                  className={`text-sm font-extrabold ${
                    selected === currentQ.correct
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {selected === currentQ.correct
                    ? 'Excelente! Você acertou!'
                    : `Ops! A resposta certa é a letra ${LETTERS[currentQ.correct]}.`}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {currentQ.explanation}
                </p>
                <div className="flex items-start gap-2 pt-1 text-xs sm:text-sm font-semibold text-blue-800 dark:text-blue-300">
                  <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{currentQ.tip}</span>
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 py-3.5 text-sm font-extrabold text-white transition cursor-pointer"
              >
                {index + 1 < pool.length ? 'Próxima Questão' : 'Recomeçar Lista'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
