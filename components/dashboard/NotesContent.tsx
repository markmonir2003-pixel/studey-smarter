'use client'

import { useState } from 'react'
import { useStudy } from '@/context/StudyContext'
import { Button } from '@/components/ui/button'
import { Plus, Trash2, ArrowLeft, Save, FileText, Search, Tag, Calendar, Sparkles, X, Edit3, BookOpen } from 'lucide-react'

export default function NotesContent() {
  const { notes, addNote, deleteNote, updateNote, recordActivity } = useStudy()
  const [activeNote, setActiveNote] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    subject: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.title && formData.content) {
      addNote({
        title: formData.title,
        content: formData.content,
        subject: formData.subject,
      })
      recordActivity()
      setFormData({ title: '', content: '', subject: '' })
      setShowForm(false)
    }
  }

  const currentNote = notes.find((n) => n.id === activeNote)

  const groupedNotes = notes.reduce(
    (acc, note) => {
      const subject = note.subject || 'General'
      if (!acc[subject]) acc[subject] = []
      acc[subject].push(note)
      return acc
    },
    {} as Record<string, typeof notes>
  )

  // Note View Mode
  if (activeNote && currentNote) {
    return (
      <div className="space-y-8 max-w-5xl mx-auto pb-20 animate-fadeIn">
        <button
          onClick={() => setActiveNote(null)}
          className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-all font-black uppercase tracking-widest text-xs"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to all notes
        </button>

        <div className="bg-card rounded-[3rem] border-2 border-border shadow-premium overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 gradient-primary" />
          
          <div className="p-10 sm:p-16 space-y-10">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-border pb-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {currentNote.subject}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(currentNote.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight leading-tight">
                    {currentNote.title}
                  </h1>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" className="rounded-2xl h-12 px-6 font-bold border-2">
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    onClick={() => {
                      deleteNote(currentNote.id)
                      setActiveNote(null)
                    }}
                    variant="ghost"
                    className="rounded-2xl h-12 px-6 font-bold text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>

              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-foreground/80 whitespace-pre-wrap leading-loose font-medium text-lg">
                  {currentNote.content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground">
            Study <span className="text-gradient">Notes</span>
          </h1>
          <p className="text-muted-foreground font-medium">Capture knowledge, organize your mind.</p>
        </div>
        <Button
          onClick={() => setShowForm(true)}
          className="h-14 px-8 rounded-2xl font-bold shadow-glow text-lg group"
        >
          <Plus className="w-6 h-6 mr-2 group-hover:rotate-90 transition-transform" />
          Create Note
        </Button>
      </div>

      {/* Search & Filters Placeholder */}
      <div className="relative group max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <input 
          type="text" 
          placeholder="Search your notes..." 
          className="w-full pl-12 pr-4 h-14 rounded-2xl border-2 border-border bg-secondary/30 text-foreground focus:border-primary focus:outline-none transition-all font-bold"
        />
      </div>

      {/* Add Note Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-xl z-[60] flex items-center justify-center p-6 animate-fadeIn">
          <div className="bg-card border-2 border-border rounded-[2.5rem] p-10 max-w-2xl w-full shadow-premium relative">
            <button 
              onClick={() => setShowForm(false)}
              className="absolute top-6 right-6 p-2 hover:bg-secondary rounded-xl transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="space-y-8">
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-foreground tracking-tight">New Note</h2>
                <p className="text-muted-foreground font-medium">Structure your learning material.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Note Title"
                    className="w-full px-6 h-14 rounded-2xl border-2 border-border bg-secondary/50 text-2xl font-black text-foreground focus:border-primary focus:outline-none transition-all"
                  />
                  
                  <div className="relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Subject (e.g., Biology)"
                      className="w-full pl-12 pr-4 h-12 rounded-xl border-2 border-border bg-secondary/50 text-foreground focus:border-primary focus:outline-none transition-all font-bold"
                    />
                  </div>

                  <textarea
                    required
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Start writing your thoughts..."
                    rows={10}
                    className="w-full p-6 rounded-2xl border-2 border-border bg-secondary/50 text-foreground focus:border-primary focus:outline-none transition-all font-medium leading-relaxed resize-none"
                  />
                </div>

                <Button type="submit" className="w-full h-16 rounded-2xl font-black text-xl shadow-glow">
                  <Save className="w-6 h-6 mr-2" />
                  Save Note
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Notes Display */}
      {Object.entries(groupedNotes).length === 0 ? (
        <div className="p-20 text-center glass-morphism rounded-[3rem] border-dashed border-2 border-border group">
          <div className="w-24 h-24 bg-secondary rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:rotate-12 transition-transform">
            <FileText className="w-12 h-12 text-muted-foreground/30" />
          </div>
          <h2 className="text-3xl font-black text-foreground mb-3">Your notebook is empty</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-sm mx-auto font-medium">
            Start capturing important information and organized study summaries.
          </p>
          <Button
            onClick={() => setShowForm(true)}
            size="lg"
            className="h-14 px-10 rounded-2xl font-bold shadow-premium"
          >
            Write Your First Note
          </Button>
        </div>
      ) : (
        <div className="space-y-12">
          {Object.entries(groupedNotes).map(([subject, subjectNotes]) => (
            <div key={subject} className="space-y-6">
              <h2 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-3">
                <div className="w-2 h-8 gradient-primary rounded-full" />
                {subject}
                <span className="ml-2 text-xs font-black text-muted-foreground uppercase tracking-widest">{subjectNotes.length} Notes</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subjectNotes.map((note) => (
                  <button
                    key={note.id}
                    onClick={() => setActiveNote(note.id)}
                    className="group flex flex-col p-8 rounded-[2.5rem] bg-card border border-border hover:border-primary/40 hover:shadow-premium transition-all duration-300 text-left relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-10 transition-opacity">
                      <Sparkles className="w-12 h-12 text-primary" />
                    </div>
                    
                    <div className="space-y-4 relative z-10 flex-1">
                      <div className="flex items-center gap-2">
                         <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                           <BookOpen className="w-5 h-5 text-white" />
                         </div>
                         <span className="text-[10px] font-black uppercase tracking-widest text-primary">Study Material</span>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-2xl font-black text-foreground tracking-tight group-hover:text-primary transition-colors line-clamp-1">
                          {note.title}
                        </h3>
                        <p className="text-muted-foreground text-sm font-medium line-clamp-3 leading-relaxed">
                          {note.content}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(note.updatedAt).toLocaleDateString()}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
