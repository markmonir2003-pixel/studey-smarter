'use client'

import { useStudy } from '@/context/StudyContext'
import { CheckCircle, Clock, FileText, Brain, TrendingUp, Zap, ArrowRight, Calendar, Star, Sparkles, BookOpen, Plus, AlertCircle, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useUser } from '@clerk/nextjs'

interface HomeContentProps {
  navigate: (page: string) => void
}

export default function HomeContent({ navigate }: HomeContentProps) {
  const { tasks, subjects, notes, studyStreak, totalStudyHours, motivationalQuotes, reduceToday, recordActivity } = useStudy()
  const { user } = useUser()
  const [showStressModal, setShowStressModal] = useState(false)
  const [stressRelieved, setStressRelieved] = useState(false)

  const userName = user?.firstName || 'Scholar'

  const stats = [
    {
      label: 'Tasks Done',
      value: tasks.filter((t) => t.completed).length,
      icon: CheckCircle,
      color: 'text-green-500',
      bg: 'bg-green-500/10',
    },
    {
      label: 'Study Hours',
      value: totalStudyHours.toFixed(1),
      icon: Clock,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
    {
      label: 'Saved Notes',
      value: notes.length,
      icon: FileText,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
    },
    {
      label: 'Active Streak',
      value: `${studyStreak} Days`,
      icon: TrendingUp,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
    },
  ]

  const todayStr = new Date().toISOString().split('T')[0]
  const todayTasks = tasks.filter((t) => t.dueDate === todayStr && !t.completed)
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]

  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div className="relative p-6 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-border group shadow-premium bg-card">
        <div className="absolute inset-0 gradient-primary opacity-5 group-hover:opacity-10 transition-opacity" />
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              Progressing Well
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-tight">
              Welcome back, <span className="text-gradient">{userName}!</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed font-medium">
              {randomQuote || "Every small step brings you closer to your goals. Keep pushing forward!"}
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <Button 
                onClick={() => {
                  recordActivity()
                  navigate('timer')
                }}
                className="rounded-xl px-8 h-12 font-bold shadow-glow"
              >
                Start Studying
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  recordActivity()
                  navigate('planner')
                }}
                className="rounded-xl px-8 h-12 font-bold border-2"
              >
                View Schedule
              </Button>
            </div>
          </div>
          <div className="flex-shrink-0 animate-float md:block hidden">
            <div className="text-9xl filter drop-shadow-2xl grayscale hover:grayscale-0 transition-all duration-500">⚡</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="group p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] bg-card border border-border hover:border-primary/30 hover:shadow-premium transition-all duration-300 relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bg} blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity`} />
              <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300 shadow-sm`}>
                <Icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <p className="text-3xl font-black text-foreground tracking-tight">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Today's Tasks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-3">
              <Calendar className="w-7 h-7 text-primary" />
              Priority Tasks
            </h3>
            <Button 
              variant="ghost" 
              onClick={() => navigate('tasks')}
              className="text-sm font-bold text-primary hover:bg-primary/10 rounded-xl"
            >
              View All Tasks
            </Button>
          </div>
          <div className="space-y-4">
            {todayTasks.length > 0 ? (
              todayTasks.map((task) => (
                <div
                  key={task.id}
                  className="group flex items-center justify-between p-6 rounded-3xl bg-card border border-border hover:border-primary/40 hover:shadow-premium transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${
                      task.priority === 'high' ? 'bg-destructive/10 text-destructive' : 'bg-blue-500/10 text-blue-500'
                    }`}>
                      <Star className={`w-6 h-6 ${task.priority === 'high' ? 'fill-current' : ''}`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-xl tracking-tight">{task.title}</h4>
                      <p className="text-sm text-muted-foreground font-semibold uppercase tracking-widest">{task.subject}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border ${
                      task.priority === 'high' ? 'bg-destructive/10 text-destructive border-destructive/20' : 'bg-secondary text-muted-foreground border-border'
                    }`}>
                      {task.priority}
                    </span>
                    <Button variant="ghost" size="icon" className="rounded-2xl h-12 w-12 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                      <ArrowRight className="w-6 h-6" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-16 text-center glass-morphism rounded-[3rem] border-dashed border-2 border-border group hover:border-primary/30 transition-colors">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-10 h-10 text-muted-foreground/30" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">No pending tasks for today</h4>
                <p className="text-muted-foreground font-medium">You're all caught up! Take a break or start planning for tomorrow.</p>
              </div>
            )}
          </div>
        </div>

        {/* Stress Relief & Subjects */}
        <div className="space-y-10">
          {/* Stress Relief Card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 blur-2xl opacity-10 group-hover:opacity-20 transition-opacity rounded-[2rem]" />
            <Button
              onClick={() => setShowStressModal(true)}
              className="w-full h-32 flex flex-col items-center justify-center gap-2 rounded-[2rem] bg-gradient-to-br from-orange-400 to-red-600 text-white shadow-premium hover:scale-[1.02] transition-all border-none relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 blur-2xl rounded-full -mr-8 -mt-8" />
              <AlertCircle className="w-8 h-8 animate-pulse" />
              <span className="text-xl font-black tracking-tight">I'm Stressed 😅</span>
              <span className="text-xs font-bold text-white/80 uppercase tracking-widest">Instant Relief Plan</span>
            </Button>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-3">
              <BookOpen className="w-7 h-7 text-primary" />
              Subjects
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {subjects.map((subject) => {
                const daysUntilExam = (examDate: string) => {
                  const today = new Date(); today.setHours(0,0,0,0);
                  const exam = new Date(examDate); exam.setHours(0,0,0,0);
                  return Math.ceil((exam.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                }
                const daysLeft = daysUntilExam(subject.examDate)
                const totalHoursNeeded = Math.max(1, daysLeft * subject.dailyHours)

                const subjectTasks = tasks.filter(t => t.subject === subject.name)
                const completedTasks = subjectTasks.filter(t => t.completed).length
                
                const taskProgress = subjectTasks.length > 0 ? (completedTasks / subjectTasks.length) * 100 : 0
                const hoursProgress = Math.min(100, ((subject.hoursStudied || 0) / totalHoursNeeded) * 100)
                
                const progress = Math.min(100, Math.round(taskProgress * 0.6 + hoursProgress * 0.4))

                return (
                  <div
                    key={subject.id}
                    className="group p-6 rounded-3xl bg-card border border-border hover:border-primary/40 hover:shadow-premium transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-black text-foreground tracking-tight">{subject.name}</span>
                      <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: subject.color }} />
                    </div>
                    <div className="w-full bg-secondary rounded-full h-3 mb-3 overflow-hidden shadow-inner">
                      <div
                        className="h-full gradient-primary rounded-full transition-all duration-1000 shadow-glow"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                      <span>Progress</span>
                      <span className="text-primary">{progress}%</span>
                    </div>
                  </div>
                )
              })}
              <Button 
                variant="outline" 
                onClick={() => navigate('planner')}
                className="w-full h-16 rounded-3xl border-dashed border-2 font-black text-muted-foreground hover:text-primary hover:border-primary/50 transition-all text-sm uppercase tracking-widest"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add New Subject
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stress Modal */}
      {showStressModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-xl flex items-center justify-center p-6 z-[100] animate-fadeIn">
          <div className="bg-card border-2 border-border rounded-[3rem] p-10 max-w-md w-full shadow-premium relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 gradient-primary" />
            
            {stressRelieved ? (
              <div className="text-center space-y-6">
                <div className="w-24 h-24 gradient-primary rounded-[2rem] flex items-center justify-center mx-auto shadow-glow animate-float">
                  <Heart className="w-12 h-12 text-white fill-current" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-foreground tracking-tight">You're Doing Great! 💪</h2>
                  <p className="text-muted-foreground font-medium leading-relaxed">
                    We've optimized your schedule to help you breathe. Focus on these small steps first.
                  </p>
                </div>

                <div className="bg-secondary/50 rounded-3xl p-6 border border-border text-left space-y-4">
                  <p className="text-sm font-black text-foreground uppercase tracking-widest flex items-center gap-2">
                    <Zap className="w-4 h-4 text-primary" />
                    Recovery Plan
                  </p>
                  <ul className="space-y-3 text-sm font-bold text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-primary" />
                      </div>
                      Take a 10-minute walk outside
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-primary" />
                      </div>
                      Drink a glass of water
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-primary" />
                      </div>
                      Focus on just ONE priority task
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={() => setShowStressModal(false)}
                  className="w-full h-14 rounded-2xl font-black text-lg shadow-glow"
                >
                  I'm Ready Now
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
                  <AlertCircle className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-foreground tracking-tight">Take a Breath 💙</h2>
                  <p className="text-muted-foreground font-medium leading-relaxed">
                    Feeling overwhelmed? Let's reduce your workload for today and create a manageable recovery plan.
                  </p>
                </div>
                
                <div className="bg-secondary p-5 rounded-2xl border border-border">
                  <p className="text-sm font-bold text-muted-foreground">
                    "Progress over perfection. You've come this far—let's take it one step at a time together."
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    onClick={() => {
                      reduceToday()
                      setStressRelieved(true)
                    }}
                    className="w-full h-14 rounded-2xl font-black text-lg shadow-glow"
                  >
                    Help Me Simplify Today
                  </Button>
                  <Button
                    onClick={() => setShowStressModal(false)}
                    variant="ghost"
                    className="w-full h-12 rounded-2xl font-bold text-muted-foreground"
                  >
                    I'll be okay, thanks
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
