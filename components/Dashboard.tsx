'use client'

import { useState, useMemo, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { useStudy } from '@/context/StudyContext'
import { Button } from '@/components/ui/button'
import { LogOut, Menu, X, Moon, Sun, Zap, Home, Calendar, CheckCircle, Clock, FileText, BarChart3, Settings, ChevronLeft, ChevronRight, Bell, Search } from 'lucide-react'
import { toast } from 'sonner'
import { useUser, useClerk } from '@clerk/nextjs'
import HomeContent from '@/components/dashboard/HomeContent'
import PlannerContent from '@/components/dashboard/PlannerContent'
import TasksContent from '@/components/dashboard/TasksContent'
import TimerContent from '@/components/dashboard/TimerContent'
import NotesContent from '@/components/dashboard/NotesContent'
import AnalyticsContent from '@/components/dashboard/AnalyticsContent'

interface DashboardProps {
  setIsLoggedIn: (value: boolean) => void
}

export default function Dashboard({ setIsLoggedIn }: DashboardProps) {
  const { theme, setTheme } = useTheme()
  const { tasks, notes, subjects } = useStudy()
  const { user } = useUser()
  const { signOut } = useClerk()
  const [activePage, setActivePage] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'planner', label: 'Planner', icon: Calendar },
    { id: 'tasks', label: 'Tasks', icon: CheckCircle },
    { id: 'timer', label: 'Timer', icon: Clock },
    { id: 'notes', label: 'Notes', icon: FileText },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ]

  const getPageContent = () => {
    switch (activePage) {
      case 'home':
        return <HomeContent navigate={setActivePage} />
      case 'planner':
        return <PlannerContent navigate={setActivePage} />
      case 'tasks':
        return <TasksContent />
      case 'timer':
        return <TimerContent />
      case 'notes':
        return <NotesContent />
      case 'analytics':
        return <AnalyticsContent />
      default:
        return <HomeContent navigate={setActivePage} />
    }
  }

  if (!mounted) return null

  return (
    <div className="h-screen bg-background flex overflow-hidden selection:bg-primary/20">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'translate-x-0 w-72' : '-translate-x-full md:translate-x-0 md:w-24'
        } glass border-r border-border transition-all duration-500 ease-in-out flex flex-col fixed h-screen z-50 md:relative group shadow-premium`}
      >
        {/* Toggle Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center shadow-glow opacity-0 group-hover:opacity-100 transition-opacity z-50 md:flex hidden"
        >
          {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>

        {/* Logo */}
        <div className="p-6 flex items-center gap-4">
          <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glow rotate-3 group-hover:rotate-0 transition-transform duration-300">
            <Zap className="w-7 h-7 text-white" />
          </div>
          {sidebarOpen && (
            <span className="text-2xl font-black tracking-tight text-foreground animate-fadeIn">
              Study<span className="text-primary">Flow</span>
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id)
                  if (window.innerWidth < 768) setSidebarOpen(false)
                }}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group/item relative ${
                  isActive
                    ? 'gradient-primary text-white shadow-glow'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                <Icon className={`w-6 h-6 flex-shrink-0 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover/item:scale-110'}`} />
                {sidebarOpen && (
                  <span className="text-base font-bold tracking-tight animate-fadeIn">{item.label}</span>
                )}
                {!sidebarOpen && isActive && (
                  <div className="absolute left-0 w-1 h-8 bg-white rounded-r-full" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-border space-y-2 bg-secondary/20">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-all duration-300"
          >
            <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-600" />
              )}
            </div>
            {sidebarOpen && <span className="text-base font-bold animate-fadeIn">Theme</span>}
          </button>
          <button
            onClick={() => signOut()}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-destructive hover:bg-destructive/10 transition-all duration-300"
          >
            <LogOut className="w-6 h-6 flex-shrink-0" />
            {sidebarOpen && <span className="text-base font-bold animate-fadeIn">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Bar */}
        <header className="glass border-b border-border h-20 flex items-center justify-between px-8 z-40">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2.5 hover:bg-secondary rounded-xl transition-all md:hidden"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="hidden sm:flex items-center bg-secondary/50 border border-border px-4 py-2 rounded-2xl w-80 group focus-within:ring-2 ring-primary/20 transition-all">
              <Search className="w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search anything..."
                className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full"
                onKeyDown={(e) => e.key === 'Enter' && toast.info('Search is coming soon!')}
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => {
                const today = new Date().toISOString().split('T')[0]
                const dueToday = tasks.filter(t => t.dueDate === today && !t.completed).length
                if (dueToday > 0) {
                  toast.success(`You have ${dueToday} tasks to complete today!`)
                } else {
                  toast.info('All caught up! No tasks due for today.')
                }
              }}
              className="relative p-2.5 hover:bg-secondary rounded-xl transition-all group"
            >
              <Bell className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              {tasks.filter(t => t.dueDate === new Date().toISOString().split('T')[0] && !t.completed).length > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-destructive rounded-full border-2 border-background" />
              )}
            </button>
            <div className="h-10 w-[1px] bg-border mx-2 hidden sm:block" />
            <div 
              onClick={() => toast.success('Profile Active')}
              className="flex items-center gap-4 cursor-pointer group"
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-foreground">{user?.fullName || user?.username || 'Scholar'}</p>
                <p className="text-xs text-muted-foreground">Pro Student</p>
              </div>
              {user?.imageUrl ? (
                <img src={user.imageUrl} className="w-12 h-12 rounded-2xl border-2 border-background shadow-premium group-hover:scale-105 transition-transform" />
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 border-2 border-background shadow-premium group-hover:scale-105 transition-transform" />
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-background/50 relative">
          <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 animate-fadeIn">
            {getPageContent()}
          </div>
        </div>
      </main>
    </div>
  )
}
