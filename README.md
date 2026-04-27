# StudyFlow - Study Smarter, Not Harder

StudyFlow is a premium, fully responsive student productivity web application built with React, Next.js, Tailwind CSS, and modern animations. It's designed to help students organize study time, stay focused, and improve productivity through intelligent planning and real-time analytics.

## Features

### 🎯 Core Features
- **Smart Study Planner** - AI-powered study plans tailored to your exam dates and available study hours
- **Pomodoro Focus Timer** - 25/5 interval technique with customizable presets and motivational quotes
- **Task Manager** - Organize tasks by priority, subject, and due date with drag-and-drop support
- **Smart Notes** - Rich note-taking organized by subject with search capabilities
- **Analytics Dashboard** - Track study hours, task completion, consistency streaks, and productivity scores
- **Exam Countdown** - Visual countdown to upcoming exams with progress tracking

### ✨ Premium Features
- **Dark Mode / Light Mode Toggle** - Seamless theme switching with persistent preferences
- **Glassmorphism Design** - Modern UI with glass effect cards and smooth transitions
- **Smooth Animations** - Fade-in, slide, scale, and bounce animations throughout the app
- **Stress Relief Feature** - "I'm Stressed" button that intelligently reduces today's workload
- **Mobile Responsive** - Fully optimized for mobile, tablet, and desktop devices
- **LocalStorage Persistence** - All data saved locally, no backend required

## Tech Stack

- **Frontend Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS 4 with custom design tokens
- **State Management**: React Context API with custom hooks
- **Theme**: next-themes for dark mode support
- **Icons**: Lucide React
- **Data Persistence**: Browser LocalStorage
- **Animations**: Custom CSS keyframes and Tailwind animations

## Getting Started

### Installation

```bash
# Clone or download the project
cd studyflow

# Install dependencies
pnpm install
# or
npm install
# or
yarn install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Project Structure

```
/app
  /dashboard
    - HomeContent.tsx        # Dashboard home page
    - PlannerContent.tsx     # Study planner
    - TasksContent.tsx       # Task manager
    - TimerContent.tsx       # Pomodoro timer
    - NotesContent.tsx       # Notes section
    - AnalyticsContent.tsx   # Analytics & insights
  - page.tsx                 # Main page
  - layout.tsx               # Root layout
  - globals.css              # Global styles
  - global-animations.css    # Animation definitions

/components
  - LandingPage.tsx          # Hero landing page
  - Dashboard.tsx            # Main dashboard layout

/context
  - StudyContext.tsx         # Study data context & hooks

/styles
  - Custom Tailwind config
  - Design tokens
```

## How to Use

### Landing Page
- Click **"Start Now"** to access the dashboard
- View feature cards and platform overview
- Explore the benefits of StudyFlow

### Dashboard Home
- View today's study schedule and exam countdowns
- See your study streak and total study hours
- Check task completion rate
- Use the **"I'm Stressed"** button for stress relief

### Study Planner
- Add subjects with exam dates and daily study hours
- AI generates optimal study schedules
- View progress bars for each subject
- Get personalized study suggestions

### Task Manager
- Create tasks with subject, priority, and due date
- Drag-and-drop to reorder tasks
- Mark tasks complete with checkbox
- Filter by priority level

### Focus Timer
- Set duration with quick presets (5, 15, 25, 45, 60 min)
- Use the circular progress indicator
- View motivational quotes while studying
- Track total study hours and completed sessions

### Notes Section
- Create rich notes organized by subject
- View and edit notes anytime
- Search notes by subject
- Keep all study materials in one place

### Analytics
- View study metrics and trends
- Weekly study hours chart
- Task completion rate and distribution
- Subject overview and insights
- Personalized recommendations

## Data Storage

All data is stored locally in your browser using LocalStorage:
- Tasks list
- Notes and content
- Subjects and exam dates
- Study streaks
- Total study hours

Data persists across browser sessions and is never sent to external servers.

## Color Palette

- **Primary**: Indigo/Blue (#4f46e5)
- **Secondary**: Purple (#a855f7)
- **Background**: White/Dark Slate
- **Accent**: Green (#10b981)
- **Neutral**: Gray shades

## Features Breakdown

### Study Planner Algorithm
Calculates:
- Total days until exam
- Weeks remaining
- Recommended daily study hours
- Total study hours needed
- Priority-based subject ordering

### Task Prioritization
- High priority (Red) - Urgent tasks
- Medium priority (Yellow) - Standard tasks
- Low priority (Green) - Optional tasks

### Productivity Metrics
- Task completion percentage
- Study hours tracked
- Day streak counter
- Weekly consistency chart
- Priority distribution analysis

## Animations & Effects

- **Fade-In**: Page and card entrances
- **Slide**: Navigation and modal transitions
- **Scale**: Button interactions
- **Bounce**: Motivational elements
- **Float**: Floating animation for icons
- **Glass Effect**: Backdrop blur on cards
- **Shimmer**: Loading state indicator

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized with Turbopack bundler
- Fast page transitions
- Smooth 60fps animations
- Minimal bundle size
- LocalStorage for instant data access

## Future Enhancements

- Backend sync with Supabase
- Social features and study groups
- AI-powered personalized study recommendations
- Integration with calendar apps
- Push notifications for study reminders
- Export study reports as PDF

## Tips for Best Experience

1. **Start Small**: Begin with 1-2 subjects and gradually add more
2. **Be Consistent**: Use the timer daily to maintain your streak
3. **Organize Tasks**: Break large topics into smaller tasks
4. **Review Notes**: Revisit notes regularly for better retention
5. **Use Timer**: Pomodoro technique is scientifically proven
6. **Track Progress**: Check analytics weekly to optimize study habits

## License

MIT License - Feel free to use this project for educational purposes.

## Support

For issues or questions, please refer to the documentation or check the application's built-in help features.

---

**Study Smarter, Not Harder** - Built with passion for students everywhere 🎓
