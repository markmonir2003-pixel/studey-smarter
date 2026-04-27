'use client'

import { useState } from 'react'
import { useStudy } from '@/context/StudyContext'
import { Button } from '@/components/ui/button'
import { Plus, Trash2, Calendar as CalendarIcon, Clock, TrendingUp, Sparkles, X, Layout, BookOpen, Brain } from 'lucide-react'

interface PlannerContentProps {
  navigate: (page: string) => void
}

export default function PlannerContent({ navigate }: PlannerContentProps) {
  const { subjects, tasks, addSubject, deleteSubject, recordActivity } = useStudy()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    examDate: '',
    dailyHours: 2,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.examDate) {
      addSubject({
        name: formData.name,
        examDate: formData.examDate,
        dailyHours: formData.dailyHours,
      })
      recordActivity()
      setFormData({ name: '', examDate: '', dailyHours: 2 })
      setShowForm(false)
    }
  }

  const daysUntilExam = (examDate: string) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const exam = new Date(examDate)
    exam.setHours(0, 0, 0, 0)
    const diff = exam.getTime() - today.getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }

  const generateWeeklyPlan = (subject: any) => {
    const days = daysUntilExam(subject.examDate)
    const totalHours = Math.max(0, days * subject.dailyHours)
    const weeksLeft = Math.ceil(days / 7)

    return {
      totalDays: days,
      weeksLeft,
      hoursPerWeek: subject.dailyHours * 7,
      totalHours,
    }
  }

  const sortedSubjects = subjects.sort(
    (a, b) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime()
  )

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground">
            Smart <span className="text-gradient">Study Planner</span>
          </h1>
          <p className="text-muted-foreground font-medium">Design your path to academic excellence.</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="h-14 px-8 rounded-2xl font-bold shadow-glow text-lg group"
        >
          <Plus className="w-6 h-6 mr-2 group-hover:rotate-90 transition-transform" />
          Add Subject
        </Button>
      </div>

      {/* Add Subject Form Modal-like */}
      {showForm && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-xl z-[60] flex items-center justify-center p-6 animate-fadeIn">
          <div className="bg-card border-2 border-border rounded-[2.5rem] p-10 max-w-xl w-full shadow-premium relative">
            <button 
              onClick={() => setShowForm(false)}
              className="absolute top-6 right-6 p-2 hover:bg-secondary rounded-xl transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-foreground tracking-tight">New Study Goal</h2>
                <p className="text-muted-foreground font-medium">Define your subject and set your target date.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-widest text-muted-foreground ml-1">Subject Name</label>
                    <div className="relative">
                      <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Quantum Physics"
                        className="w-full pl-12 pr-4 h-14 rounded-2xl border-2 border-border bg-secondary/50 text-foreground focus:border-primary focus:outline-none transition-all font-bold"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-muted-foreground ml-1">Exam Date</label>
                      <div className="relative">
                        <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="date"
                          required
                          value={formData.examDate}
                          onChange={(e) => setFormData({ ...formData, examDate: e.target.value })}
                          className="w-full pl-12 pr-4 h-14 rounded-2xl border-2 border-border bg-secondary/50 text-foreground focus:border-primary focus:outline-none transition-all font-bold"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-muted-foreground ml-1">Daily Hours</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="number"
                          min="0.5"
                          step="0.5"
                          max="24"
                          value={formData.dailyHours}
                          onChange={(e) => setFormData({ ...formData, dailyHours: parseFloat(e.target.value) })}
                          className="w-full pl-12 pr-4 h-14 rounded-2xl border-2 border-border bg-secondary/50 text-foreground focus:border-primary focus:outline-none transition-all font-bold"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button type="submit" className="flex-1 h-14 rounded-2xl font-black text-lg shadow-glow">
                    Generate Plan
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Subjects List */}
      {sortedSubjects.length === 0 ? (
        <div className="p-20 text-center glass-morphism rounded-[3rem] border-dashed border-2 border-border group hover:border-primary/30 transition-all">
          <div className="w-24 h-24 bg-secondary rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:rotate-12 transition-transform">
            <Layout className="w-12 h-12 text-muted-foreground/30" />
          </div>
          <h2 className="text-3xl font-black text-foreground mb-3">No study plans yet</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-sm mx-auto font-medium leading-relaxed">
            Organize your curriculum and let AI help you schedule your success.
          </p>
          <Button
            onClick={() => setShowForm(true)}
            size="lg"
            className="h-14 px-10 rounded-2xl font-bold shadow-premium"
          >
            Create Your First Plan
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {sortedSubjects.map((subject) => {
            const plan = generateWeeklyPlan(subject)
            const daysLeft = daysUntilExam(subject.examDate)
            
            // Calculate progress based on tasks and study hours
            const subjectTasks = tasks.filter(t => t.subject === subject.name)
            const completedTasksCount = subjectTasks.filter(t => t.completed).length
            
            const taskProgress = subjectTasks.length > 0 ? (completedTasksCount / subjectTasks.length) * 100 : 0
            const hoursProgress = plan.totalHours > 0 ? ((subject.hoursStudied || 0) / plan.totalHours) * 100 : 0
            
            // Weighted progress: 60% tasks, 40% hours studied
            const progress = Math.min(100, Math.round(taskProgress * 0.6 + hoursProgress * 0.4))

            return (
              <div
                key={subject.id}
                className="group p-8 rounded-[2.5rem] bg-card border border-border hover:border-primary/40 hover:shadow-premium transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full -mr-32 -mt-32" />
                
                <div className="relative z-10 flex flex-col lg:flex-row gap-8 justify-between items-start lg:items-center">
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center justify-between lg:justify-start gap-4">
                      <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                        <BookOpen className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-black text-foreground tracking-tight group-hover:text-primary transition-colors">
                          {subject.name}
                        </h3>
                        <p className="text-muted-foreground font-bold flex items-center gap-2">
                          <CalendarIcon className="w-4 h-4" />
                          Exam in {daysLeft} days • {new Date(subject.examDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Button
                        onClick={() => deleteSubject(subject.id)}
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:bg-destructive/10 rounded-xl lg:hidden"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm font-black uppercase tracking-widest text-muted-foreground">
                        <span>Preparation Progress</span>
                        <span className="text-primary">{Math.round(progress)}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-4 overflow-hidden p-1 shadow-inner border border-border">
                        <div
                          className="h-full gradient-primary rounded-full transition-all duration-1000 shadow-glow"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4 w-full lg:w-auto">
                    {[
                      { label: 'Daily', value: `${subject.dailyHours}h`, icon: Clock },
                      { label: 'Weekly', value: `${plan.hoursPerWeek}h`, icon: TrendingUp },
                      { label: 'Studied', value: `${(subject.hoursStudied || 0).toFixed(1)}h`, icon: Sparkles },
                      { label: 'Status', value: daysLeft > 0 ? 'Active' : (daysLeft === 0 ? 'Today!' : 'Passed'), icon: Brain },
                    ].map((stat, i) => (
                      <div key={i} className="bg-secondary/50 rounded-2xl p-4 border border-border hover:bg-secondary transition-colors">
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</p>
                        <p className="text-lg font-black text-foreground flex items-center gap-2">
                          <stat.icon className="w-4 h-4 text-primary" />
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 min-w-[140px]">
                    <Button
                      onClick={() => navigate('timer')}
                      className="h-12 rounded-2xl font-bold shadow-glow text-sm"
                    >
                      Study Now
                    </Button>
                    <Button
                      onClick={() => deleteSubject(subject.id)}
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:bg-destructive/10 rounded-2xl h-12 w-full flex items-center justify-center gap-2 text-xs font-bold"
                    >
                      <Trash2 className="w-5 h-5" />
                      Remove
                    </Button>
                  </div>
                </div>

                {/* AI Advice */}
                <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/20 flex items-start gap-4 group/advice">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover/advice:scale-110 transition-transform">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-black text-primary uppercase tracking-widest">Plan Insights</p>
                    <p className="text-muted-foreground font-medium text-sm leading-relaxed">
                      To increase your progress: <span className="text-foreground font-bold">Complete tasks</span> for this subject and <span className="text-foreground font-bold">record study sessions</span> with the timer. 
                      You need {Math.max(0, Math.round(plan.totalHours - (subject.hoursStudied || 0)))} more hours to reach your goal!
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
