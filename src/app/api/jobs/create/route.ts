import { db } from "@/db";
import { jobs } from "@/db/schema";
import { generateId, verifyToken } from "@/lib/auth";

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

    // Check if user is HR or Admin
    if (payload.role !== "hr" && payload.role !== "admin") {
      return Response.json({ error: "Only HR and Admin can create jobs" }, { status: 403 });
    }

    const body = await request.json();
    const {
      title,
      description,
      company,
      location,
      jobType,
      salaryMin,
      salaryMax,
      requiredSkills,
      preferredSkills,
      experienceYearsRequired,
      educationLevel,
      benefits,
      deadline,
    } = body;

    if (!title || !description || !company) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const jobId = generateId();
    const newJob = {
      id: jobId,
      createdBy: payload.userId as string,
      title,
      description,
      company,
      location: location || null,
      jobType: jobType || null,
      salaryMin: salaryMin || null,
      salaryMax: salaryMax || null,
      requiredSkills: JSON.stringify(requiredSkills || []),
      preferredSkills: JSON.stringify(preferredSkills || []),
      experienceYearsRequired: experienceYearsRequired || null,
      educationLevel: educationLevel || null,
      benefits: JSON.stringify(benefits || []),
      tags: JSON.stringify([]),
      deadline: deadline ? new Date(deadline) : null,
    };

    await db.insert(jobs).values(newJob);

    return Response.json({
      success: true,
      job: newJob,
    });
  } catch (error) {
    console.error("Job creation error:", error);
    return Response.json({ error: "Job creation failed" }, { status: 500 });
  }
}
