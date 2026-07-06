import { db } from "@/db";
import { resumes } from "@/db/schema";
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

    const formData = await request.formData();
    const file = formData.get("file") as File;
    const title = formData.get("title") as string;

    if (!file) {
      return Response.json({ error: "File required" }, { status: 400 });
    }

    if (!title) {
      return Response.json({ error: "Title required" }, { status: 400 });
    }

    // Validate file type
    const validTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!validTypes.includes(file.type)) {
      return Response.json({ error: "Invalid file type. Only PDF and DOC/DOCX allowed." }, { status: 400 });
    }

    // In production, upload to S3 or similar storage
    // For now, create a mock URL
    const resumeId = generateId();
    const fileUrl = `/uploads/${resumeId}/${file.name}`;

    const newResume = {
      id: resumeId,
      userId: payload.userId as string,
      title,
      fileUrl,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type,
      isPrimary: true,
      analysisStatus: "pending" as const,
    };

    await db.insert(resumes).values(newResume);

    return Response.json({
      success: true,
      resume: newResume,
    });
  } catch (error) {
    console.error("Resume upload error:", error);
    return Response.json({ error: "Upload failed" }, { status: 500 });
  }
}
