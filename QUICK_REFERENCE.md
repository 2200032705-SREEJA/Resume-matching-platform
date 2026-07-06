# Quick Reference Guide

Quick commands and cheat sheet for the AI Resume Analysis & Job Matching Platform.

## 🚀 Development Commands

```bash
# Install dependencies
npm install

# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npm exec tsc -- --noEmit

# Lint code
npm run lint

# Generate types
npx next typegen
```

## 🗄️ Database Commands

```bash
# Apply schema changes
npx drizzle-kit push

# Generate migrations
npx drizzle-kit generate:pg

# View database UI (local)
npx drizzle-kit studio
```

## 🔑 Environment Variables

```bash
# Copy example config
cp .env.example .env

# Required variables:
DATABASE_URL=postgresql://user:password@host:5432/db_name
JWT_SECRET=your-secret-key-min-32-chars
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
```

## 🌐 Application URLs

| Page | URL |
|------|-----|
| Home | `http://localhost:3000/` |
| Login | `http://localhost:3000/login` |
| Register | `http://localhost:3000/register` |
| Jobs | `http://localhost:3000/jobs` |
| Job Details | `http://localhost:3000/jobs/[id]` |
| Job Seeker Dashboard | `http://localhost:3000/dashboard/job-seeker` |
| HR Dashboard | `http://localhost:3000/dashboard/hr` |
| Admin Dashboard | `http://localhost:3000/dashboard/admin` |

## 📡 API Quick Reference

### Authentication
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass","role":"job_seeker"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass"}'
```

### Protected Requests
```bash
# Replace TOKEN with your JWT token
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3000/api/profile
```

### Resume Operations
```bash
# Upload resume
curl -X POST http://localhost:3000/api/resumes/upload \
  -H "Authorization: Bearer TOKEN" \
  -F "file=@resume.pdf" \
  -F "title=My Resume"

# List resumes
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3000/api/resumes/list

# Analyze resume
curl -X POST http://localhost:3000/api/resumes/analyze \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"resumeId":"resume_id"}'
```

### Job Operations
```bash
# Create job (HR only)
curl -X POST http://localhost:3000/api/jobs/create \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Developer",
    "company":"TechCorp",
    "description":"Looking for...",
    "requiredSkills":["React","Node.js"]
  }'

# List jobs
curl http://localhost:3000/api/jobs/list?page=1&limit=20

# Apply to job
curl -X POST http://localhost:3000/api/jobs/apply \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"jobId":"job_id","resumeId":"resume_id"}'
```

### Recommendations & Applications
```bash
# Get job recommendations
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3000/api/recommendations

# Get applications
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3000/api/applications
```

## 👤 Test Accounts

Create test accounts:

**Job Seeker**
- Email: `seeker@example.com`
- Password: `password123`

**HR Professional**
- Email: `hr@example.com`
- Password: `password123`

**Admin**
- Email: `admin@example.com`
- Password: `password123`

## 🧩 File Structure Quick Reference

```
Important Files:
├── src/db/schema.ts          ← Database tables
├── src/db/index.ts           ← DB connection
├── src/lib/auth.ts           ← Auth utilities
├── src/lib/ai.ts             ← AI integration
├── src/app/api/             ← API routes
├── src/app/page.tsx          ← Landing page
├── src/app/layout.tsx        ← Root layout
└── .env                      ← Configuration
```

## 🔧 Troubleshooting Quick Fixes

### Build Issues
```bash
# Clear build cache
rm -rf .next
npm run build

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Database Issues
```bash
# Reset schema
npx drizzle-kit push

# Check database connection
psql $DATABASE_URL -c "SELECT version();"
```

### Port Already in Use
```bash
# Run on different port
PORT=3001 npm run dev

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### TypeScript Errors
```bash
# Regenerate types
npx next typegen

# Check types
npm exec tsc -- --noEmit
```

## 📝 Common Workflows

### Create Account & Browse Jobs
```bash
1. POST /api/auth/register
2. GET /api/jobs/list
3. GET /jobs/[id]
4. View job details
```

### Upload Resume & Get Recommendations
```bash
1. POST /resumes/upload (FormData)
2. POST /resumes/analyze
3. GET /recommendations
4. See AI-matched jobs
```

### Complete Application
```bash
1. GET /api/jobs/list
2. POST /api/jobs/apply
3. GET /api/applications
4. Track status
```

### Create Job & Review Applications (HR)
```bash
1. POST /api/jobs/create
2. Wait for applications
3. GET /api/applications
4. Review match scores
5. Update application status
```

## 🎨 UI Component Locations

| Component | Location |
|-----------|----------|
| Landing Page | `src/app/page.tsx` |
| Login Form | `src/app/login/page.tsx` |
| Register Form | `src/app/register/page.tsx` |
| Job Listing | `src/app/jobs/page.tsx` |
| Job Details | `src/app/jobs/[id]/page.tsx` |
| Job Seeker Dashboard | `src/app/dashboard/job-seeker/page.tsx` |
| HR Dashboard | `src/app/dashboard/hr/page.tsx` |
| Admin Dashboard | `src/app/dashboard/admin/page.tsx` |

## 🔐 Security Quick Tips

1. **Never commit `.env` file**
2. **Change JWT_SECRET in production**
3. **Use HTTPS in production**
4. **Keep dependencies updated**
5. **Validate all user input**
6. **Use environment variables for secrets**

## 📊 Database Tables Reference

| Table | Purpose |
|-------|---------|
| users | User accounts & profiles |
| resumes | Resume files & analysis |
| jobs | Job postings |
| job_applications | Applications with scores |
| ai_analysis_history | AI processing logs |
| notifications | User notifications |

## 🤖 AI Integration Quick Facts

- **Model**: Mistral (configurable)
- **Input**: Resume text + Job description
- **Output**: JSON with match score and skills
- **Processing**: Local (100% private)
- **Cost**: $0 (no API calls)

## 📱 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not found |
| 409 | Conflict |
| 500 | Server error |

## 🚀 Deployment Checklist

- [ ] Set production `.env` variables
- [ ] Run `npm run build`
- [ ] Test production build locally with `npm start`
- [ ] Push database schema
- [ ] Set `JWT_SECRET` to strong random string
- [ ] Update `OLLAMA_BASE_URL` if needed
- [ ] Configure HTTPS
- [ ] Set up database backups
- [ ] Monitor server logs
- [ ] Test key workflows

## 💾 Database Backup

```bash
# Export database
pg_dump $DATABASE_URL > backup.sql

# Import database
psql $DATABASE_URL < backup.sql
```

## 🔍 Debugging Tips

### Check logs
```bash
# Server logs
tail -f .next/build.log

# Browser console
F12 → Console tab
```

### Test API
```bash
# Using curl
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3000/api/profile

# Using REST client
# Install REST Client VSCode extension
# Create .http file with requests
```

### Database inspection
```bash
# Connect to database
psql $DATABASE_URL

# List tables
\dt

# Query data
SELECT * FROM users;
```

## 📚 Documentation Files

| File | Content |
|------|---------|
| `README.md` | Full documentation |
| `API_DOCUMENTATION.md` | API reference |
| `GETTING_STARTED.md` | User guides |
| `PROJECT_SUMMARY.md` | Overview |
| `QUICK_REFERENCE.md` | This file |

## ⚡ Performance Tips

1. Use pagination for large lists
2. Index frequently queried columns
3. Cache resume analysis results
4. Batch process AI requests
5. Monitor database query performance

## 🆘 Getting Help

1. Check `GETTING_STARTED.md` for workflows
2. Review `API_DOCUMENTATION.md` for endpoints
3. Check browser console for errors
4. Review server logs
5. Check database directly with psql

---

**Last Updated**: January 2024
**Version**: 1.0
**Status**: Production Ready
