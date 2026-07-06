"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      router.push("/login");
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== "admin") {
      router.push("/dashboard/job-seeker");
      return;
    }

    setUser(parsedUser);
  }, [router]);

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
          <div className="text-2xl font-bold text-blue-600">ResumeAI Admin</div>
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
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-blue-100">
            Manage platform users, monitor system usage, and enforce security policies
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-200">
          {[
            { id: "overview", label: "Overview" },
            { id: "users", label: "User Management" },
            { id: "system", label: "System Status" },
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
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: "Total Users", value: "0", icon: "👥" },
              { label: "Active Jobs", value: "0", icon: "💼" },
              { label: "Applications", value: "0", icon: "📝" },
              { label: "Platform Health", value: "100%", icon: "✅" },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Users Tab */}
        {tab === "users" && (
          <div className="bg-white rounded-lg p-8 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold mb-6">User Management</h2>
            <div className="text-center py-12 text-slate-600">
              User management features coming soon
            </div>
          </div>
        )}

        {/* System Tab */}
        {tab === "system" && (
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Database",
                status: "Connected",
                statusColor: "text-green-600",
                details: "PostgreSQL 15.x",
              },
              {
                title: "AI Engine",
                status: "Ready",
                statusColor: "text-green-600",
                details: "Ollama Mistral",
              },
              {
                title: "API Server",
                status: "Running",
                statusColor: "text-green-600",
                details: "Next.js 16.2.6",
              },
              {
                title: "Storage",
                status: "Available",
                statusColor: "text-green-600",
                details: "85% capacity",
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <span className={`font-semibold ${item.statusColor}`}>{item.status}</span>
                </div>
                <p className="text-slate-600">{item.details}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
