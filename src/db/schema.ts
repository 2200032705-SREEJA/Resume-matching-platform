import { pgTable, text, varchar, integer, timestamp, boolean, decimal, json } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Users table
export const users = pgTable("users", {
  id: text("id").primaryKey().notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  password: text("password").notNull(),
  role: varchar("role", { length: 50 }).notNull().default("job_seeker"), // admin, hr, job_seeker
  profilePicture: text("profile_picture"),
  company: varchar("company", { length: 255 }),
  bio: text("bio"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  isActive: boolean("is_active").default(true).notNull(),
});

// Resumes table
export const resumes = pgTable("resumes", {
  id: text("id").primaryKey().notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 255 }).notNull(),
  fileUrl: text("file_url").notNull(),
  fileName: varchar("file_name", { length: 255 }).notNull(),
  fileSize: integer("file_size").notNull(),
  mimeType: varchar("mime_type", { length: 100 }).notNull(),
  
  // AI Analysis Results
  parsedContent: text("parsed_content"), // JSON string of parsed resume
  extractedSkills: text("extracted_skills"), // JSON array
  extractedExperience: text("extracted_experience"), // JSON array
  extractedEducation: text("extracted_education"), // JSON array
  
  // Resume Scoring
  overallScore: integer("overall_score"), // 0-100
  scoringDetails: text("scoring_details"), // JSON object with detailed scores
  improvements: text("improvements"), // JSON array of suggestions
  
  // Metadata
  isPrimary: boolean("is_primary").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  analysisStatus: varchar("analysis_status", { length: 50 }).default("pending").notNull(), // pending, processing, completed, failed
  lastAnalyzedAt: timestamp("last_analyzed_at"),
});

// Jobs table
export const jobs = pgTable("jobs", {
  id: text("id").primaryKey().notNull(),
  createdBy: text("created_by")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  company: varchar("company", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }),
  jobType: varchar("job_type", { length: 50 }), // full-time, part-time, contract, remote
  salaryMin: decimal("salary_min", { precision: 10, scale: 2 }),
  salaryMax: decimal("salary_max", { precision: 10, scale: 2 }),
  
  // Requirements
  requiredSkills: text("required_skills"), // JSON array
  preferredSkills: text("preferred_skills"), // JSON array
  experienceYearsRequired: integer("experience_years_required"),
  educationLevel: varchar("education_level", { length: 100 }),
  
  // Additional info
  benefits: text("benefits"), // JSON array
  tags: text("tags"), // JSON array
  
  // Status
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deadline: timestamp("deadline"),
});

// Job Applications table
export const jobApplications = pgTable("job_applications", {
  id: text("id").primaryKey().notNull(),
  jobId: text("job_id")
    .notNull()
    .references(() => jobs.id, { onDelete: "cascade" }),
  applicantId: text("applicant_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  resumeId: text("resume_id")
    .notNull()
    .references(() => resumes.id, { onDelete: "cascade" }),
  
  // AI Match Analysis
  matchScore: integer("match_score"), // 0-100
  matchDetails: text("match_details"), // JSON with skill matches, experience, etc.
  aiRecommendation: text("ai_recommendation"), // Short text recommendation
  
  // Application Status
  status: varchar("status", { length: 50 }).default("applied").notNull(), // applied, under_review, shortlisted, rejected, accepted, withdrawn
  
  // HR Feedback
  hrNotes: text("hr_notes"),
  reviewedBy: text("reviewed_by").references(() => users.id, { onDelete: "set null" }),
  reviewedAt: timestamp("reviewed_at"),
  
  // Timestamps
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// AI Analysis History (for tracking AI processing)
export const aiAnalysisHistory = pgTable("ai_analysis_history", {
  id: text("id").primaryKey().notNull(),
  resumeId: text("resume_id").references(() => resumes.id, { onDelete: "cascade" }),
  jobId: text("job_id").references(() => jobs.id, { onDelete: "cascade" }),
  analysisType: varchar("analysis_type", { length: 50 }).notNull(), // resume_analysis, job_matching
  prompt: text("prompt").notNull(),
  response: text("response").notNull(),
  processingTimeMs: integer("processing_time_ms"),
  model: varchar("model", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Notifications table
export const notifications = pgTable("notifications", {
  id: text("id").primaryKey().notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  type: varchar("type", { length: 50 }).notNull(), // application_status, job_recommendation, message
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  relatedId: text("related_id"), // job_id or application_id
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many, one }) => ({
  resumes: many(resumes),
  createdJobs: many(jobs, { relationName: "createdJobs" }),
  applications: many(jobApplications, { relationName: "applicantApplications" }),
  reviewedApplications: many(jobApplications, { relationName: "reviewedApplications" }),
  notifications: many(notifications),
}));

export const resumesRelations = relations(resumes, ({ one, many }) => ({
  user: one(users, { fields: [resumes.userId], references: [users.id] }),
  applications: many(jobApplications),
  analysisHistory: many(aiAnalysisHistory),
}));

export const jobsRelations = relations(jobs, ({ one, many }) => ({
  creator: one(users, {
    fields: [jobs.createdBy],
    references: [users.id],
    relationName: "createdJobs",
  }),
  applications: many(jobApplications),
  analysisHistory: many(aiAnalysisHistory),
}));

export const jobApplicationsRelations = relations(jobApplications, ({ one }) => ({
  job: one(jobs, { fields: [jobApplications.jobId], references: [jobs.id] }),
  applicant: one(users, {
    fields: [jobApplications.applicantId],
    references: [users.id],
    relationName: "applicantApplications",
  }),
  resume: one(resumes, { fields: [jobApplications.resumeId], references: [resumes.id] }),
  reviewedByUser: one(users, {
    fields: [jobApplications.reviewedBy],
    references: [users.id],
    relationName: "reviewedApplications",
  }),
}));

export const aiAnalysisHistoryRelations = relations(aiAnalysisHistory, ({ one }) => ({
  resume: one(resumes, { fields: [aiAnalysisHistory.resumeId], references: [resumes.id] }),
  job: one(jobs, { fields: [aiAnalysisHistory.jobId], references: [jobs.id] }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, { fields: [notifications.userId], references: [users.id] }),
}));
