import { db } from "@/db";
import { jobApplications, jobs, resumes } from "@/db/schema";
import { verifyToken } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function GET(request: Request) {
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

    const userId = payload.userId as string;

    // Get applications based on role
    let applications;

    if (payload.role === "job_seeker") {
      // Get user's own applications
      applications = await db
        .select({
          id: jobApplications.id,
          jobId: jobApplications.jobId,
          jobTitle: jobs.title,
          company: jobs.company,
          location: jobs.location,
          status: jobApplications.status,
          matchScore: jobApplications.matchScore,
          createdAt: jobApplications.createdAt,
          updatedAt: jobApplications.updatedAt,
        })
        .from(jobApplications)
        .innerJoin(jobs, eq(jobApplications.jobId, jobs.id))
        .where(eq(jobApplications.applicantId, userId));
    } else if (payload.role === "hr" || payload.role === "admin") {
      // Get all applications for jobs created by HR/Admin
      applications = await db
        .select({
          id: jobApplications.id,
          jobId: jobApplications.jobId,
          jobTitle: jobs.title,
          applicantId: jobApplications.applicantId,
          status: jobApplications.status,
          matchScore: jobApplications.matchScore,
          createdAt: jobApplications.createdAt,
          updatedAt: jobApplications.updatedAt,
          hrNotes: jobApplications.hrNotes,
        })
        .from(jobApplications)
        .innerJoin(jobs, eq(jobApplications.jobId, jobs.id))
        .where(eq(jobs.createdBy, userId));
    } else {
      return Response.json({ error: "Unauthorized" }, { status: 403 });
    }

    return Response.json({ applications });
  } catch (error) {
    console.error("Applications error:", error);
    return Response.json({ error: "Failed to get applications" }, { status: 500 });
  }
}
