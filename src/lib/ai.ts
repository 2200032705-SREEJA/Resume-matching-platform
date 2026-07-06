// AI Integration with Ollama
// This module handles communication with local Ollama instance

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "mistral";

interface OllamaResponse {
  response: string;
  done: boolean;
}

export async function callOllama(prompt: string): Promise<string> {
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        prompt: prompt,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.statusText}`);
    }

    const data: OllamaResponse = await response.json();
    return data.response;
  } catch (error) {
    console.error("Ollama API error:", error);
    throw error;
  }
}

export async function analyzeResume(resumeText: string): Promise<{
  skills: string[];
  experience: Array<{ title: string; company: string; duration: string }>;
  education: Array<{ degree: string; institution: string; year: string }>;
  summary: string;
  score: number;
}> {
  const prompt = `Analyze this resume and extract the following information in JSON format:
- skills (array of skill strings)
- experience (array of objects with title, company, duration)
- education (array of objects with degree, institution, year)
- summary (brief summary of candidate)
- score (resume quality score 0-100)

Resume:
${resumeText}

Return ONLY valid JSON, no other text.`;

  const response = await callOllama(prompt);
  
  try {
    // Extract JSON from response (in case there's extra text)
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return JSON.parse(response);
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    return {
      skills: [],
      experience: [],
      education: [],
      summary: response,
      score: 0,
    };
  }
}

export async function matchJobToResume(
  jobDescription: string,
  resumeText: string
): Promise<{
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendation: string;
}> {
  const prompt = `Compare this job posting with a resume and provide a match analysis in JSON format:
- matchScore (0-100)
- matchedSkills (array of skills that match)
- missingSkills (array of required skills not found)
- recommendation (brief hiring recommendation)

Job Description:
${jobDescription}

Resume:
${resumeText}

Return ONLY valid JSON, no other text.`;

  const response = await callOllama(prompt);
  
  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return JSON.parse(response);
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    return {
      matchScore: 0,
      matchedSkills: [],
      missingSkills: [],
      recommendation: response,
    };
  }
}

export async function generateResumeFeedback(resumeText: string): Promise<{
  designIssues: string[];
  contentIssues: string[];
  formattingIssues: string[];
  keywordSuggestions: string[];
  overallFeedback: string;
}> {
  const prompt = `Analyze this resume and provide constructive feedback in JSON format:
- designIssues (array of visual/design problems)
- contentIssues (array of content improvement suggestions)
- formattingIssues (array of formatting problems)
- keywordSuggestions (array of keywords to add for ATS)
- overallFeedback (general feedback)

Resume:
${resumeText}

Return ONLY valid JSON, no other text.`;

  const response = await callOllama(prompt);
  
  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return JSON.parse(response);
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    return {
      designIssues: [],
      contentIssues: [],
      formattingIssues: [],
      keywordSuggestions: [],
      overallFeedback: response,
    };
  }
}
