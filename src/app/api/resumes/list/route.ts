import { db } from "@/db";
import { resumes } from "@/db/schema";
import { eq } from "drizzle-orm";
import { verifyToken } from "@/lib/auth";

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

    // Get user's resumes
    const userResumes = await db
      .select({
        id: resumes.id,
        title: resumes.title,
        fileName: resumes.fileName,
        overallScore: resumes.overallScore,
        isPrimary: resumes.isPrimary,
        analysisStatus: resumes.analysisStatus,
        createdAt: resumes.createdAt,
        lastAnalyzedAt: resumes.lastAnalyzedAt,
      })
      .from(resumes)
      .where(eq(resumes.userId, payload.userId as string));

    return Response.json({ resumes: userResumes });
  } catch (error) {
    console.error("Resumes list error:", error);
    return Response.json({ error: "Failed to fetch resumes" }, { status: 500 });
  }
}
