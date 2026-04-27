'use client'

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export interface Task {
  id: string
  title: string
  subject: string
  priority: 'high' | 'medium' | 'low'
  completed: boolean
  dueDate: string
}

export interface Note {
  id: string
  title: string
  content: string
  subject: string
  createdAt: string
  updatedAt: string
}

export interface Subject {
  id: string
  name: string
  examDate: string
  dailyHours: number
  hoursStudied: number
}

interface StudyContextType {
  tasks: Task[]
  notes: Note[]
  subjects: Subject[]
  timerMinutes: number
  timerSeconds: number
  isTimerRunning: boolean
  motivationalQuotes: string[]
  studyStreak: number
  totalStudyHours: number
  dailyActivity: Record<string, number>
  
  // Task actions
  addTask: (task: Omit<Task, 'id'>) => void
  deleteTask: (id: string) => void
  updateTask: (id: string, task: Partial<Task>) => void
  toggleTask: (id: string) => void
  
  // Note actions
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void
  deleteNote: (id: string) => void
  updateNote: (id: string, note: Partial<Note>) => void
  
  // Subject actions
  addSubject: (subject: Omit<Subject, 'id'>) => void
  deleteSubject: (id: string) => void
  updateSubject: (id: string, subject: Partial<Subject>) => void
  
  // Timer actions
  setTimerMinutes: (minutes: number) => void
  startTimer: () => void
  pauseTimer: () => void
  resetTimer: () => void
  
  // Stress relief
  reduceToday: () => void

  // Session actions
  completeStudySession: (hours: number, subjectId?: string) => void
  recordActivity: () => void
}

const StudyContext = createContext<StudyContextType | undefined>(undefined)

export function StudyProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [timerMinutes, setTimerMinutes] = useState(25)
  const [timerSeconds, setTimerSeconds] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [studyStreak, setStudyStreak] = useState(0)
  const [totalStudyHours, setTotalStudyHours] = useState(0)
  const [dailyActivity, setDailyActivity] = useState<Record<string, number>>({})

  const motivationalQuotes = [
    "You got this! Every page you read gets you closer to success.",
    "Focus on progress, not perfection.",
    "Your future self will thank you for studying today.",
    "Break it down, tackle it step by step.",
    "Consistency is the key to mastery.",
    "You're building your knowledge empire, one lesson at a time.",
    "This is temporary, success is permanent.",
    "Study hard now, celebrate later!",
  ]

  // Load data from localStorage
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem('studyflow_tasks')
      const savedNotes = localStorage.getItem('studyflow_notes')
      const savedSubjects = localStorage.getItem('studyflow_subjects')
      const savedStreak = localStorage.getItem('studyflow_streak')
      const savedHours = localStorage.getItem('studyflow_hours')
      const savedDaily = localStorage.getItem('studyflow_daily_activity')

      if (savedTasks) setTasks(JSON.parse(savedTasks))
      if (savedNotes) setNotes(JSON.parse(savedNotes))
      if (savedSubjects) setSubjects(JSON.parse(savedSubjects))
      if (savedStreak) setStudyStreak(parseInt(savedStreak))
      if (savedHours) setTotalStudyHours(parseFloat(savedHours))
      if (savedDaily) setDailyActivity(JSON.parse(savedDaily))
    } catch (error) {
      console.error('Error loading data from localStorage:', error)
    }
  }, [])

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('studyflow_tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('studyflow_notes', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem('studyflow_subjects', JSON.stringify(subjects))
  }, [subjects])

  useEffect(() => {
    localStorage.setItem('studyflow_streak', studyStreak.toString())
  }, [studyStreak])

  useEffect(() => {
    localStorage.setItem('studyflow_hours', totalStudyHours.toString())
  }, [totalStudyHours])

  useEffect(() => {
    localStorage.setItem('studyflow_daily_activity', JSON.stringify(dailyActivity))
  }, [dailyActivity])

  // Timer logic
  useEffect(() => {
    if (!isTimerRunning) return

    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev === 0) {
          if (timerMinutes === 0) {
            setIsTimerRunning(false)
            setTotalStudyHours((h) => h + 0.416667) // Add 25 minutes as hours
            return 0
          }
          setTimerMinutes((m) => m - 1)
          return 59
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isTimerRunning, timerMinutes])

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask = { ...task, id: Date.now().toString() }
    setTasks((prev) => [newTask, ...prev])
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    )
  }

  const toggleTask = (id: string) => {
    updateTask(id, { completed: !tasks.find((t) => t.id === id)?.completed })
  }

  const addNote = (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newNote = {
      ...note,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setNotes((prev) => [newNote, ...prev])
  }

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, ...updates, updatedAt: new Date().toISOString() }
          : n
      )
    )
  }

  const addSubject = (subject: Omit<Subject, 'id' | 'hoursStudied'>) => {
    const newSubject = { ...subject, id: Date.now().toString(), hoursStudied: 0 }
    setSubjects((prev) => [newSubject, ...prev])
  }

  const deleteSubject = (id: string) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id))
  }

  const updateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    )
  }

  const startTimer = () => {
    setIsTimerRunning(true)
  }

  const pauseTimer = () => {
    setIsTimerRunning(false)
  }

  const resetTimer = () => {
    setIsTimerRunning(false)
    setTimerMinutes(25)
    setTimerSeconds(0)
  }

  const reduceToday = () => {
    setTasks((prev) =>
      prev.filter(
        (t) =>
          t.dueDate !== new Date().toISOString().split('T')[0] || t.completed
      )
    )
    setStudyStreak((prev) => Math.max(0, prev - 1))
  }

  return (
    <StudyContext.Provider
      value={{
        tasks,
        notes,
        subjects,
        timerMinutes,
        timerSeconds,
        isTimerRunning,
        motivationalQuotes,
        studyStreak,
        totalStudyHours,
        dailyActivity,
        addTask,
        deleteTask,
        updateTask,
        toggleTask,
        addNote,
        deleteNote,
        updateNote,
        addSubject,
        deleteSubject,
        updateSubject,
        setTimerMinutes,
        startTimer,
        pauseTimer,
        resetTimer,
        reduceToday,
        completeStudySession: (hours: number, subjectId?: string) => {
          setTotalStudyHours((prev) => prev + hours)
          const today = new Date().toISOString().split('T')[0]
          setDailyActivity((prev) => ({
            ...prev,
            [today]: (prev[today] || 0) + hours
          }))

          if (subjectId) {
            setSubjects((prev) =>
              prev.map((s) =>
                s.id === subjectId ? { ...s, hoursStudied: s.hoursStudied + hours } : s
              )
            )
          }

          setStudyStreak((prev) => {
            const lastActivity = localStorage.getItem('studyflow_last_activity')
            if (lastActivity === today) return prev
            localStorage.setItem('studyflow_last_activity', today)
            return prev + 1
          })
        },
        recordActivity: () => {
          const lastActivity = localStorage.getItem('studyflow_last_activity')
          const today = new Date().toISOString().split('T')[0]
          if (lastActivity !== today) {
            localStorage.setItem('studyflow_last_activity', today)
            setStudyStreak((prev) => prev + 1)
          }
        }
      }}
    >
      {children}
    </StudyContext.Provider>
  )
}

export function useStudy() {
  const context = useContext(StudyContext)
  if (context === undefined) {
    throw new Error('useStudy must be used within a StudyProvider')
  }
  return context
}
