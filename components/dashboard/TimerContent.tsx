'use client'

import { useStudy } from '@/context/StudyContext'
import { Button } from '@/components/ui/button'
import { Play, Pause, RotateCcw, Sparkles, Trophy, Flame, Zap, Quote, CheckCircle2 } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function TimerContent() {
  const {
    timerMinutes,
    timerSeconds,
    isTimerRunning,
    motivationalQuotes,
    totalStudyHours,
    subjects,
    startTimer,
    pauseTimer,
    resetTimer,
    setTimerMinutes,
    completeStudySession,
  } = useStudy()

  const [mounted, setMounted] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState<string>('')

  useEffect(() => setMounted(true), [])

  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]

  const presets = [
    { label: '5m', value: 5 },
    { label: '15m', value: 15 },
    { label: '25m', value: 25 },
    { label: '45m', value: 45 },
    { label: '60m', value: 60 },
  ]

  const [initialMinutes, setInitialMinutes] = useState(25)

  useEffect(() => {
    if (!isTimerRunning) {
      setInitialMinutes(timerMinutes)
    }
  }, [timerMinutes, isTimerRunning])

  const totalSeconds = timerMinutes * 60 + timerSeconds
  const initialSeconds = initialMinutes * 60
  const percentage = isTimerRunning ? Math.max(0, Math.min(100, (totalSeconds / initialSeconds) * 100)) : 100

  if (!mounted) return null

  return (
    <div className="space-y-10 max-w-4xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground">
            Focus <span className="text-gradient">Timer</span>
          </h1>
          <p className="text-muted-foreground font-medium">Deep work made simple and aesthetic.</p>
        </div>
        <div className="flex items-center gap-3 bg-secondary/50 p-2 rounded-2xl border border-border">
          {presets.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setTimerMinutes(preset.value)}
              className={`px-4 py-2 rounded-xl text-sm font-black transition-all ${
                timerMinutes === preset.value
                  ? 'gradient-primary text-white shadow-glow'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Selection */}
      <div className="max-w-md mx-auto w-full">
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="w-full h-14 rounded-2xl border-2 border-border bg-secondary/30 px-6 text-foreground font-bold focus:border-primary focus:outline-none transition-all appearance-none cursor-pointer"
        >
          <option value="" className="bg-card">Select Subject to Study</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id} className="bg-card">
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Timer Display */}
        <div className="relative flex flex-col items-center">
          <div className="relative w-80 h-80 sm:w-96 sm:h-96 group">
            {/* Outer Glow */}
            <div className={`absolute inset-0 gradient-primary blur-3xl opacity-10 rounded-full transition-opacity duration-1000 ${isTimerRunning ? 'opacity-20 animate-pulse' : ''}`} />
            
            {/* Progress Circle SVG */}
            <svg className="w-full h-full transform -rotate-90 filter drop-shadow-2xl">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-secondary/50"
              />
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="url(#timer-gradient)"
                strokeWidth="12"
                strokeDasharray="283%"
                strokeDashoffset={`${283 - (283 * percentage) / 100}%`}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear"
              />
              <defs>
                <linearGradient id="timer-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--color-primary)" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>

            {/* Timer Text Container */}
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2">
              <div className="text-7xl sm:text-8xl font-black text-foreground tabular-nums tracking-tighter filter drop-shadow-sm">
                {String(timerMinutes).padStart(2, '0')}<span className="animate-pulse">:</span>{String(timerSeconds).padStart(2, '0')}
              </div>
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-widest">
                {isTimerRunning ? <Flame className="w-3.5 h-3.5 animate-bounce" /> : <Zap className="w-3.5 h-3.5" />}
                {isTimerRunning ? 'Deep Focus Active' : 'Ready to Start'}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-8 mt-12">
            <button
              onClick={resetTimer}
              className="p-4 rounded-2xl bg-secondary text-muted-foreground hover:text-foreground hover:bg-border transition-all hover:rotate-[-45deg]"
              title="Reset Timer"
            >
              <RotateCcw className="w-8 h-8" />
            </button>

            <button
              onClick={isTimerRunning ? pauseTimer : startTimer}
              className={`w-24 h-24 rounded-[2.5rem] flex items-center justify-center transition-all duration-500 shadow-premium group relative overflow-hidden ${
                isTimerRunning ? 'bg-secondary' : 'gradient-primary shadow-glow hover:scale-105'
              }`}
            >
              {isTimerRunning ? (
                <Pause className="w-10 h-10 text-foreground group-hover:scale-110 transition-transform" />
              ) : (
                <>
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Play className="w-10 h-10 text-white fill-current ml-2 transition-transform group-hover:scale-110" />
                </>
              )}
            </button>

            <button
              onClick={() => {
                const totalElapsed = (initialMinutes * 60) - (timerMinutes * 60 + timerSeconds)
                const hoursToRecord = Math.max(0, totalElapsed / 3600)
                if (hoursToRecord > 0) {
                  completeStudySession(hoursToRecord, selectedSubject)
                }
                resetTimer()
              }}
              className="p-4 rounded-2xl bg-primary/10 text-primary hover:bg-primary/20 transition-all group"
              title="Finish & Save Progress"
            >
              <CheckCircle2 className="w-8 h-8 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        {/* Info & Stats */}
        <div className="space-y-8">
          {/* Quote Card */}
          <div className="relative p-8 rounded-[2.5rem] bg-card border border-border overflow-hidden shadow-premium group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <Quote className="w-24 h-24 rotate-180" />
            </div>
            <div className="relative z-10 space-y-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <p className="text-xl font-bold italic text-foreground leading-relaxed">
                "{randomQuote || "The only way to do great work is to love what you do."}"
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-secondary/30 border border-border group hover:border-primary/30 transition-all">
              <Trophy className="w-8 h-8 text-yellow-500 mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Study Hours</p>
              <p className="text-3xl font-black text-foreground">{totalStudyHours.toFixed(1)}h</p>
            </div>
            <div className="p-6 rounded-3xl bg-secondary/30 border border-border group hover:border-primary/30 transition-all">
              <Flame className="w-8 h-8 text-orange-500 mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Sessions</p>
              <p className="text-3xl font-black text-foreground">{Math.round(totalStudyHours / 0.4)}</p>
            </div>
          </div>

          {/* Tips Section */}
          <div className="p-8 rounded-[2.5rem] bg-secondary/20 border border-border">
            <h3 className="text-lg font-black text-foreground uppercase tracking-widest mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Pro Focus Tips
            </h3>
            <ul className="space-y-4">
              {[
                'Use the 25-minute Deep Focus method.',
                'Take a 5-minute break to stretch.',
                'Silence all notifications immediately.',
                'Hydrate every 2 sessions.',
              ].map((tip, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-bold text-muted-foreground group">
                  <div className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
