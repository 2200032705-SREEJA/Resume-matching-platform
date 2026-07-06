"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function JobSeekerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("overview");

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(userData));
    fetchRecommendations(token);
    fetchApplications(token);
  }, [router]);

  const fetchRecommendations = async (token: string) => {
    try {
      const res = await fetch("/api/recommendations", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setRecommendations(data.recommendations || []);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async (token: string) => {
    try {
      const res = await fetch("/api/applications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setApplications(data.applications || []);
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };
  const handleResumeUpload = async () => {
  if (!selectedFile) {
    setUploadMessage("Please select a file first.");
    return;
  }

  try {
    setUploading(true);
    setUploadMessage("");

    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("title", selectedFile.name);

    const res = await fetch("/api/resumes/upload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Upload failed");
    }

    setUploadMessage("✅ Resume uploaded successfully!");
  } catch (err: any) {
    setUploadMessage("❌ " + err.message);
  } finally {
    setUploading(false);
  }
};
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">ResumeAI</div>
          <div className="flex items-center gap-4">
            <span className="text-slate-600">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-slate-600 hover:text-slate-900"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}! 👋</h1>
          <p className="text-blue-100">
            Your AI-powered job matching platform is ready. Upload your resume to get started.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-200">
          {[
            { id: "overview", label: "Overview" },
            { id: "resume", label: "Resume & Analysis" },
            { id: "recommendations", label: "Job Recommendations" },
            { id: "applications", label: "My Applications" },
          ].map((tab_item) => (
            <button
              key={tab_item.id}
              onClick={() => setTab(tab_item.id)}
              className={`px-4 py-3 font-semibold border-b-2 transition ${
                tab === tab_item.id
                  ? "text-blue-600 border-blue-600"
                  : "text-slate-600 border-transparent hover:text-slate-900"
              }`}
            >
              {tab_item.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {tab === "overview" && (
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { label: "Resumes Uploaded", value: "0", icon: "📄" },
              { label: "Job Recommendations", value: recommendations.length, icon: "🎯" },
              { label: "Applications Sent", value: applications.length, icon: "✉️" },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Resume Tab */}
        {tab === "resume" && (
          <div className="bg-white rounded-lg p-8 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Resume & Analysis</h2>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-12 text-center">
              <div className="text-5xl mb-4">📄</div>
              <h3 className="text-lg font-semibold mb-2">Upload Your Resume</h3>
              <p className="text-slate-600 mb-6">
                Upload a PDF or Word document for AI analysis
              </p>
              <input
  type="file"
  accept=".pdf,.doc,.docx"
  onChange={(e) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
      setUploadMessage("");
    }
  }}
  className="mb-4 block w-full border rounded-lg p-3"
/>

{selectedFile && (
  <p className="mb-4 text-green-600 font-medium">
    Selected: {selectedFile.name}
  </p>
)}

<button
  onClick={handleResumeUpload}
  disabled={!selectedFile || uploading}
  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
>
  {uploading ? "Uploading..." : "Upload Resume"}
</button>

{uploadMessage && (
  <p className="mt-4 font-medium">
    {uploadMessage}
  </p>
)}
            </div>
          </div>
        )}

        {/* Recommendations Tab */}
        {tab === "recommendations" && (
          <div className="grid gap-4">
            {loading ? (
              <div className="text-center py-12">Loading recommendations...</div>
            ) : recommendations.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
                Upload your resume to see personalized job recommendations
              </div>
            ) : (
              recommendations.map((job) => (
                <div key={job.jobId} className="bg-white rounded-lg p-6 border border-slate-200 hover:border-blue-300 transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
                      <p className="text-slate-600">{job.company}</p>
                    </div>
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-100">
                      <span className="text-2xl font-bold text-blue-600">{job.matchScore}%</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 mb-4">
                    📍 {job.location || "Remote"} • {job.jobType || "Full-time"}
                  </p>
                  {job.salaryMin && (
                    <p className="text-sm text-slate-600 mb-4">
                      💰 ${job.salaryMin.toLocaleString()} - ${job.salaryMax?.toLocaleString()}
                    </p>
                  )}
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                    Apply Now
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Applications Tab */}
        {tab === "applications" && (
          <div className="grid gap-4">
            {applications.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
                You haven't applied to any jobs yet
              </div>
            ) : (
              applications.map((app) => (
                <div key={app.id} className="bg-white rounded-lg p-6 border border-slate-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{app.jobTitle}</h3>
                      <p className="text-slate-600">{app.company}</p>
                      <p className="text-sm text-slate-500 mt-2">
                        Applied on {new Date(app.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      app.status === "accepted" ? "bg-green-100 text-green-700" :
                      app.status === "rejected" ? "bg-red-100 text-red-700" :
                      app.status === "shortlisted" ? "bg-blue-100 text-blue-700" :
                      "bg-slate-100 text-slate-700"
                    }`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </div>
                  {app.matchScore && (
                    <div className="mt-4 flex items-center gap-2">
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${app.matchScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{app.matchScore}%</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
