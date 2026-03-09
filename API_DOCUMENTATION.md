# API Documentation 📚

## Base URL
\`\`\`
http://localhost:3000/api
\`\`\`

## Authentication

All endpoints except `/auth/*` require a bearer token in the Authorization header:
\`\`\`
Authorization: Bearer YOUR_TOKEN_HERE
\`\`\`

## Endpoints

### Authentication

#### Sign Up
\`\`\`http
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response:
{
  "token": "token_1_1234567890",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
\`\`\`

#### Login
\`\`\`http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response:
{
  "token": "token_1_1234567890",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
\`\`\`

### Timetable

#### Process Timetable
\`\`\`http
POST /timetable/process
Content-Type: multipart/form-data

file: [PDF/Image file]

Response:
{
  "schedule": [
    {
      "day": "Monday",
      "name": "Mathematics",
      "time": "09:00 - 10:30",
      "startHour": 9,
      "duration": 90
    }
  ],
  "freeSlots": [
    {
      "day": "Monday",
      "startTime": "08:00",
      "endTime": "09:00",
      "duration": 60
    }
  ],
  "days": 5,
  "totalClassHours": 15
}
\`\`\`

### Scheduler

#### Schedule Tasks
\`\`\`http
POST /scheduler/schedule
Content-Type: application/json
Authorization: Bearer YOUR_TOKEN

{
  "tasks": [
    {
      "id": 1,
      "name": "Study Math",
      "duration": 120
    }
  ],
  "freeSlots": [
    {
      "day": "Monday",
      "startTime": "10:00",
      "endTime": "12:00",
      "duration": 120
    }
  ]
}

Response:
[
  {
    "id": 1,
    "name": "Study Math",
    "duration": 120,
    "scheduledDay": "Monday",
    "scheduledTime": "10:00",
    "scheduledEndTime": "12:00"
  }
]
\`\`\`

## Error Responses

\`\`\`json
{
  "error": "Email already registered"
}
\`\`\`

Common error codes:
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error
