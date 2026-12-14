import React, { useState, useEffect, useCallback } from 'react'
import {
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Award,
  AlertTriangle,
  RotateCcw,
  Lightbulb,
  ShieldCheck,
  Grid,
} from 'lucide-react'
import { generateOfficialExam } from '../data/questions'
import { CATEGORIES } from '../data/studyContent'
import TrafficSign from './TrafficSign'

const LETTERS = ['A', 'B', 'C', 'D']

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export default function ExamSimulator({ onFinishExam }) {
  const [phase, setPhase] = useState('intro') // 'intro' | 'running' | 'result'
  const [durationMinutes, setDurationMinutes] = useState(60)
  const [questions, setQuestions] = useState([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [flagged, setFlagged] = useState({})
  const [timeLeft, setTimeLeft] = useState(60 * 60)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [showGrid, setShowGrid] = useState(false)
  const [reviewFilter, setReviewFilter] = useState('all') // 'all' | 'wrong' | 'correct'
  const [confirmFinish, setConfirmFinish] = useState(false)

  const finishExam = useCallback(() => {
    setPhase('result')
    setConfirmFinish(false)
    let score = 0
    const wrongIds = []
    const rightIds = []

    questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) {
        score++
        rightIds.push(q.id)
      } else {
        wrongIds.push(q.id)
      }
    })

    onFinishExam({
      score,
      total: questions.length,
      wrongIds,
      rightIds,
      elapsedSeconds,
    })
  }, [answers, elapsedSeconds, onFinishExam, questions])

  // Countdown timer
  useEffect(() => {
    if (phase !== 'running') return
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          finishExam()
          return 0
        }
        return prev - 1
      })
      setElapsedSeconds((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [phase, finishExam])

  // Keyboard shortcuts on desktop (A/B/C/D and arrows)
  useEffect(() => {
    if (phase !== 'running') return
    const handleKey = (e) => {
      if (confirmFinish) return
      const key = e.key.toLowerCase()
      if (key === 'arrowright') setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
      else if (key === 'arrowleft') setCurrentIdx((i) => Math.max(0, i - 1))
      else if (['a', 'b', 'c', 'd'].includes(key)) {
        const optIndex = LETTERS.indexOf(key.toUpperCase())
        setAnswers((prev) => ({ ...prev, [currentIdx]: optIndex }))
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [phase, currentIdx, questions.length, confirmFinish])

  const startExam = () => {
    const exam = generateOfficialExam()
    setQuestions(exam)
    setAnswers({})
    setFlagged({})
    setCurrentIdx(0)
    setTimeLeft(durationMinutes * 60)
    setElapsedSeconds(0)
    setShowGrid(false)
    setConfirmFinish(false)
    setReviewFilter('all')
    setPhase('running')
  }

  // ===================== INTRO SCREEN =====================
  if (phase === 'intro') {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-blue-100 dark:bg-blue-900/50 p-3 text-blue-600 dark:text-blue-400">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Padrão Oficial SENATRAN / DETRAN
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                Simulado Oficial da Prova Teórica
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Exatamente como no dia do exame: cronômetro real, 30 questões balanceadas por matéria e correção comentada no final.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 p-3.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Questões</p>
              <p className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">30 questões</p>
              <p className="text-[11px] text-slate-500">4 alternativas (A–D)</p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 p-3.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Aprovação</p>
              <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">20+ acertos</p>
              <p className="text-[11px] text-slate-500">Res. CONTRAN 1.020/2025</p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 p-3.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Duração</p>
              <p className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">{durationMinutes} minutos</p>
              <p className="text-[11px] text-slate-500">Cronômetro regressivo</p>
            </div>
          </div>

          {/* Time option */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Escolha o tempo de prova
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => setDurationMinutes(60)}
                className={`rounded-xl border-2 p-3.5 text-left transition cursor-pointer ${
                  durationMinutes === 60
                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <p className="font-bold text-sm text-slate-900 dark:text-white">
                  Padrão Oficial — 60 minutos
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Tempo regular do terminal eletrônico do DETRAN.
                </p>
              </button>
              <button
                onClick={() => setDurationMinutes(120)}
                className={`rounded-xl border-2 p-3.5 text-left transition cursor-pointer ${
                  durationMinutes === 120
                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <p className="font-bold text-sm text-slate-900 dark:text-white">
                  Tempo em Dobro — 120 minutos
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Direito garantido por lei para Dislexia, TDAH ou TEA.
                </p>
              </button>
            </div>
          </div>

          <button
            onClick={startExam}
            className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.99] py-4 text-base font-extrabold text-white shadow-md transition cursor-pointer"
          >
            Iniciar Prova Agora
          </button>
        </div>
      </div>
    )
  }

  // ===================== RUNNING EXAM SCREEN =====================
  if (phase === 'running') {
    const q = questions[currentIdx]
    const answeredCount = Object.keys(answers).length
    const isLowTime = timeLeft <= 10 * 60
    const catInfo = CATEGORIES.find((c) => c.id === q.category)

    return (
      <div className="max-w-3xl mx-auto space-y-4">
        {/* Top Exam Bar */}
        <div className="sticky top-0 z-20 rounded-2xl bg-slate-900 text-white px-4 py-3 shadow-md flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-xs sm:text-sm font-extrabold bg-white/15 px-2.5 py-1 rounded-lg">
              {currentIdx + 1} / {questions.length}
            </span>
            <span className="hidden sm:inline text-xs text-slate-300">
              {answeredCount} respondidas
            </span>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 font-mono text-sm sm:text-base font-extrabold px-3 py-1 rounded-lg ${
              isLowTime ? 'bg-rose-600 animate-pulse' : 'bg-white/10'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTime(timeLeft)}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowGrid((g) => !g)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 px-2.5 py-1.5 text-xs font-bold transition cursor-pointer"
              title="Mapa de questões"
            >
              <Grid className="w-4 h-4" />
              <span className="hidden sm:inline">Mapa</span>
            </button>
            <button
              onClick={() => setConfirmFinish(true)}
              className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-extrabold transition cursor-pointer"
            >
              Finalizar
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${(answeredCount / questions.length) * 100}%` }}
          />
        </div>

        {/* Question Map (Collapsible) */}
        {showGrid && (
          <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Navegar pelas 30 questões
              </span>
              <div className="flex items-center gap-3 text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" /> Respondida
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" /> Revisão
                </span>
              </div>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
              {questions.map((_, i) => {
                const isCurr = i === currentIdx
                const isAns = answers[i] !== undefined
                const isFlg = flagged[i]
                return (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrentIdx(i)
                      setShowGrid(false)
                    }}
                    className={`relative h-9 rounded-lg text-xs font-bold transition cursor-pointer ${
                      isCurr
                        ? 'ring-2 ring-blue-600 bg-blue-50 dark:bg-blue-900/60 text-blue-700 dark:text-blue-200'
                        : isAns
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {i + 1}
                    {isFlg && (
                      <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white dark:ring-slate-800" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Question Card */}
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-md bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2.5 py-1 text-xs font-bold">
              {catInfo?.name}
            </span>
            <button
              onClick={() =>
                setFlagged((prev) => ({ ...prev, [currentIdx]: !prev[currentIdx] }))
              }
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                flagged[currentIdx]
                  ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              {flagged[currentIdx] ? 'Marcada p/ revisão' : 'Marcar p/ revisar'}
            </button>
          </div>

          {q.signCode && (
            <div className="flex justify-center py-2">
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 p-4">
                <TrafficSign code={q.signCode} size={116} />
              </div>
            </div>
          )}

          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
            {q.question}
          </h2>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const selected = answers[currentIdx] === idx
              return (
                <button
                  key={idx}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [currentIdx]: idx }))
                  }
                  className={`w-full flex items-start gap-3.5 rounded-xl border-2 p-3.5 sm:p-4 text-left transition cursor-pointer ${
                    selected
                      ? 'border-blue-600 bg-blue-50/80 dark:bg-blue-950/50 text-slate-900 dark:text-white shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <span
                    className={`shrink-0 flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold ${
                      selected
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {LETTERS[idx]}
                  </span>
                  <span className="text-sm sm:text-base leading-snug pt-0.5">{opt}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            disabled={currentIdx === 0}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Anterior
          </button>

          {currentIdx < questions.length - 1 ? (
            <button
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="flex-1 sm:flex-none sm:min-w-[160px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-3 text-sm font-bold text-white cursor-pointer transition"
            >
              Próxima <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => setConfirmFinish(true)}
              className="flex-1 sm:flex-none sm:min-w-[180px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-3 text-sm font-extrabold text-white cursor-pointer transition"
            >
              Entregar Prova
            </button>
          )}
        </div>

        {/* Confirm Modal */}
        {confirmFinish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Finalizar Simulado?
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Você respondeu <strong>{answeredCount}</strong> de{' '}
                <strong>{questions.length}</strong> questões.
                {answeredCount < questions.length && (
                  <span className="block mt-1.5 text-amber-600 dark:text-amber-400 font-semibold">
                    Atenção: ainda faltam {questions.length - answeredCount} questões sem resposta!
                  </span>
                )}
              </p>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setConfirmFinish(false)}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-600 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Voltar à Prova
                </button>
                <button
                  onClick={finishExam}
                  className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 py-2.5 text-sm font-extrabold text-white cursor-pointer"
                >
                  Corrigir Agora
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ===================== RESULT SCREEN =====================
  const score = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correct ? acc + 1 : acc),
    0
  )
  const approved = score >= 20
  const percent = Math.round((score / questions.length) * 100)

  // Breakdown by category
  const breakdown = CATEGORIES.map((cat) => {
    const catQs = questions
      .map((q, idx) => ({ q, idx }))
      .filter((item) => item.q.category === cat.id)
    const right = catQs.filter((item) => answers[item.idx] === item.q.correct).length
    return {
      ...cat,
      total: catQs.length,
      right,
      pct: catQs.length > 0 ? Math.round((right / catQs.length) * 100) : 0,
    }
  }).filter((b) => b.total > 0)

  const reviewItems = questions
    .map((q, idx) => ({
      q,
      idx,
      userAns: answers[idx],
      isCorrect: answers[idx] === q.correct,
    }))
    .filter((item) => {
      if (reviewFilter === 'wrong') return !item.isCorrect
      if (reviewFilter === 'correct') return item.isCorrect
      return true
    })

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Score Banner */}
      <div
        className={`rounded-2xl p-6 sm:p-8 text-white shadow-lg ${
          approved
            ? 'bg-gradient-to-br from-emerald-600 to-teal-700'
            : 'bg-gradient-to-br from-rose-600 to-red-700'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-white/20 p-3">
              {approved ? <Award className="w-9 h-9" /> : <AlertTriangle className="w-9 h-9" />}
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-white/80">
                Resultado do Simulado Oficial
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                {approved ? 'PARABÉNS! APROVADO!' : 'QUASE LÁ! CONTINUE TREINANDO'}
              </h1>
              <p className="text-sm text-white/90 mt-1">
                {approved
                  ? score >= 21
                    ? 'Você passou com folga, acima inclusive da meta antiga de 70% (21 acertos)!'
                    : 'Você atingiu o mínimo nacional (20 acertos). Tente chegar a 24+ para ir com folga!'
                  : `Faltaram apenas ${20 - score} acertos para atingir o mínimo de 20. Revise os erros abaixo!`}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-black/20 px-5 py-3 text-center shrink-0">
            <p className="text-3xl font-extrabold">
              {score}<span className="text-lg font-semibold text-white/75">/30</span>
            </p>
            <p className="text-xs font-semibold text-white/85">
              {percent}% · Tempo {formatTime(elapsedSeconds)}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={startExam}
            className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100 px-4 py-2.5 text-sm font-extrabold transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Fazer Novo Simulado
          </button>
        </div>
      </div>

      {/* Desempenho por Matéria */}
      <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 shadow-sm space-y-3">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
          Desempenho por Matéria
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {breakdown.map((b) => (
            <div key={b.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-700 dark:text-slate-300">{b.name}</span>
                <span
                  className={
                    b.pct >= 70
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }
                >
                  {b.right}/{b.total} ({b.pct}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    b.pct >= 70 ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${b.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gabarito Comentado */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Gabarito Comentado (Aprenda com cada questão)
          </h2>
          <div className="flex gap-2">
            {[
              { id: 'all', label: `Todas (${questions.length})` },
              { id: 'wrong', label: `Erros (${questions.length - score})` },
              { id: 'correct', label: `Acertos (${score})` },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setReviewFilter(f.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  reviewFilter === f.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {reviewItems.map(({ q, idx, userAns, isCorrect }) => (
            <div
              key={q.id}
              className={`rounded-2xl bg-white dark:bg-slate-800 border p-5 shadow-sm space-y-3 ${
                isCorrect
                  ? 'border-emerald-200 dark:border-emerald-800/60'
                  : 'border-rose-200 dark:border-rose-800/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                  Questão {idx + 1}
                </span>
                {isCorrect ? (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" /> Você acertou
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-rose-600 dark:text-rose-400">
                    <XCircle className="w-4 h-4" />{' '}
                    {userAns === undefined ? 'Em branco' : 'Você errou'}
                  </span>
                )}
              </div>

              {q.signCode && (
                <div className="flex justify-center py-1">
                  <TrafficSign code={q.signCode} size={84} />
                </div>
              )}

              <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {q.question}
              </p>

              <div className="space-y-1.5 text-xs sm:text-sm">
                {q.options.map((opt, optIdx) => {
                  const isRightOpt = optIdx === q.correct
                  const isUserOpt = optIdx === userAns
                  return (
                    <div
                      key={optIdx}
                      className={`rounded-lg px-3 py-2 border ${
                        isRightOpt
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100 font-bold'
                          : isUserOpt && !isRightOpt
                          ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100 line-through'
                          : 'border-transparent text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <span className="font-extrabold mr-2">{LETTERS[optIdx]})</span>
                      {opt}
                    </div>
                  )
                })}
              </div>

              <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 p-3.5 text-xs sm:text-sm text-blue-950 dark:text-blue-100 space-y-1">
                <p>
                  <strong>Explicação: </strong>
                  {q.explanation}
                </p>
                <p className="flex items-start gap-1.5 text-emerald-800 dark:text-emerald-300 font-semibold pt-1">
                  <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{q.tip}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
