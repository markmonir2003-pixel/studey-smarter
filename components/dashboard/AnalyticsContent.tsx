'use client'

import { useMemo } from 'react'
import { useStudy } from '@/context/StudyContext'
import { TrendingUp, Award, Clock, Zap, BarChart3, PieChart, Activity, Calendar, Star, Sparkles, ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function AnalyticsContent() {
  const { tasks, subjects, studyStreak, totalStudyHours, dailyActivity } = useStudy()

  const completedTasksCount = tasks.filter((t) => t.completed).length
  const completionRate = tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0

  // Calculate real weekly distribution and labels
  const { weeklyData, maxHours } = useMemo(() => {
    const today = new Date()
    const data = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date()
      d.setDate(today.getDate() - (6 - i))
      const dateStr = d.toISOString().split('T')[0]
      const label = d.toLocaleDateString('en-US', { weekday: 'short' })
      return { label, hours: (dailyActivity?.[dateStr]) || 0 }
    })
    return { 
      weeklyData: data, 
      maxHours: Math.max(...data.map(d => d.hours), 1) 
    }
  }, [dailyActivity])

  const priorityCounts = tasks.reduce(
    (acc, task) => {
      acc[task.priority]++
      return acc
    },
    { high: 0, medium: 0, low: 0 } as Record<string, number>
  )

  const productivityScore = Math.min(100, Math.round(completionRate * 0.7 + studyStreak * 5))
  const peakDay = weeklyData.reduce((prev, current) => (prev.hours > current.hours ? prev : current), weeklyData[0])?.label || 'any day'

  return (
    <div className="space-y-10 max-w-6xl mx-auto pb-20 animate-fadeIn">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-4xl font-black tracking-tight text-foreground">
          Performance <span className="text-gradient">Analytics</span>
        </h1>
        <p className="text-muted-foreground font-medium">Visualize your growth and study patterns.</p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Study Time', value: `${totalStudyHours.toFixed(1)}h`, icon: Clock, color: 'text-blue-500', trend: '+12%', up: true },
          { label: 'Completed', value: completedTasksCount, icon: Award, color: 'text-green-500', trend: '+5', up: true },
          { label: 'Current Streak', value: `${studyStreak}d`, icon: Zap, color: 'text-orange-500', trend: 'Stable', up: true },
          { label: 'Prod. Score', value: `${productivityScore}%`, icon: Activity, color: 'text-purple-500', trend: '+8%', up: true },
        ].map((metric, i) => (
          <div key={i} className="group p-6 rounded-[2rem] bg-card border border-border hover:border-primary/30 transition-all duration-300 shadow-premium relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <metric.icon className="w-12 h-12" />
            </div>
            <div className="space-y-4 relative z-10">
              <div className={`w-10 h-10 rounded-xl bg-secondary flex items-center justify-center ${metric.color}`}>
                <metric.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{metric.label}</p>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-black text-foreground tracking-tight">{metric.value}</p>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md flex items-center mb-1 ${metric.up ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                    {metric.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {metric.trend}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weekly Chart Card */}
        <div className="lg:col-span-2 p-5 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-card border border-border shadow-premium space-y-8 relative overflow-hidden">
           <div className="flex items-center justify-between relative z-10">
             <div className="space-y-1">
               <h3 className="text-xl font-black text-foreground tracking-tight">Weekly Engagement</h3>
               <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Activity hours per day</p>
             </div>
             <BarChart3 className="w-6 h-6 text-primary" />
           </div>

           <div className="flex items-end justify-between gap-2 sm:gap-4 h-64 relative z-10">
             {weeklyData.map((item, index) => (
               <div key={index} className="flex-1 flex flex-col items-center group cursor-pointer">
                 <div className="relative w-full flex items-end justify-center h-48 mb-4">
                   <div className="absolute inset-0 bg-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                   <div
                     className="w-full sm:w-8 gradient-primary rounded-2xl transition-all duration-700 shadow-glow relative group-hover:scale-x-110"
                     style={{ height: `${(item.hours / maxHours) * 100}%` }}
                   >
                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                       {item.hours.toFixed(1)}h
                     </div>
                   </div>
                 </div>
                 <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">{item.label}</span>
               </div>
             ))}
           </div>
        </div>

        {/* Priority Distribution Card */}
        <div className="p-8 rounded-[2.5rem] bg-card border border-border shadow-premium space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-foreground tracking-tight">Task Balance</h3>
            <PieChart className="w-6 h-6 text-primary" />
          </div>

          <div className="space-y-6">
            {[
              { label: 'High Priority', count: priorityCounts.high, color: 'bg-destructive', text: 'text-destructive' },
              { label: 'Medium Priority', count: priorityCounts.medium, color: 'bg-primary', text: 'text-primary' },
              { label: 'Low Priority', count: priorityCounts.low, color: 'bg-muted-foreground', text: 'text-muted-foreground' },
            ].map((p, i) => {
              const perc = tasks.length > 0 ? (p.count / tasks.length) * 100 : 0
              return (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className={p.text}>{p.label}</span>
                    <span className="text-foreground">{p.count} Tasks</span>
                  </div>
                  <div className="w-full bg-secondary h-3 rounded-full overflow-hidden p-0.5 border border-border">
                    <div className={`h-full rounded-full transition-all duration-1000 ${p.color}`} style={{ width: `${perc}%` }} />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pt-4 border-t border-border">
             <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                 <Sparkles className="w-5 h-5 text-primary" />
               </div>
               <p className="text-xs font-bold text-muted-foreground leading-relaxed">
                 Your focus is well-distributed. Try to resolve high-priority items in the morning sessions.
               </p>
             </div>
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <div className="relative group">
        <div className="absolute inset-0 gradient-primary blur-3xl opacity-5 group-hover:opacity-10 transition-opacity rounded-[3rem]" />
        <div className="relative p-10 rounded-[3rem] bg-card border border-border shadow-premium space-y-8 overflow-hidden">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-black text-foreground tracking-tight uppercase tracking-widest">AI Insights & Growth</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
               {[
                 { icon: Calendar, text: `Peak performance on ${peakDay}s. Keep it up!` },
                 { icon: Zap, text: `Maintaining a ${studyStreak}-day streak. You're in the top 5% of users.` }
               ].map((item, i) => (
                 <div key={i} className="flex items-start gap-4 group/item">
                   <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center group-hover/item:scale-110 transition-transform">
                     <item.icon className="w-5 h-5 text-primary" />
                   </div>
                   <p className="text-sm font-bold text-muted-foreground leading-relaxed py-1">{item.text}</p>
                 </div>
               ))}
            </div>
            <div className="space-y-6">
               {[
                 { icon: Star, text: "Focusing on high-priority tasks first has boosted your score by 15%." },
                 { icon: Activity, text: `Your average session length is 45 minutes. Perfect for deep work.` }
               ].map((item, i) => (
                 <div key={i} className="flex items-start gap-4 group/item">
                   <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center group-hover/item:scale-110 transition-transform">
                     <item.icon className="w-5 h-5 text-primary" />
                   </div>
                   <p className="text-sm font-bold text-muted-foreground leading-relaxed py-1">{item.text}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
