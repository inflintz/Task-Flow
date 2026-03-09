TaskFlow - Smart Task Scheduler

TaskFlow is a scheduling app that helps you plan tasks around your weekly class timetable. Upload your schedule, add tasks, and TaskFlow automatically finds the best free time slots.

FEATURES

    Upload a timetable (image, PDF, or text)

    Automatic extraction of class schedule

    Add tasks in plain English (example: study 2 hours)

    Tasks are placed into free time automatically

    Weekly schedule view with classes and tasks

    Works on desktop and mobile

TECH STACK
Frontend:

    Next.js 16

    React 19

    Tailwind CSS

    shadcn/ui

    Lucide icons

Backend:

    Next.js API Routes

    In-memory storage

    Basic token authentication

    Regex-based NLP

PROJECT STRUCTURE
app/
api/
auth/
timetable/
scheduler/
dashboard/
auth/
layout.tsx

components/
ui/
dashboard/

hooks/
lib/

GETTING STARTED
Requirements:

    Node.js 18+

    npm or yarn

Installation:

    Clone repository
    git clone https://github.com/yourusername/ai-task-scheduler.git


    cd ai-task-scheduler

    Install dependencies
    npm install

    Start development server
    npm run dev

Open http://localhost:3000

HOW IT WORKS

    Create an account

    Upload your timetable

    Add tasks like “study math 2 hours”

    View your weekly schedule

    Receive reminders

API ROUTES
POST /api/auth/signup - create account
POST /api/auth/login - login
POST /api/timetable/process - analyze uploaded timetable
POST /api/scheduler/schedule - place tasks into free time

SCHEDULING LOGIC

    Read timetable

    Detect free slots

    Sort tasks by duration

    Place longest tasks first into available time

CUSTOMIZATION
Colors, gradients, and animations can be changed in:
app/globals.css

DEPLOYMENT
npm run build
npm run start

Deployable on Vercel or any Node hosting provider.