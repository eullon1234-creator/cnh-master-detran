import React from 'react'
import {
  Play,
  BookOpen,
  AlertTriangle,
  Trophy,
  Target,
  CheckCircle2,
  Clock,
  Flame,
  ArrowRight,
  RotateCcw,
} from 'lucide-react'
import { CATEGORIES, SEVEN_DAY_PLAN, STUDY_MODULES } from '../data/studyContent'

export default function Dashboard({
  progress,
  onNavigate,
  onStartExam,
  onStartPractice,
}) {
  const { examHistory, wrongQuestionIds, completedModules } = progress
  const totalExams = examHistory.length
  const bestScore = totalExams > 0 ? Math.max(...examHistory.map((e) => e.score)) : 0
  const avgScore =
    totalExams > 0
      ? Math.round(examHistory.reduce((acc, e) => acc + e.score, 0) / totalExams)
      : 0
  const approvedCount = examHistory.filter((e) => e.score >= 20).length
  const studyPercent = Math.round((completedModules.length / STUDY_MODULES.length) * 100)

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-6 sm:p-8 text-white shadow-lg">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 border border-blue-400/30 px-3 py-1 text-xs font-semibold text-blue-200 mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            Atualizado CTB + Resolução CONTRAN 1.020/2025
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Rumo à Aprovação na Prova do DETRAN
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            Foco total no que mais cai hoje: <strong className="text-white">Legislação, Direção Defensiva e Sinalização</strong> somam mais de <strong className="text-amber-300">75% da prova</strong>. Estude os macetes e faça simulados idênticos ao exame oficial.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={onStartExam}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.99] px-5 py-3.5 text-sm font-bold text-white shadow-md transition cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Fazer Simulado Oficial (30 questões)
            </button>
            <button
              onClick={() => onNavigate('study')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-5 py-3.5 text-sm font-semibold text-white transition cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Aprender do Zero (Guia + Macetes)
            </button>
          </div>
        </div>
        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-500/15 blur-2xl" />
        <div className="pointer-events-none absolute right-8 -bottom-16 h-40 w-40 rounded-full bg-emerald-500/15 blur-2xl" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
            <span>MELHOR NOTA</span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {bestScore}<span className="text-sm font-medium text-slate-400">/30</span>
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Mínimo oficial: 20 acertos
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
            <span>SIMULADOS</span>
            <Target className="w-4 h-4 text-blue-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalExams}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {approvedCount} aprovado(s) · Média {avgScore}/30
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
            <span>AULAS LIDAS</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {studyPercent}%
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {completedModules.length} de {STUDY_MODULES.length} módulos
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
            <span>PARA REVISAR</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {wrongQuestionIds.length}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {wrongQuestionIds.length > 0 ? 'Questões erradas salvas' : 'Nenhum erro pendente!'}
          </p>
        </div>
      </div>

      {/* Revisão de Erros Callout */}
      {wrongQuestionIds.length > 0 && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 p-4">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-rose-100 dark:bg-rose-900/60 p-2 text-rose-600 dark:text-rose-300">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-rose-900 dark:text-rose-100 text-sm sm:text-base">
                Você tem {wrongQuestionIds.length} {wrongQuestionIds.length === 1 ? 'questão errada' : 'questões erradas'} para revisar
              </h3>
              <p className="text-xs sm:text-sm text-rose-700 dark:text-rose-300">
                Revisar exatamente onde você errou é a forma mais rápida de subir sua nota antes da prova.
              </p>
            </div>
          </div>
          <button
            onClick={() => onStartPractice('errors')}
            className="w-full sm:w-auto shrink-0 rounded-lg bg-rose-600 hover:bg-rose-700 px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition cursor-pointer"
          >
            Revisar Erros Agora
          </button>
        </div>
      )}

      {/* Two columns on desktop: 7-Day Plan + Exam Weights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Roteiro 7 Dias */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Roteiro Intensivo — Prova na Próxima Semana
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Siga na ordem para cobrir 100% do que realmente cai em 7 dias
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {SEVEN_DAY_PLAN.map((item, idx) => (
              <div
                key={idx}
                onClick={() =>
                  item.categoryId ? onStartPractice(item.categoryId) : onStartExam()
                }
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-100 dark:border-slate-700/70 bg-slate-50/70 dark:bg-slate-900/40 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 p-3 transition cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-bold text-xs px-2.5 py-1.5">
                    {item.day}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                      {item.focus}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 transition" />
              </div>
            ))}
          </div>
        </div>

        {/* Peso de cada matéria */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              O que mais cai na prova hoje
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Distribuição real das 30 questões do Banco Nacional (SENATRAN)
            </p>

            <div className="space-y-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onStartPractice(cat.id)}
                  className="w-full text-left rounded-xl border border-slate-100 dark:border-slate-700/70 bg-slate-50/60 dark:bg-slate-900/30 hover:border-blue-300 dark:hover:border-blue-600 p-3 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {cat.name}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        cat.priority === 'ALTA'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      PRIORIDADE {cat.priority}
                    </span>
                  </div>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                    {cat.weight}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {examHistory.length > 0 && (
            <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-700">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Últimos Simulados
              </h3>
              <div className="space-y-1.5">
                {examHistory.slice(0, 3).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs bg-slate-50 dark:bg-slate-900/50 rounded-lg px-3 py-2"
                  >
                    <span className="text-slate-600 dark:text-slate-300">{item.date}</span>
                    <span
                      className={`font-bold ${
                        item.score >= 20
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {item.score}/30 — {item.score >= 20 ? 'Aprovado' : 'Reprovado'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
