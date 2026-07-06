import { db } from "@/db";
import { jobs } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = (page - 1) * limit;

    // Get all active jobs
    const allJobs = await db
      .select({
        id: jobs.id,
        title: jobs.title,
        company: jobs.company,
        location: jobs.location,
        jobType: jobs.jobType,
        description: jobs.description,
        salaryMin: jobs.salaryMin,
        salaryMax: jobs.salaryMax,
        requiredSkills: jobs.requiredSkills,
        createdAt: jobs.createdAt,
      })
      .from(jobs)
      .where(eq(jobs.isActive, true))
      .limit(limit)
      .offset(offset);

    return Response.json({
      jobs: allJobs,
      page,
      limit,
      total: allJobs.length,
    });
  } catch (error) {
    console.error("Jobs list error:", error);
    return Response.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}
