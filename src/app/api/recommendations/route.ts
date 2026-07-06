import { db } from "@/db";
import { jobs, resumes } from "@/db/schema";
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

    // Get user's primary resume
    const userResumes = await db
      .select()
      .from(resumes)
      .where(eq(resumes.userId, payload.userId as string));

    if (userResumes.length === 0) {
      return Response.json({ recommendations: [] });
    }

    // Get all active jobs
    const allJobs = await db.select().from(jobs);

    // Score jobs based on skills match (simplified)
    const recommendations = allJobs.map((job) => {
      // Simple scoring: match skills and calculate percentage
      const requiredSkills = JSON.parse(job.requiredSkills || "[]");
      const userSkills = JSON.parse(userResumes[0].extractedSkills || "[]");

      const matchCount = requiredSkills.filter((skill: string) =>
        userSkills.some((userSkill: string) =>
          userSkill.toLowerCase().includes(skill.toLowerCase())
        )
      ).length;

      const matchPercentage =
        requiredSkills.length > 0
          ? Math.round((matchCount / requiredSkills.length) * 100)
          : 50;

      return {
        jobId: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        jobType: job.jobType,
        matchScore: matchPercentage,
        salaryMin: job.salaryMin,
        salaryMax: job.salaryMax,
      };
    });

    // Sort by match score
    recommendations.sort((a, b) => b.matchScore - a.matchScore);

    return Response.json({
      recommendations: recommendations.slice(0, 10), // Top 10
    });
  } catch (error) {
    console.error("Recommendations error:", error);
    return Response.json({ error: "Failed to get recommendations" }, { status: 500 });
  }
}
