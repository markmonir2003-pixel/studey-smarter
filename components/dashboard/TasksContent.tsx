'use client'

import { useState } from 'react'
import { useStudy } from '@/context/StudyContext'
import { Button } from '@/components/ui/button'
import { Plus, Trash2, GripVertical, CheckCircle2, Circle, Star, Calendar as CalendarIcon, Tag, X, ListTodo, Sparkles } from 'lucide-react'

export default function TasksContent() {
  const { tasks, addTask, deleteTask, toggleTask, recordActivity } = useStudy()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    priority: 'medium' as 'high' | 'medium' | 'low',
    dueDate: new Date().toISOString().split('T')[0],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.title && formData.subject) {
      addTask({
        title: formData.title,
        subject: formData.subject,
        priority: formData.priority,
        completed: false,
        dueDate: formData.dueDate,
      })
      setFormData({
        title: '',
        subject: '',
        priority: 'medium',
        dueDate: new Date().toISOString().split('T')[0],
      })
      setShowForm(false)
    }
  }

  const sortedTasks = [...tasks].sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 }
    if (a.completed === b.completed) {
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    }
    return a.completed ? 1 : -1
  })

  const activeTasks = sortedTasks.filter((t) => !t.completed)
  const completedTasks = sortedTasks.filter((t) => t.completed)

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground">
            Task <span className="text-gradient">Manager</span>
          </h1>
          <p className="text-muted-foreground font-medium">Keep your focus sharp and your goals in sight.</p>
        </div>
        <Button
          onClick={() => setShowForm(true)}
          className="h-14 px-8 rounded-2xl font-bold shadow-glow text-lg group"
        >
          <Plus className="w-6 h-6 mr-2 group-hover:rotate-90 transition-transform" />
          Create Task
        </Button>
      </div>

      {/* Add Task Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-xl z-[60] flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-card border-2 border-border rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 max-w-xl w-full shadow-premium relative">
            <button 
              onClick={() => setShowForm(false)}
              className="absolute top-6 right-6 p-2 hover:bg-secondary rounded-xl transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-foreground tracking-tight">New Task</h2>
                <p className="text-muted-foreground font-medium">What needs to be done today?</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-widest text-muted-foreground ml-1">Task Title</label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g., Solve Advanced Calculus Problems"
                      className="w-full px-6 h-14 rounded-2xl border-2 border-border bg-secondary/50 text-foreground focus:border-primary focus:outline-none transition-all font-bold"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-widest text-muted-foreground ml-1">Subject</label>
                    <div className="relative">
                      <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g., Mathematics"
                        className="w-full pl-12 pr-4 h-14 rounded-2xl border-2 border-border bg-secondary/50 text-foreground focus:border-primary focus:outline-none transition-all font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-muted-foreground ml-1">Priority</label>
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                        className="w-full px-4 h-14 rounded-2xl border-2 border-border bg-secondary/50 text-foreground focus:border-primary focus:outline-none transition-all font-bold appearance-none"
                      >
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black uppercase tracking-widest text-muted-foreground ml-1">Due Date</label>
                      <input
                        type="date"
                        required
                        value={formData.dueDate}
                        onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                        className="w-full px-4 h-14 rounded-2xl border-2 border-border bg-secondary/50 text-foreground focus:border-primary focus:outline-none transition-all font-bold"
                      />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full h-14 rounded-2xl font-black text-lg shadow-glow">
                  Add to List
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Active Tasks */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            Active Tasks
            <span className="ml-2 px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">{activeTasks.length}</span>
          </h2>
        </div>

        {activeTasks.length === 0 ? (
          <div className="p-20 text-center glass-morphism rounded-[3rem] border-dashed border-2 border-border group">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <ListTodo className="w-10 h-10 text-muted-foreground/30" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">No active tasks</h3>
            <p className="text-muted-foreground font-medium">Enjoy your peace of mind or start something new!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {activeTasks.map((task) => (
              <div
                key={task.id}
                className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] bg-card border border-border hover:border-primary/40 hover:shadow-premium transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-2 h-full transition-all group-hover:w-3" style={{ backgroundColor: task.priority === 'high' ? 'var(--color-destructive)' : task.priority === 'medium' ? 'var(--color-primary)' : 'var(--color-muted-foreground)' }} />
                
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => {
                        toggleTask(task.id)
                        recordActivity()
                      }}
                      className="flex-shrink-0 w-8 h-8 rounded-xl border-2 border-border flex items-center justify-center transition-all hover:border-primary hover:bg-primary/5 group/check"
                    >
                      <div className="w-4 h-4 rounded-md bg-primary scale-0 group-hover/check:scale-50 transition-transform" />
                    </button>
                    <h4 className="text-lg sm:text-xl font-black text-foreground tracking-tight group-hover:text-primary transition-colors flex-1">{task.title}</h4>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest pl-12">
                    <span className="flex items-center gap-1.5 bg-secondary px-2.5 py-1 rounded-lg border border-border">
                      <Tag className="w-3.5 h-3.5" />
                      {task.subject}
                    </span>
                    <span className="flex items-center gap-1.5 bg-secondary px-2.5 py-1 rounded-lg border border-border">
                      <CalendarIcon className="w-3.5 h-3.5" />
                      {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto mt-2 sm:mt-0">
                  <div className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                    task.priority === 'high' ? 'bg-destructive/10 text-destructive border-destructive/20' : 'bg-secondary text-muted-foreground border-border'
                  }`}>
                    <Star className={`w-3.5 h-3.5 ${task.priority === 'high' ? 'fill-current' : ''}`} />
                    {task.priority}
                  </div>
                  <Button
                    onClick={() => deleteTask(task.id)}
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:bg-destructive/10 rounded-2xl h-12 w-12 sm:opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-6 pt-10">
          <h2 className="text-xl font-black text-muted-foreground tracking-tight flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6" />
            Completed
            <span className="ml-2 px-3 py-1 bg-secondary text-muted-foreground text-xs rounded-full">{completedTasks.length}</span>
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {completedTasks.map((task) => (
              <div
                key={task.id}
                className="group flex items-center gap-6 p-5 rounded-3xl bg-secondary/30 border border-border/50 opacity-60 hover:opacity-100 transition-all"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="flex-shrink-0 w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white shadow-glow"
                >
                  <CheckCircle2 className="w-5 h-5" />
                </button>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-muted-foreground tracking-tight line-through decoration-primary/50">{task.title}</h4>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{task.subject}</p>
                </div>
                <Button
                  onClick={() => deleteTask(task.id)}
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:bg-destructive/10 rounded-2xl h-10 w-10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
