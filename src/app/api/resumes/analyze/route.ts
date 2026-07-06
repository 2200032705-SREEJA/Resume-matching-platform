import { db } from "@/db";
import { resumes, aiAnalysisHistory } from "@/db/schema";
import { eq } from "drizzle-orm";
import { analyzeResume, generateResumeFeedback } from "@/lib/ai";
import { generateId } from "@/lib/auth";
import { verifyToken } from "@/lib/auth";

// Mock resume text extraction - in production, use pdfparse or similar
async function extractResumeText(fileUrl: string): Promise<string> {
  // For now, return mock data
  // In production, download and parse PDF/DOC files
  return `
    John Doe
    Software Engineer
    
    Experience:
    - Senior Developer at Tech Corp (2020-2024)
    - Full Stack Developer at StartUp Inc (2018-2020)
    - Junior Developer at Code Studio (2016-2018)
    
    Skills:
    - JavaScript, TypeScript, React, Node.js
    - PostgreSQL, MongoDB
    - AWS, Docker, Kubernetes
    - REST APIs, GraphQL
    
    Education:
    - BS Computer Science, State University (2016)
    
    Certifications:
    - AWS Solutions Architect Associate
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
    const { resumeId } = body;

    if (!resumeId) {
      return Response.json({ error: "Resume ID required" }, { status: 400 });
    }

    // Get resume
    const resumeResult = await db.select().from(resumes).where(eq(resumes.id, resumeId));
    if (resumeResult.length === 0) {
      return Response.json({ error: "Resume not found" }, { status: 404 });
    }

    const resume = resumeResult[0];

    // Update status to processing
    await db.update(resumes).set({ analysisStatus: "processing" }).where(eq(resumes.id, resumeId));

    // Extract text from resume
    const resumeText = await extractResumeText(resume.fileUrl);

    // Analyze resume using AI
    const analysisResult = await analyzeResume(resumeText);
    const feedbackResult = await generateResumeFeedback(resumeText);

    // Calculate overall score
    const overallScore = analysisResult.score || 75;

    // Prepare improvements
    const improvements = [
      ...feedbackResult.designIssues.map((issue) => ({ type: "design", suggestion: issue })),
      ...feedbackResult.contentIssues.map((issue) => ({ type: "content", suggestion: issue })),
      ...feedbackResult.formattingIssues.map((issue) => ({ type: "formatting", suggestion: issue })),
      {
        type: "keywords",
        suggestion: `Add these keywords for better ATS compatibility: ${feedbackResult.keywordSuggestions.join(", ")}`,
      },
    ];

    // Update resume with analysis results
    await db
      .update(resumes)
      .set({
        extractedSkills: JSON.stringify(analysisResult.skills),
        extractedExperience: JSON.stringify(analysisResult.experience),
        extractedEducation: JSON.stringify(analysisResult.education),
        parsedContent: resumeText,
        overallScore,
        improvements: JSON.stringify(improvements),
        scoringDetails: JSON.stringify({
          skills: analysisResult.skills.length * 5,
          experience: analysisResult.experience.length * 10,
          education: analysisResult.education.length * 8,
        }),
        analysisStatus: "completed",
        lastAnalyzedAt: new Date(),
      })
      .where(eq(resumes.id, resumeId));

    // Log analysis to history
    const historyId = generateId();
    await db.insert(aiAnalysisHistory).values({
      id: historyId,
      resumeId,
      analysisType: "resume_analysis",
      prompt: `Analyze resume`,
      response: JSON.stringify(analysisResult),
      model: "mistral",
    });

    return Response.json({
      success: true,
      analysis: {
        skills: analysisResult.skills,
        experience: analysisResult.experience,
        education: analysisResult.education,
        score: overallScore,
        improvements,
      },
    });
  } catch (error) {
    console.error("Resume analysis error:", error);
    return Response.json({ error: "Analysis failed" }, { status: 500 });
  }
}
