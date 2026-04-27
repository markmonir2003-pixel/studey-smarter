'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Moon, Sun, Zap, BookOpen, Clock, CheckCircle, Brain, TrendingUp, ArrowRight, Sparkles, Star, Shield, Rocket } from 'lucide-react'
import { SignInButton, SignUpButton } from '@clerk/nextjs'

interface LandingPageProps {
  setIsLoggedIn: (value: boolean) => void
}

export default function LandingPage({ setIsLoggedIn }: LandingPageProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const features = [
    {
      icon: BookOpen,
      title: 'Smart Study Planner',
      description: 'AI-powered study plans tailored to your exam dates and free time.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Clock,
      title: 'Pomodoro Focus Timer',
      description: 'Stay focused with the proven 25/5 interval technique.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: CheckCircle,
      title: 'Task Manager',
      description: 'Organize tasks by priority and track your progress seamlessly.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Brain,
      title: 'Smart Notes',
      description: 'Keep all your study notes organized by subject with ease.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: TrendingUp,
      title: 'Analytics & Progress',
      description: 'Track your study hours and consistency streaks in real-time.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Zap,
      title: 'Stress Relief',
      description: 'Get AI-driven support when you need to recharge and refocus.',
      color: 'from-yellow-500 to-orange-500',
    },
  ]

  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px] dark:bg-indigo-600/5 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[120px] dark:bg-purple-600/5 animate-pulse" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-glow group-hover:rotate-12 transition-transform duration-300">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight text-foreground">
              Study<span className="text-primary">Flow</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 rounded-xl bg-secondary hover:bg-accent transition-all duration-300 border border-border"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-600" />
              )}
            </button>
            <SignInButton mode="modal">
              <Button className="rounded-xl px-6 font-semibold shadow-premium">
                Sign In
              </Button>
            </SignInButton>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left space-y-8 animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Next-Gen Study Platform</span>
            </div>

            <h1 className="text-6xl sm:text-7xl font-black text-foreground leading-[1.1] tracking-tight">
              Master Your Time,
              <br />
              <span className="text-gradient">Ace Your Exams.</span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Elevate your learning experience with AI-powered schedules, deep-focus timers, and beautiful organization tools.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <SignUpButton mode="modal">
                <Button
                  size="lg"
                  className="h-14 px-8 rounded-2xl text-lg font-bold shadow-glow hover:scale-105 transition-all duration-300"
                >
                  Start Studying Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </SignUpButton>
              <SignInButton mode="modal">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 rounded-2xl text-lg font-bold border-2 hover:bg-secondary transition-all duration-300"
                >
                  View Demo
                </Button>
              </SignInButton>
            </div>

            <div className="flex items-center gap-6 pt-8 border-t border-border">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-secondary flex items-center justify-center text-[10px] font-bold">
                    User {i}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-muted-foreground font-medium">Trusted by 10k+ students</p>
              </div>
            </div>
          </div>

          <div className="relative animate-float lg:block hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-purple-500/20 blur-3xl rounded-full" />
            <div className="relative glass-morphism rounded-[2.5rem] p-8 aspect-square flex items-center justify-center border-white/20">
              <div className="text-[12rem] filter drop-shadow-2xl">🎓</div>
              <div className="absolute top-10 right-10 p-4 glass rounded-2xl shadow-premium animate-bounce">
                <Rocket className="w-8 h-8 text-primary" />
              </div>
              <div className="absolute bottom-10 left-10 p-4 glass rounded-2xl shadow-premium animate-pulse">
                <Shield className="w-8 h-8 text-indigo-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight">
              Everything You Need to <span className="text-primary">Excel</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Powerful tools designed to simplify your academic life and boost your productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="group p-8 rounded-[2rem] bg-card border border-border hover:border-primary/50 hover:shadow-premium transition-all duration-500 relative overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 blur-[60px] transition-opacity`} />
                  
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {feature.description}
                  </p>
                  
                  <SignInButton mode="modal">
                    <div className="mt-6 pt-6 border-t border-border flex items-center text-primary font-bold group-hover:gap-2 transition-all cursor-pointer">
                      Learn more <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </SignInButton>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto relative group">
          <div className="absolute inset-0 gradient-primary blur-2xl opacity-20 group-hover:opacity-30 transition-opacity rounded-[3rem]" />
          <div className="relative bg-card border-2 border-border p-12 sm:p-20 rounded-[3rem] text-center space-y-8 shadow-premium overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -mr-32 -mt-32" />
            
            <h2 className="text-4xl sm:text-6xl font-black text-foreground leading-tight tracking-tight">
              Join the Future of <br />
              <span className="text-gradient">Smart Learning</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Start your journey today and experience the most advanced study companion ever built.
            </p>
            <div className="flex justify-center">
              <SignUpButton mode="modal">
                <Button
                  size="lg"
                  className="h-16 px-10 rounded-2xl text-xl font-bold shadow-glow hover:scale-105 transition-all duration-300"
                >
                  Get Started for Free
                </Button>
              </SignUpButton>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">StudyFlow</span>
          </div>
          <p className="text-muted-foreground font-medium">
            &copy; 2026 StudyFlow. Empowering students worldwide.
          </p>
          <div className="flex gap-6">
            <button className="text-muted-foreground hover:text-primary transition-colors font-medium">Privacy</button>
            <button className="text-muted-foreground hover:text-primary transition-colors font-medium">Terms</button>
            <button className="text-muted-foreground hover:text-primary transition-colors font-medium">Support</button>
          </div>
        </div>
      </footer>
    </div>
  )
}
