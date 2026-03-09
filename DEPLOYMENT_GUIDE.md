# Deployment Guide 🚀

## Quick Deploy to Vercel

### One-Click Deploy
1. Click the button below:
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ai-task-scheduler)

2. Select your GitHub account and authorize

3. Choose a repository name and click "Create"

4. Wait for deployment to complete

5. Visit your live app at `https://your-app.vercel.app`

## Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# Database (when upgraded)
# DATABASE_URL=your_database_url

# Authentication
# NEXTAUTH_SECRET=your-random-secret

# NLP/AI Services (optional)
# OPENAI_API_KEY=your_openai_key
# GOOGLE_VISION_API_KEY=your_vision_key

# App Settings
NEXT_PUBLIC_APP_NAME=TaskFlow AI
NEXT_PUBLIC_APP_URL=http://localhost:3000
\`\`\`

## Production Checklist

### Code Quality
- [ ] Remove console.logs
- [ ] Enable strict mode
- [ ] Add error boundaries
- [ ] Setup Sentry for error tracking

### Security
- [ ] Switch to environment variables for secrets
- [ ] Enable HTTPS
- [ ] Setup CORS properly
- [ ] Add rate limiting
- [ ] Validate all inputs

### Performance
- [ ] Build optimization
- [ ] Enable image optimization
- [ ] Setup CDN
- [ ] Monitor Core Web Vitals
- [ ] Enable caching headers

### Database
- [ ] Migrate to PostgreSQL/MongoDB
- [ ] Setup automatic backups
- [ ] Enable monitoring
- [ ] Setup indexes
- [ ] Implement connection pooling

### Monitoring
- [ ] Setup Vercel Analytics
- [ ] Enable error logging
- [ ] Monitor API performance
- [ ] Setup alerts
- [ ] Track user engagement

## Database Migration (MongoDB Example)

1. Create MongoDB Atlas account
2. Create cluster and get connection string
3. Update .env.local:
\`\`\`env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/taskflow
\`\`\`

4. Install Mongoose:
\`\`\`bash
npm install mongoose
\`\`\`

5. Update API routes to use MongoDB

## Docker Deployment

Create `Dockerfile`:
\`\`\`dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]
\`\`\`

Build and run:
\`\`\`bash
docker build -t taskflow-ai .
docker run -p 3000:3000 taskflow-ai
\`\`\`

## Health Checks

Add health check endpoint:
\`\`\`typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({ status: 'ok' })
}
\`\`\`

Configure in vercel.json:
\`\`\`json
{
  "checks": [
    {
      "path": "/api/health",
      "interval": 60,
      "timeout": 5
    }
  ]
}
