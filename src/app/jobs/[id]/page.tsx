"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [userResumes, setUserResumes] = useState<any[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState("");
  const [applying, setApplying] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (userData) {
      setUser(JSON.parse(userData));
      if (token) {
        fetchUserResumes(token);
      }
    }
  }, []);

  const fetchUserResumes = async (token: string) => {
    try {
      const res = await fetch("/api/resumes/list", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUserResumes(data.resumes || []);
      if (data.resumes?.[0]) {
        setSelectedResumeId(data.resumes[0].id);
      }
    } catch (error) {
      console.error("Error fetching resumes:", error);
    }
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      router.push("/login");
      return;
    }

    if (!selectedResumeId) {
      alert("Please select a resume");
      return;
    }

    setApplying(true);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("/api/jobs/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          jobId: params.id,
          resumeId: selectedResumeId,
        }),
      });

      if (res.ok) {
        alert("Applied successfully!");
        setShowApplyForm(false);
        router.push("/dashboard/job-seeker");
      } else {
        const data = await res.json();
        alert(data.error || "Failed to apply");
      }
    } catch (error) {
      console.error("Error applying:", error);
      alert("Error applying to job");
    } finally {
      setApplying(false);
    }
  };

  // Mock fetch job details
  useEffect(() => {
    // In production, fetch from API
    const mockJob = {
      id: params.id,
      title: "Senior Full Stack Developer",
      company: "Tech Corp",
      location: "San Francisco, CA",
      jobType: "full-time",
      description: `We're looking for an experienced Full Stack Developer to join our growing team.

Requirements:
- 5+ years of software development experience
- Strong knowledge of React and Node.js
- Experience with PostgreSQL and MongoDB
- Familiarity with Docker and Kubernetes
- Experience with AWS or similar cloud platforms

Nice to have:
- Experience with GraphQL
- Experience with microservices architecture
- Open source contributions`,
      salaryMin: 120000,
      salaryMax: 160000,
      requiredSkills: JSON.stringify(["React", "Node.js", "PostgreSQL", "Docker"]),
    };
    setJob(mockJob);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Job not found</h1>
          <Link href="/jobs" className="text-blue-600 hover:underline">
            Back to jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            ResumeAI
          </Link>
          <Link href="/jobs" className="text-slate-600 hover:text-slate-900">
            ← Back to jobs
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 border border-slate-200">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{job.title}</h1>
            <p className="text-xl text-slate-600">{job.company}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-slate-600">Location</p>
              <p className="text-lg font-semibold">{job.location || "Remote"}</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-slate-600">Job Type</p>
              <p className="text-lg font-semibold">{job.jobType || "Full-time"}</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-slate-600">Salary Range</p>
              <p className="text-lg font-semibold">
                ${job.salaryMin?.toLocaleString()} - ${job.salaryMax?.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">About this role</h2>
            <div className="prose prose-slate max-w-none whitespace-pre-line text-slate-700">
              {job.description}
            </div>
          </div>

          {job.requiredSkills && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {JSON.parse(job.requiredSkills || "[]").map((skill: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-semibold text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-slate-200 pt-8">
            {!user ? (
              <Link
                href="/register?role=job_seeker"
                className="block w-full text-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
              >
                Sign up to apply
              </Link>
            ) : (
              <>
                {!showApplyForm ? (
                  <button
                    onClick={() => setShowApplyForm(true)}
                    className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                  >
                    Apply Now
                  </button>
                ) : (
                  <form onSubmit={handleApply} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Select Resume
                      </label>
                      {userResumes.length === 0 ? (
                        <p className="text-slate-600 mb-4">
                          You need to upload a resume first.{" "}
                          <Link href="/dashboard/job-seeker" className="text-blue-600 hover:underline">
                            Upload now
                          </Link>
                        </p>
                      ) : (
                        <select
                          value={selectedResumeId}
                          onChange={(e) => setSelectedResumeId(e.target.value)}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          {userResumes.map((resume) => (
                            <option key={resume.id} value={resume.id}>
                              {resume.title} ({resume.fileName})
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <div className="flex gap-4">
                      <button
                        type="submit"
                        disabled={applying || userResumes.length === 0}
                        className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:opacity-50"
                      >
                        {applying ? "Applying..." : "Submit Application"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowApplyForm(false)}
                        className="px-6 py-3 border border-slate-300 rounded-lg hover:bg-slate-50 font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
