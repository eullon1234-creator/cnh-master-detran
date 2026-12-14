import React, { useState, useEffect } from 'react'
import {
  Home,
  BookOpen,
  OctagonAlert,
  ClipboardCheck,
  Brain,
  Moon,
  Sun,
  Car,
} from 'lucide-react'
import Dashboard from './components/Dashboard'
import StudyGuide from './components/StudyGuide'
import SignsGallery from './components/SignsGallery'
import ExamSimulator from './components/ExamSimulator'
import QuickPractice from './components/QuickPractice'

const STORAGE_KEY = 'cnh-master-progress-v1'

const DEFAULT_PROGRESS = {
  examHistory: [],
  wrongQuestionIds: [],
  completedModules: [],
}

const NAV_ITEMS = [
  { id: 'home', label: 'Início', icon: Home },
  { id: 'study', label: 'Aprender', icon: BookOpen },
  { id: 'signs', label: 'Placas', icon: OctagonAlert },
  { id: 'practice', label: 'Treinar', icon: Brain },
  { id: 'exam', label: 'Simulado', icon: ClipboardCheck },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [practiceFilter, setPracticeFilter] = useState('all')
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('cnh-master-theme') === 'dark'
    } catch {
      return false
    }
  })

  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? { ...DEFAULT_PROGRESS, ...JSON.parse(saved) } : DEFAULT_PROGRESS
    } catch {
      return DEFAULT_PROGRESS
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // ignore storage quota errors
    }
  }, [progress])

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      localStorage.setItem('cnh-master-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('cnh-master-theme', 'light')
    }
  }, [darkMode])

  const handleToggleModule = (moduleId) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(moduleId)
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((id) => id !== moduleId)
          : [...prev.completedModules, moduleId],
      }
    })
  }

  const handleFinishExam = ({ score, total, wrongIds, rightIds }) => {
    const now = new Date()
    const dateStr = now.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })

    setProgress((prev) => {
      const updatedWrongs = new Set(prev.wrongQuestionIds)
      wrongIds.forEach((id) => updatedWrongs.add(id))
      rightIds.forEach((id) => updatedWrongs.delete(id))

      return {
        ...prev,
        examHistory: [
          { score, total, date: dateStr },
          ...prev.examHistory.slice(0, 19),
        ],
        wrongQuestionIds: Array.from(updatedWrongs),
      }
    })
  }

  const handlePracticeAnswer = (questionId, isCorrect) => {
    setProgress((prev) => {
      const set = new Set(prev.wrongQuestionIds)
      if (isCorrect) set.delete(questionId)
      else set.add(questionId)
      return { ...prev, wrongQuestionIds: Array.from(set) }
    })
  }

  const goToPractice = (filter = 'all') => {
    setPracticeFilter(filter)
    setActiveTab('practice')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigate = (tab) => {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col md:flex-row transition-colors">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 md:fixed md:inset-y-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-30">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Car className="w-6 h-6" />
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight block leading-none">
              CNH Master
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              DETRAN 2025/2026
            </span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
                {item.id === 'practice' && progress.wrongQuestionIds.length > 0 && (
                  <span
                    className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300'
                    }`}
                  >
                    {progress.wrongQuestionIds.length}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setDarkMode((d) => !d)}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 transition cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            {darkMode ? 'Modo Claro' : 'Modo Escuro'}
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-30 flex items-center justify-between bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Car className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-sm block leading-none">CNH Master</span>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              Prova Teórica DETRAN
            </span>
          </div>
        </div>
        <button
          onClick={() => setDarkMode((d) => !d)}
          aria-label="Alternar tema"
          className="rounded-lg bg-slate-100 dark:bg-slate-800 p-2 text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 md:pl-64 pb-24 md:pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
          {activeTab === 'home' && (
            <Dashboard
              progress={progress}
              onNavigate={navigate}
              onStartExam={() => navigate('exam')}
              onStartPractice={goToPractice}
            />
          )}
          {activeTab === 'study' && (
            <StudyGuide
              completedModules={progress.completedModules}
              onToggleComplete={handleToggleModule}
              onStartPractice={goToPractice}
            />
          )}
          {activeTab === 'signs' && <SignsGallery />}
          {activeTab === 'practice' && (
            <QuickPractice
              key={practiceFilter}
              initialFilter={practiceFilter}
              wrongQuestionIds={progress.wrongQuestionIds}
              onAnswerResult={handlePracticeAnswer}
            />
          )}
          {activeTab === 'exam' && (
            <ExamSimulator onFinishExam={handleFinishExam} />
          )}
        </div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 pt-1.5 pb-safe">
        <div className="grid grid-cols-5 gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition cursor-pointer ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400 font-extrabold'
                    : 'text-slate-500 dark:text-slate-400 font-medium'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                <span className="text-[10px] mt-1">{item.label}</span>
                {item.id === 'practice' && progress.wrongQuestionIds.length > 0 && (
                  <span className="absolute top-0.5 right-2.5 h-2 w-2 rounded-full bg-rose-500" />
                )}
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
