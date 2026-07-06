# API Documentation

Complete API reference for the AI Resume Analysis & Job Matching Platform.

## Base URL

```
http://localhost:3000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

## Response Format

All responses are in JSON format:

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "error": "Error message describing what went wrong"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (e.g., already exists)
- `500` - Server Error

---

## Authentication Endpoints

### Register User

**Endpoint:** `POST /auth/register`

**Description:** Create a new user account

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password",
  "role": "job_seeker"  // or "hr", "admin"
}
```

**Response:**
```json
{
  "user": {
    "id": "user_123",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "job_seeker"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Status Codes:**
- `200` - Success
- `400` - Missing fields
- `409` - User already exists

---

### Login User

**Endpoint:** `POST /auth/login`

**Description:** Authenticate user and get JWT token

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "secure_password"
}
```

**Response:**
```json
{
  "user": {
    "id": "user_123",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "job_seeker"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Status Codes:**
- `200` - Success
- `400` - Missing fields
- `401` - Invalid credentials

---

## Resume Endpoints

### Upload Resume

**Endpoint:** `POST /resumes/upload`

**Authentication:** Required (Bearer token)

**Description:** Upload a resume file for analysis

**Request Body:** (FormData)
```
file: <PDF or DOCX file>
title: "My Resume"
```

**Response:**
```json
{
  "success": true,
  "resume": {
    "id": "resume_123",
    "userId": "user_123",
    "title": "My Resume",
    "fileUrl": "/uploads/resume_123/resume.pdf",
    "fileName": "resume.pdf",
    "fileSize": 245632,
    "mimeType": "application/pdf",
    "isPrimary": true,
    "analysisStatus": "pending",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Status Codes:**
- `200` - Success
- `400` - Invalid file type or missing fields
- `401` - Unauthorized

**Supported File Types:**
- `application/pdf`
- `application/msword`
- `application/vnd.openxmlformats-officedocument.wordprocessingml.document`

---

### List User's Resumes

**Endpoint:** `GET /resumes/list`

**Authentication:** Required (Bearer token)

**Description:** Get all resumes for the authenticated user

**Response:**
```json
{
  "resumes": [
    {
      "id": "resume_123",
      "title": "My Resume",
      "fileName": "resume.pdf",
      "overallScore": 82,
      "isPrimary": true,
      "analysisStatus": "completed",
      "createdAt": "2024-01-15T10:30:00Z",
      "lastAnalyzedAt": "2024-01-15T10:35:00Z"
    }
  ]
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized

---

### Analyze Resume

**Endpoint:** `POST /resumes/analyze`

**Authentication:** Required (Bearer token)

**Description:** Trigger AI analysis of a resume

**Request Body:**
```json
{
  "resumeId": "resume_123"
}
```

**Response:**
```json
{
  "success": true,
  "analysis": {
    "skills": [
      "JavaScript",
      "React",
      "Node.js",
      "PostgreSQL"
    ],
    "experience": [
      {
        "title": "Senior Developer",
        "company": "Tech Corp",
        "duration": "2 years"
      }
    ],
    "education": [
      {
        "degree": "BS Computer Science",
        "institution": "University",
        "year": "2018"
      }
    ],
    "score": 85,
    "improvements": [
      {
        "type": "keywords",
        "suggestion": "Add these keywords for better ATS compatibility: Machine Learning, AWS"
      },
      {
        "type": "content",
        "suggestion": "Add specific metrics and achievements"
      }
    ]
  }
}
```

**Status Codes:**
- `200` - Success
- `400` - Missing resume ID
- `401` - Unauthorized
- `404` - Resume not found
- `500` - AI analysis failed

---

## Job Endpoints

### Create Job

**Endpoint:** `POST /jobs/create`

**Authentication:** Required (Bearer token - HR/Admin only)

**Description:** Create a new job posting

**Request Body:**
```json
{
  "title": "Senior Full Stack Developer",
  "description": "Looking for an experienced developer with...",
  "company": "Tech Corp",
  "location": "San Francisco, CA",
  "jobType": "full-time",
  "salaryMin": 120000,
  "salaryMax": 160000,
  "requiredSkills": ["React", "Node.js", "PostgreSQL"],
  "preferredSkills": ["GraphQL", "Docker"],
  "experienceYearsRequired": 5,
  "educationLevel": "Bachelor's Degree",
  "benefits": ["Health Insurance", "401k", "Remote Options"],
  "deadline": "2024-02-15T23:59:59Z"
}
```

**Response:**
```json
{
  "success": true,
  "job": {
    "id": "job_123",
    "createdBy": "user_hr_123",
    "title": "Senior Full Stack Developer",
    "company": "Tech Corp",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Status Codes:**
- `200` - Success
- `400` - Missing required fields
- `401` - Unauthorized
- `403` - User is not HR or Admin

---

### List Jobs

**Endpoint:** `GET /jobs/list`

**Authentication:** Not required

**Description:** Get paginated list of active jobs

**Query Parameters:**
- `page` (optional): Page number, default 1
- `limit` (optional): Items per page, default 20

**Response:**
```json
{
  "jobs": [
    {
      "id": "job_123",
      "title": "Senior Full Stack Developer",
      "company": "Tech Corp",
      "location": "San Francisco, CA",
      "jobType": "full-time",
      "description": "Looking for an experienced developer...",
      "salaryMin": 120000,
      "salaryMax": 160000,
      "requiredSkills": "[\"React\", \"Node.js\", \"PostgreSQL\"]",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "page": 1,
  "limit": 20,
  "total": 45
}
```

**Status Codes:**
- `200` - Success
- `500` - Server error

---

### Apply to Job

**Endpoint:** `POST /jobs/apply`

**Authentication:** Required (Bearer token)

**Description:** Submit an application for a job posting

**Request Body:**
```json
{
  "jobId": "job_123",
  "resumeId": "resume_123"
}
```

**Response:**
```json
{
  "success": true,
  "application": {
    "id": "app_123",
    "jobId": "job_123",
    "applicantId": "user_123",
    "resumeId": "resume_123",
    "matchScore": 78,
    "matchDetails": {
      "matchedSkills": ["React", "Node.js", "PostgreSQL"],
      "missingSkills": ["GraphQL", "Docker"]
    },
    "aiRecommendation": "Strong candidate - has all core skills",
    "status": "applied",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Status Codes:**
- `200` - Success
- `400` - Missing job or resume ID
- `401` - Unauthorized
- `404` - Job or resume not found
- `409` - Already applied to this job

---

## Recommendations Endpoint

### Get Job Recommendations

**Endpoint:** `GET /recommendations`

**Authentication:** Required (Bearer token - Job Seeker only)

**Description:** Get AI-powered personalized job recommendations based on resume

**Response:**
```json
{
  "recommendations": [
    {
      "jobId": "job_123",
      "title": "Senior Full Stack Developer",
      "company": "Tech Corp",
      "location": "San Francisco, CA",
      "jobType": "full-time",
      "matchScore": 92,
      "salaryMin": 120000,
      "salaryMax": 160000
    },
    {
      "jobId": "job_124",
      "title": "Backend Engineer",
      "company": "StartUp Inc",
      "location": "Remote",
      "jobType": "full-time",
      "matchScore": 78,
      "salaryMin": 100000,
      "salaryMax": 140000
    }
  ]
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Error generating recommendations

---

## Applications Endpoint

### Get User Applications

**Endpoint:** `GET /applications`

**Authentication:** Required (Bearer token)

**Description:** Get all applications (for job seekers) or applications to their jobs (for HR)

**Response (Job Seeker):**
```json
{
  "applications": [
    {
      "id": "app_123",
      "jobId": "job_123",
      "jobTitle": "Senior Full Stack Developer",
      "company": "Tech Corp",
      "location": "San Francisco, CA",
      "status": "under_review",
      "matchScore": 78,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T14:30:00Z"
    }
  ]
}
```

**Response (HR/Admin):**
```json
{
  "applications": [
    {
      "id": "app_123",
      "jobId": "job_123",
      "jobTitle": "Senior Full Stack Developer",
      "applicantId": "user_123",
      "status": "under_review",
      "matchScore": 78,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T14:30:00Z",
      "hrNotes": "Excellent candidate, schedule interview"
    }
  ]
}
```

**Application Status Values:**
- `applied` - Initial submission
- `under_review` - Being reviewed by HR
- `shortlisted` - Selected for interview
- `rejected` - Not selected
- `accepted` - Offer made
- `withdrawn` - Candidate withdrew

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `403` - User doesn't have permission to view these applications

---

## Profile Endpoint

### Get User Profile

**Endpoint:** `GET /profile`

**Authentication:** Required (Bearer token)

**Description:** Get authenticated user's profile information

**Response:**
```json
{
  "user": {
    "id": "user_123",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "job_seeker",
    "company": "Tech Corp",
    "bio": "Experienced Full Stack Developer",
    "profilePicture": "https://example.com/profile.jpg"
  }
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `404` - User not found

---

### Update User Profile

**Endpoint:** `PUT /profile`

**Authentication:** Required (Bearer token)

**Description:** Update user profile information

**Request Body:**
```json
{
  "name": "John Doe",
  "bio": "Experienced Full Stack Developer",
  "company": "Tech Corp"
}
```

**Response:**
```json
{
  "success": true
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Update failed

---

## Health Check

### System Health

**Endpoint:** `GET /health`

**Authentication:** Not required

**Description:** Check system status

**Response:**
```json
{
  "status": "ok"
}
```

**Status Codes:**
- `200` - System operational

---

## Error Handling

All error responses follow this format:

```json
{
  "error": "Descriptive error message"
}
```

### Common Error Codes

| Status | Error | Description |
|--------|-------|-------------|
| 400 | Missing required fields | Check request body |
| 401 | Unauthorized | No valid token provided |
| 403 | Forbidden | User lacks required permissions |
| 404 | Not found | Resource doesn't exist |
| 409 | Conflict | Resource already exists |
| 500 | Server error | Internal server error |

---

## Rate Limiting

Currently no rate limiting is implemented. Production deployment should add:
- 100 requests per minute per IP for public endpoints
- 1000 requests per minute per user for authenticated endpoints

---

## Pagination

Paginated endpoints support:
- `page`: Page number (1-indexed)
- `limit`: Items per page (max 100)

Example:
```
GET /jobs/list?page=2&limit=20
```

---

## Example Workflows

### Complete Job Application Flow

1. **User Registration**
   ```
   POST /auth/register
   ```

2. **Upload Resume**
   ```
   POST /resumes/upload (FormData)
   ```

3. **Get Recommendations**
   ```
   GET /recommendations
   ```

4. **View Job Details**
   ```
   GET /jobs/list
   ```

5. **Apply to Job**
   ```
   POST /jobs/apply
   ```

6. **Check Application Status**
   ```
   GET /applications
   ```

### HR Workflow

1. **Create Job**
   ```
   POST /jobs/create
   ```

2. **View Applications**
   ```
   GET /applications
   ```

3. **Review Candidate Resume**
   - View resume file
   - Check AI match score
   - Review candidate profile

4. **Make Hiring Decision**
   - Update application status
   - Add HR notes
   - Send offer/rejection

---

## Rate Limit Headers

Future implementation will include:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1705323600
```

---

## Webhook Events (Future)

Planned webhook events:
- `application.created` - New application submitted
- `application.status_changed` - Application status updated
- `resume.analyzed` - AI analysis complete
- `job.created` - New job posted
- `job.closed` - Job posting closed

---

## Versioning

Current API version: **v1**

All endpoints are at `/api/*`. Future versions will use `/api/v2/*` with backward compatibility.

---

## Support

For API issues:
1. Check status code and error message
2. Verify authentication token validity
3. Ensure request body is valid JSON
4. Check endpoint documentation for parameter requirements
