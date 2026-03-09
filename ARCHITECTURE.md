# System Architecture 🏗️

## Overview

TaskFlow AI is built as a modern full-stack Next.js application with a modular, scalable architecture.

## Component Hierarchy

\`\`\`
App (Layout)
├── LandingPage (Public)
│   └── Features / CTA
├── AuthPage (Public)
│   ├── SignUp Form
│   └── Login Form
└── DashboardPage (Protected)
    ├── DashboardLayout
    │   ├── Sidebar Navigation
    │   └── Main Content Area
    └── Tab Content
        ├── ScheduleView
        │   ├── StatsCards
        │   ├── TimelineView
        │   └── WeeklyGrid
        ├── TimetableUpload
        │   ├── FileUpload
        │   └── DataDisplay
        └── TaskScheduler
            ├── TaskInput
            ├── TaskList
            └── ScheduleResults
\`\`\`

## Data Flow

### Authentication Flow
\`\`\`
User Input → AuthPage → API /auth/signup|login → 
Store Token/User → Redirect to Dashboard
\`\`\`

### Timetable Processing Flow
\`\`\`
File Upload → TimetableUpload → 
API /timetable/process (NLP) → 
Extract Schedule & Free Slots → 
Update State → Display in ScheduleView
\`\`\`

### Task Scheduling Flow
\`\`\`
User Input (Natural Language) → 
Parse with NLP Utils → 
Task Queue → 
API /scheduler/schedule → 
Greedy Algorithm → 
Return Optimized Schedule → 
Display in Dashboard
\`\`\`

## State Management

Uses React hooks for local state:
- `useState` for component state
- `useEffect` for side effects
- Custom hooks: `useAuth`, `useScheduler`, `useTimetable`

Future: Consider Context API or Redux for global state

## API Architecture

\`\`\`
/api/auth/
├── login
│   └── Authenticates user, returns token
└── signup
    └── Creates new user, returns token

/api/timetable/
└── process
    └── Receives file, runs NLP, returns structured schedule

/api/scheduler/
└── schedule
    └── Receives tasks & free slots, returns optimized schedule
\`\`\`

## Database Schema (When Upgraded to Real DB)

\`\`\`sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  name VARCHAR,
  password_hash VARCHAR,
  created_at TIMESTAMP
);

-- Timetables Table
CREATE TABLE timetables (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users,
  schedule JSONB,
  free_slots JSONB,
  uploaded_at TIMESTAMP
);

-- Tasks Table
CREATE TABLE tasks (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users,
  name VARCHAR,
  duration INTEGER,
  scheduled_day VARCHAR,
  scheduled_time VARCHAR,
  status VARCHAR,
  created_at TIMESTAMP
);

-- Notifications Table
CREATE TABLE notifications (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users,
  task_id UUID REFERENCES tasks,
  type VARCHAR,
  sent BOOLEAN,
  sent_at TIMESTAMP
);
\`\`\`

## Security Considerations

### Current (Dev)
- Token stored in localStorage
- Basic validation

### Production Checklist
- [ ] Password hashing (bcrypt)
- [ ] JWT tokens with expiration
- [ ] HTTPS only
- [ ] CORS configuration
- [ ] Rate limiting
- [ ] Input validation & sanitization
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CSRF tokens

## Performance Optimization

### Frontend
- Code splitting with dynamic imports
- Image optimization
- CSS optimization with Tailwind
- Lazy loading of components

### Backend
- Efficient algorithm (O(n log n) sorting)
- Minimal database queries
- Caching layer ready

## Scaling Strategy

### Phase 1 (Current)
- Single server
- In-memory storage
- No caching

### Phase 2 (50k users)
- Database (PostgreSQL)
- Redis caching
- CDN for static assets

### Phase 3 (1M+ users)
- Microservices architecture
- Message queues
- Distributed caching
- Load balancing

## Testing Strategy

### Unit Tests
- NLP utilities
- Scheduling algorithm
- Validation functions

### Integration Tests
- API endpoints
- Auth flow
- Database operations

### E2E Tests
- User signup
- File upload
- Task scheduling
- Schedule visualization
