# AI-Powered Resume Analysis & Job Matching Platform

A full-stack, AI-driven solution that intelligently connects talent with opportunity using modern web technologies and local AI processing.

## 🎯 Platform Overview

This platform combines React (Next.js) with TypeScript on the frontend, Node.js on the backend, and Ollama AI for intelligent resume analysis and job matching — all while keeping data private through local AI execution.

### Key Features

#### For Job Seekers
- **AI Resume Analysis**: Upload and get instant AI-powered analysis
  - Skill extraction
  - Experience summary
  - Resume quality scoring (0-100)
  - Actionable improvement suggestions
- **Smart Job Recommendations**: AI-matched job suggestions based on resume
- **Application Management**: Track all applications and their status
- **Resume Management**: Upload and manage multiple resumes

#### For HR Professionals
- **Job Posting Management**: Create and manage job listings
- **Smart Resume Screening**: AI-scored candidates with compatibility metrics
- **Application Review**: View and manage candidate applications
- **Candidate Filtering**: Filter by skills, experience, and match score
- **HR Notes & Feedback**: Add notes and communicate with candidates

#### For Admins
- **User Management**: Manage platform users and roles
- **System Monitoring**: Monitor AI engine and database health
- **Security Policies**: Enforce authentication and authorization

## 🏗️ System Architecture

### Tech Stack

**Frontend:**
- Next.js 16 (App Router)
- React 19 with TypeScript
- Tailwind CSS
- Client-side state management

**Backend:**
- Node.js with Next.js API routes
- Drizzle ORM for database access
- PostgreSQL 15+
- JWT authentication

**Database:**
- PostgreSQL with Drizzle ORM
- Relational schema with proper constraints

**AI Integration:**
- Ollama (local LLM)
- Mistral or LLaMA models
- No external API costs
- 100% private processing

### Database Schema

**Core Entities:**
- **Users**: User accounts with roles (job_seeker, hr, admin)
- **Resumes**: Job seeker resumes with AI analysis results
- **Jobs**: Job postings created by HR professionals
- **Job Applications**: Applications linking jobs, applicants, and resumes
- **AI Analysis History**: Tracking of all AI processing
- **Notifications**: Real-time user notifications

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 15+
- Ollama (optional, for AI features)
- npm or yarn

### Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Update .env with your configuration
# DATABASE_URL=postgresql://user:password@localhost:5432/resume_ai
# JWT_SECRET=your-secret-key-change-in-production
# OLLAMA_BASE_URL=http://localhost:11434
# OLLAMA_MODEL=mistral
```

### Installation

```bash
# Install dependencies
npm install

# Push database schema
npx drizzle-kit push

# Run development server
npm run dev
```

The application will be available at `http://localhost:3000`

## 📋 User Roles & Access Control

### Job Seeker
- Upload and manage resumes
- View AI analysis of resumes
- Get personalized job recommendations
- Apply to jobs
- Track application status

### HR Professional
- Create job postings
- View and screen applications
- Add notes and feedback
- Download original resumes
- Communicate with candidates

### Admin
- Manage all users
- Create HR and Admin accounts
- Monitor system usage
- View analytics and reports
- Enforce security policies

## 🔒 Security

- JWT-based authentication
- Role-based authorization
- Secure password hashing (bcrypt)
- Protected API endpoints
- Token validation on all requests
- HTTPS-ready deployment

## 🤖 AI Capabilities

### Resume Analysis
```typescript
// Extracts structured data from resumes
{
  skills: ["JavaScript", "React", "Node.js"],
  experience: [
    { title: "Senior Developer", company: "Tech Corp", duration: "2 years" }
  ],
  education: [
    { degree: "BS Computer Science", institution: "University" }
  ],
  score: 85  // Quality score 0-100
}
```

### Job Matching
```typescript
// Calculates compatibility between resume and job
{
  matchScore: 78,  // 0-100
  matchedSkills: ["React", "Node.js"],
  missingSkills: ["AWS", "Docker"],
  recommendation: "Strong candidate for this role"
}
```

### Resume Feedback
```typescript
// Provides actionable improvement suggestions
{
  designIssues: ["Improve formatting consistency"],
  contentIssues: ["Add more specific metrics to achievements"],
  formattingIssues: ["Use consistent fonts"],
  keywordSuggestions: ["ATS-friendly keywords to add"],
  overallFeedback: "Well-structured resume with room for improvement"
}
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Resume Management
- `POST /api/resumes/upload` - Upload resume file
- `GET /api/resumes/list` - List user's resumes
- `POST /api/resumes/analyze` - Analyze resume with AI

### Job Management
- `POST /api/jobs/create` - Create job posting (HR/Admin only)
- `GET /api/jobs/list` - List all active jobs
- `POST /api/jobs/apply` - Apply to a job

### Recommendations
- `GET /api/recommendations` - Get personalized job recommendations

### Applications
- `GET /api/applications` - Get user's applications

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

## 🎨 UI Components

### Public Pages
- `/` - Landing page
- `/login` - Login
- `/register` - Registration
- `/jobs` - Job listings
- `/jobs/[id]` - Job details

### Protected Pages
- `/dashboard/job-seeker` - Job seeker dashboard
- `/dashboard/hr` - HR dashboard
- `/dashboard/admin` - Admin dashboard

## 📈 Features in Detail

### Resume Analysis Workflow
1. User uploads PDF/DOCX resume
2. File is stored and indexed
3. AI extracts text and parses content
4. Skills, experience, education extracted
5. Quality score calculated based on:
   - Skills diversity
   - Experience depth
   - Education level
   - Content clarity
6. Improvement suggestions generated
7. Results stored for job matching

### Job Matching Workflow
1. User applies to a job
2. Resume and job description sent to AI
3. Skill compatibility calculated
4. Experience requirements assessed
5. Match score generated (0-100)
6. Recommendations provided to HR
7. Application tracked with score

## 🔄 Data Flow

```
┌─────────────────┐
│  Job Seeker     │
└────────┬────────┘
         │ Uploads Resume
         ▼
┌─────────────────────┐
│  Resume Upload      │
└────────┬────────────┘
         │
         ▼
┌─────────────────────────┐
│  AI Analysis (Ollama)   │ ◄────────────────┐
└────────┬────────────────┘                  │
         │                                   │
         ▼                                   │
┌──────────────────────┐                    │
│  Parsed Resume Data  │                    │
│  - Skills            │                    │
│  - Experience        │                    │
│  - Score             │                    │
└────────┬─────────────┘                    │
         │                                   │
         ▼                                   │
┌──────────────────────┐      ┌──────────┐  │
│  Job Recommendations │◄────┤  Jobs DB │  │
└────────┬─────────────┘      └──────────┘  │
         │                                   │
         ▼                                   │
┌──────────────────────┐                    │
│  Apply to Job        │                    │
└────────┬─────────────┘                    │
         │                                   │
         ▼                                   │
┌──────────────────────────────┐            │
│  Job Matching Analysis       │────────────┘
│  - Match Score               │
│  - Skill Gaps                │
│  - Recommendations           │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────┐
│  HR Dashboard        │
│  - Review Candidates │
│  - Filter by Score   │
│  - Add Notes         │
└──────────────────────┘
```

## 🚢 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables Required
```
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
```

### Database Migration
```bash
npx drizzle-kit push
```

## 🧪 Testing

The platform includes mock data and test endpoints for demonstration:
- Sample jobs are pre-populated
- AI analysis works with mock resume text
- Authentication system functional
- All dashboards accessible

## 📚 Development

### Project Structure
```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication
│   │   ├── jobs/          # Job management
│   │   ├── resumes/       # Resume operations
│   │   ├── recommendations/
│   │   ├── applications/
│   │   └── profile/
│   ├── dashboard/         # Protected dashboards
│   ├── jobs/              # Public job pages
│   ├── login/             # Authentication UI
│   ├── register/          # Registration UI
│   └── page.tsx           # Landing page
├── db/
│   ├── index.ts          # Database connection
│   └── schema.ts         # Drizzle schema
├── lib/
│   ├── auth.ts           # Authentication utilities
│   └── ai.ts             # AI integration
└── globals.css           # Global styles
```

## 🔧 Configuration

### Database
- PostgreSQL connection via environment variable
- Drizzle ORM for type-safe queries
- Automatic schema management

### AI Engine
- Ollama integration with configurable model
- Streaming response support
- Error handling and fallbacks

### Authentication
- JWT with configurable expiration
- Bcrypt password hashing
- Role-based access control

## 📖 API Documentation

### Authentication Flow
1. Register: `/api/auth/register` - Returns JWT token
2. Login: `/api/auth/login` - Returns JWT token
3. Include token in Authorization header: `Bearer <token>`

### Resume Workflow
1. Upload: `/api/resumes/upload` - FormData with file
2. List: `/api/resumes/list` - Get user's resumes
3. Analyze: `/api/resumes/analyze` - Trigger AI analysis

### Job Application
1. Get Jobs: `/api/jobs/list` - Browse available jobs
2. Get Recommendations: `/api/recommendations` - Personalized matches
3. Apply: `/api/jobs/apply` - Submit application
4. Track: `/api/applications` - View application status

## 🤝 Contributing

To extend the platform:

1. **Add AI Features**: Modify `src/lib/ai.ts`
2. **Extend Schema**: Update `src/db/schema.ts`
3. **Add API Routes**: Create in `src/app/api/`
4. **Enhance UI**: Add components to dashboards

## 📝 License

This project is provided as-is for demonstration purposes.

## 🆘 Support

For issues or questions:
1. Check the documentation
2. Review API endpoint responses
3. Check browser console for client-side errors
4. Review server logs for backend errors

## 🎉 Key Differentiators

✅ **100% Local AI** - No external API calls, complete privacy
✅ **Full-Stack** - Complete solution from frontend to backend
✅ **Type-Safe** - TypeScript throughout the stack
✅ **Role-Based** - Multi-role system for different users
✅ **Production-Ready** - Secure, scalable architecture
✅ **AI-Powered** - Intelligent resume matching
✅ **Modern Stack** - Latest frameworks and best practices
