"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HRDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [tab, setTab] = useState("applications");
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: "",
    description: "",
    company: "",
    location: "",
    jobType: "full-time",
    salaryMin: "",
    salaryMax: "",
    requiredSkills: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      router.push("/login");
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== "hr" && parsedUser.role !== "admin") {
      router.push("/dashboard/job-seeker");
      return;
    }

    setUser(parsedUser);
    fetchApplications(token);
  }, [router]);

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

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return;

    const requiredSkills = jobForm.requiredSkills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/jobs/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...jobForm,
          requiredSkills,
          salaryMin: jobForm.salaryMin ? parseFloat(jobForm.salaryMin) : null,
          salaryMax: jobForm.salaryMax ? parseFloat(jobForm.salaryMax) : null,
        }),
      });

      if (res.ok) {
        setJobForm({
          title: "",
          description: "",
          company: "",
          location: "",
          jobType: "full-time",
          salaryMin: "",
          salaryMax: "",
          requiredSkills: "",
        });
        setShowCreateJob(false);
        alert("Job posted successfully!");
      } else {
        alert("Failed to create job");
      }
    } catch (error) {
      console.error("Error creating job:", error);
      alert("Error creating job");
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
          <div className="text-2xl font-bold text-blue-600">ResumeAI HR</div>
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
          <h1 className="text-3xl font-bold mb-2">HR Dashboard</h1>
          <p className="text-blue-100">
            Manage job postings and review candidate applications with AI insights
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-200">
          {[
            { id: "applications", label: "Applications & Candidates" },
            { id: "jobs", label: "Job Postings" },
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

        {/* Applications Tab */}
        {tab === "applications" && (
          <div className="grid gap-4">
            {applications.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
                No applications yet
              </div>
            ) : (
              applications.map((app) => (
                <div key={app.id} className="bg-white rounded-lg p-6 border border-slate-200 hover:border-blue-300 transition">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Job: {app.jobTitle}</h3>
                      <p className="text-slate-600 text-sm">Application ID: {app.id}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      app.status === "accepted" ? "bg-green-100 text-green-700" :
                      app.status === "rejected" ? "bg-red-100 text-red-700" :
                      app.status === "shortlisted" ? "bg-blue-100 text-blue-700" :
                      "bg-yellow-100 text-yellow-700"
                    }`}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </div>

                  {app.matchScore !== undefined && (
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-slate-700">AI Match Score</span>
                        <span className="text-sm font-bold text-blue-600">{app.matchScore}%</span>
                      </div>
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${app.matchScore}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm font-semibold">
                      Accept
                    </button>
                    <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm font-semibold">
                      Reject
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-semibold">
                      View Resume
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Jobs Tab */}
        {tab === "jobs" && (
          <div>
            <button
              onClick={() => setShowCreateJob(!showCreateJob)}
              className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              {showCreateJob ? "Cancel" : "Post New Job"}
            </button>

            {showCreateJob && (
              <div className="bg-white rounded-lg p-8 border border-slate-200 mb-8">
                <h2 className="text-2xl font-bold mb-6">Create Job Posting</h2>
                <form onSubmit={handleCreateJob} className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Job Title</label>
                    <input
                      type="text"
                      value={jobForm.title}
                      onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Company</label>
                    <input
                      type="text"
                      value={jobForm.company}
                      onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Location</label>
                    <input
                      type="text"
                      value={jobForm.location}
                      onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Job Type</label>
                    <select
                      value={jobForm.jobType}
                      onChange={(e) => setJobForm({ ...jobForm, jobType: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option>full-time</option>
                      <option>part-time</option>
                      <option>contract</option>
                      <option>remote</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Salary Min</label>
                    <input
                      type="number"
                      value={jobForm.salaryMin}
                      onChange={(e) => setJobForm({ ...jobForm, salaryMin: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Salary Max</label>
                    <input
                      type="number"
                      value={jobForm.salaryMax}
                      onChange={(e) => setJobForm({ ...jobForm, salaryMax: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold mb-2">Required Skills (comma-separated)</label>
                    <input
                      type="text"
                      value={jobForm.requiredSkills}
                      onChange={(e) => setJobForm({ ...jobForm, requiredSkills: e.target.value })}
                      placeholder="React, Node.js, PostgreSQL"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold mb-2">Job Description</label>
                    <textarea
                      value={jobForm.description}
                      onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    ></textarea>
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                    >
                      Post Job
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
              <p className="text-slate-600">No jobs posted yet. Create your first job posting above.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
