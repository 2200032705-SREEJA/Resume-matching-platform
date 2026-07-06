import { db } from "@/db";
import { jobApplications, jobs, resumes } from "@/db/schema";
import { generateId, verifyToken } from "@/lib/auth";
import { matchJobToResume } from "@/lib/ai";
import { eq, and } from "drizzle-orm";

async function extractResumeText(fileUrl: string): Promise<string> {
  return `Mock resume text for matching`;
}

async function extractJobDescription(jobId: string): Promise<string> {
  const result = await db.select().from(jobs).where(eq(jobs.id, jobId));
  if (result.length === 0) return "";
  
  const job = result[0];
  return `
    Title: ${job.title}
    Company: ${job.company}
    Location: ${job.location || "Remote"}
    Job Type: ${job.jobType || "Full-time"}
    
    Description:
    ${job.description}
    
    Required Skills: ${job.requiredSkills}
    Preferred Skills: ${job.preferredSkills}
    Years of Experience: ${job.experienceYearsRequired || "Not specified"}
  `;
}

export async function POST(request: Request) {
  try {
    // Verify auth
    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.replace("Bearer ", "");
    const payload = await verifyToken(token);
    if (!payload || !payload.userId) {
      return Response.json({ error: "Invalid token" }, { status: 401 });
    }

    const body = await request.json();
    const { jobId, resumeId } = body;

    if (!jobId || !resumeId) {
      return Response.json({ error: "Job ID and Resume ID required" }, { status: 400 });
    }

    // Check if job exists
    const jobResult = await db.select().from(jobs).where(eq(jobs.id, jobId));
    if (jobResult.length === 0) {
      return Response.json({ error: "Job not found" }, { status: 404 });
    }

    // Check if resume exists and belongs to user
    const resumeResult = await db.select().from(resumes).where(eq(resumes.id, resumeId));
    if (resumeResult.length === 0) {
      return Response.json({ error: "Resume not found" }, { status: 404 });
    }

    if (resumeResult[0].userId !== payload.userId) {
      return Response.json({ error: "Resume does not belong to user" }, { status: 403 });
    }

    // Check if already applied
    const existingApp = await db
      .select()
      .from(jobApplications)
      .where(
        and(
          eq(jobApplications.jobId, jobId),
          eq(jobApplications.applicantId, payload.userId as string)
        )
      );

    if (existingApp.length > 0) {
      return Response.json({ error: "Already applied to this job" }, { status: 409 });
    }

    // Get job and resume text for matching
    const jobDesc = await extractJobDescription(jobId);
    const resumeText = await extractResumeText(resumeResult[0].fileUrl);

    // AI Match analysis
    let matchScore = 75;
    let matchDetails = {};
    let aiRecommendation = "Good candidate";

    try {
      const matchResult = await matchJobToResume(jobDesc, resumeText);
      matchScore = matchResult.matchScore;
      matchDetails = {
        matchedSkills: matchResult.matchedSkills,
        missingSkills: matchResult.missingSkills,
      };
      aiRecommendation = matchResult.recommendation;
    } catch (error) {
      console.error("AI matching failed:", error);
    }

    // Create application
    const applicationId = generateId();
    const newApplication = {
      id: applicationId,
      jobId,
      applicantId: payload.userId as string,
      resumeId,
      matchScore,
      matchDetails: JSON.stringify(matchDetails),
      aiRecommendation,
      status: "applied" as const,
    };

    await db.insert(jobApplications).values(newApplication);

    return Response.json({
      success: true,
      application: newApplication,
    });
  } catch (error) {
    console.error("Job application error:", error);
    return Response.json({ error: "Application failed" }, { status: 500 });
  }
}
