# Getting Started with AI Resume Analysis & Job Matching Platform

A complete guide to setting up, deploying, and using the platform.

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js 18.0 or higher
- PostgreSQL 15 or higher
- npm or yarn

### Installation Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and update the database connection string if needed.

3. **Initialize database**
   ```bash
   npx drizzle-kit push
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   Navigate to `http://localhost:3000`

That's it! You're ready to use the platform.

## 📱 Using the Platform

### For Job Seekers

#### Step 1: Create Account
1. Click "Get Started" on the landing page
2. Select "Job Seeker" as your role
3. Fill in your details and create account
4. You'll be logged in automatically

#### Step 2: Upload Resume
1. Go to Dashboard → Resume & Analysis tab
2. Click "Choose File" to upload a PDF or Word document
3. Give your resume a title
4. Submit the upload

#### Step 3: AI Analysis
1. Your resume will be analyzed automatically
2. View extracted skills, experience, and education
3. Check your resume quality score (0-100)
4. Read improvement suggestions

#### Step 4: Browse & Apply for Jobs
1. Go to Dashboard → Job Recommendations tab
2. View AI-matched jobs with compatibility scores
3. Or visit /jobs to browse all positions
4. Click "Apply Now" and select your resume
5. Submit application

#### Step 5: Track Applications
1. Go to Dashboard → My Applications
2. See all your applications
3. Check status updates from HR
4. View match scores

### For HR Professionals

#### Step 1: Create Account
1. Click "Get Started"
2. Select "HR Professional" as your role
3. Fill in details and create account

#### Step 2: Create Job Posting
1. Go to Dashboard → Job Postings tab
2. Click "Post New Job"
3. Fill in job details:
   - Job title and company
   - Location and job type
   - Salary range
   - Required skills
   - Full job description
4. Click "Post Job"

#### Step 3: Review Applications
1. Go to Dashboard → Applications & Candidates
2. View all applications with AI match scores
3. Higher scores = better candidate fit
4. Click "View Resume" to see full details

#### Step 4: Manage Candidates
1. Review candidates and their match scores
2. Click "Accept" to make an offer
3. Click "Reject" to decline
4. Add notes for internal reference
5. System sends notifications to applicants

### For Admin

#### Dashboard Features
- User management (future)
- System monitoring
- Platform health status
- Analytics and reports

## 🔐 Security & Authentication

### Password Requirements
- Minimum 6 characters
- Case-sensitive
- Special characters recommended

### JWT Token
- Issued after login/registration
- Valid for 7 days
- Stored in browser localStorage
- Included in all API requests

### Role-Based Access
- **Job Seeker**: View dashboards, apply jobs, upload resumes
- **HR**: Create jobs, review applications, manage candidates
- **Admin**: Full system access, user management

## 🤖 AI Features

### Resume Analysis
The AI analyzes your resume for:
- **Skills Extraction**: Identifies technical and soft skills
- **Experience Parsing**: Extracts job history and responsibilities
- **Education**: Identifies degrees and certifications
- **Quality Scoring**: Rates resume quality 0-100
- **Improvement Suggestions**: Actionable recommendations

### Job Matching
The AI matches your resume to jobs by:
- **Skill Alignment**: Comparing your skills with job requirements
- **Experience Level**: Evaluating years of experience
- **Education Match**: Considering educational background
- **Compatibility Score**: 0-100 match percentage

### Example Scores
- 90-100: Excellent fit, highly recommended
- 75-89: Good match, likely qualified
- 60-74: Moderate fit, meet basic requirements
- Below 60: May need additional skills

## 📧 Notifications

### What You'll Receive

**For Job Seekers:**
- ✅ Application submitted confirmation
- 📝 Application status changes
- 💌 HR feedback and notes
- 🎯 New job recommendations
- 📢 Job posting alerts

**For HR:**
- 📨 New applications received
- 👤 Candidate profile viewed
- 📄 Resume uploaded
- ✍️ Application status reminders

## 🗂️ Data Organization

### Resume Files
- Stored with unique IDs
- Support for PDF and Word documents
- Original file preserved
- Analysis results stored separately

### Job Postings
- Created by HR/Admin users
- Can have multiple applications
- Track active status
- Deadline management

### Applications
- Link resume → job → candidate
- AI match score calculated
- Status tracking
- HR notes and feedback

## 🔧 Customization

### Adding Custom Skills
Edit your resume and re-upload for new skill analysis.

### Adjusting Job Requirements
When creating a job, list the most important skills first.

### Profile Information
Update your profile with:
- Full name
- Professional bio
- Company affiliation
- Profile picture

## 🆘 Troubleshooting

### "Can't log in"
- Check email and password
- Ensure caps lock is off
- Clear browser cache
- Try incognito/private mode

### "Resume upload failed"
- Check file format (PDF or Word only)
- Verify file size (max 10MB)
- Try different file name
- Use a different browser

### "No job recommendations"
- Upload and analyze your resume first
- Wait for analysis to complete (usually < 1 minute)
- Check that your resume has skills listed
- Browse jobs manually in /jobs

### "Application not submitted"
- Ensure you have an uploaded resume
- Check internet connection
- Try refreshing the page
- Use a supported browser (Chrome, Firefox, Safari, Edge)

### "AI Analysis taking too long"
- AI analysis typically takes 10-30 seconds
- Check browser console for errors
- Try uploading a smaller resume
- Verify Ollama service is running (if self-hosted)

## 📊 Dashboard Overview

### Job Seeker Dashboard
- **Overview**: Statistics on resumes, recommendations, applications
- **Resume & Analysis**: Upload and manage resumes
- **Job Recommendations**: AI-powered job matches
- **My Applications**: Track all job applications

### HR Dashboard
- **Applications & Candidates**: Review and manage applications
- **Job Postings**: Create and manage job listings
- AI-powered candidate scoring
- Bulk actions for multiple candidates

### Admin Dashboard
- **Overview**: Platform statistics
- **User Management**: Manage users and roles
- **System Status**: Monitor API, database, AI engine

## 🌐 Deployment

### Local Testing
```bash
npm run dev  # Development mode with hot reload
```

### Production Build
```bash
npm run build  # Create optimized bundle
npm start      # Run production server
```

### Environment Setup
1. Copy `.env.example` to `.env`
2. Update database URL for your PostgreSQL instance
3. Change JWT_SECRET to a strong random string
4. Configure Ollama connection if using AI features

### Database Migration
```bash
npx drizzle-kit push  # Apply schema to database
```

## 📈 Performance Tips

### For Job Seekers
- Upload a focused resume for better recommendations
- Use clear job titles and skill names
- Include relevant certifications
- Update resume regularly

### For HR
- Create detailed job descriptions
- List critical skills first
- Update job status when closed
- Review applications quickly

### For System
- Close old job postings
- Archive old resumes
- Regular database backups
- Monitor server resources

## 🔄 Workflow Examples

### Complete Job Application
```
1. Register as Job Seeker
2. Upload resume (PDF/Word)
3. AI analyzes resume
4. View job recommendations
5. Click "Apply Now"
6. Confirm resume and submit
7. HR reviews application
8. Receive status update
9. Schedule interview
```

### Hiring a Candidate
```
1. Register as HR
2. Post a job with requirements
3. Review incoming applications
4. Check AI match scores
5. View candidate resume
6. Add notes for team
7. Update application status
8. Send offer/rejection
9. Candidate notified
```

## 💡 Best Practices

### Resume Tips
- ✅ Use standard formatting
- ✅ Include specific achievements with numbers
- ✅ List skills in order of proficiency
- ✅ Keep to 1-2 pages when possible
- ❌ Avoid fancy fonts or images
- ❌ Don't include personal photos

### Job Description Tips
- ✅ Use clear, specific language
- ✅ List must-have vs. nice-to-have skills
- ✅ Describe role responsibilities
- ✅ Include salary range (improves matches)
- ✅ Mention company culture
- ❌ Avoid jargon or acronyms without explanation

### HR Best Practices
- ✅ Review applications within 24 hours
- ✅ Add notes for team context
- ✅ Reject quickly with feedback if possible
- ✅ Keep candidates updated
- ✅ Use match scores as one factor, not only factor

## 🎓 Learning Resources

### Understanding AI Scores
- **Match Score**: How well resume fits the job (0-100)
- **Quality Score**: Overall resume quality (0-100)
- **Skill Match**: Percentage of required skills present

### API Documentation
See `API_DOCUMENTATION.md` for full API reference.

### Database Schema
Review `src/db/schema.ts` for data structure.

## 📞 Support & Help

### Getting Help
1. Check the FAQ section
2. Review documentation
3. Check browser console for errors
4. Review server logs

### Reporting Issues
When reporting issues, include:
- What you were trying to do
- What went wrong
- Any error messages
- Browser type and version
- Steps to reproduce

## 🎉 Next Steps

1. **Explore the Platform**
   - Create an account
   - Upload a resume
   - Browse job listings

2. **Customize Your Profile**
   - Add professional information
   - Upload profile picture
   - Write professional bio

3. **For HR Users**
   - Create your first job posting
   - Review applications
   - Test the hiring workflow

4. **For Developers**
   - Review API documentation
   - Check source code structure
   - Explore database schema
   - Add custom features

## 📖 Additional Resources

- **API Docs**: `API_DOCUMENTATION.md`
- **README**: `README.md`
- **Code**: `src/` directory
- **Database**: `src/db/schema.ts`

## ❓ FAQ

**Q: How long does AI analysis take?**
A: Usually 10-30 seconds depending on resume length.

**Q: Can I apply to the same job twice?**
A: No, the system prevents duplicate applications.

**Q: Can I delete my resume?**
A: Not currently, but you can upload new ones.

**Q: How are match scores calculated?**
A: AI compares your skills and experience to job requirements.

**Q: Is my data private?**
A: Yes, all data is stored securely and AI processing is local.

**Q: Can I download candidate resumes?**
A: Yes, HR users can download resumes from applications.

**Q: What file formats are supported?**
A: PDF and Word documents (.doc, .docx).

**Q: Can I schedule interviews through the platform?**
A: Not currently, but this is a planned feature.

---

**Enjoy using the AI Resume Analysis & Job Matching Platform!** 🚀
