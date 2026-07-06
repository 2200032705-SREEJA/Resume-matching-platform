"use client";

import { useState } from "react";
import Link from "next/link";

export default function LandingPage() {
  const [email, setEmail] = useState("");

  const handleDemo = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle demo request
  };

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">ResumeAI</div>
          <div className="flex gap-4">
            <Link href="/login" className="px-4 py-2 text-slate-600 hover:text-slate-900">
              Login
            </Link>
            <Link href="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-1 relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            AI-Powered Resume Analysis & Job Matching
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Connect talent with opportunity. Leverage cutting-edge AI to optimize resumes,
            analyze candidates, and match the perfect job in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/register?role=job_seeker"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              For Job Seekers
            </Link>
            <Link
              href="/register?role=hr"
              className="px-8 py-3 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 font-semibold"
            >
              For HR Professionals
            </Link>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {[
              {
                icon: "📄",
                title: "Smart Resume Analysis",
                desc: "AI-powered parsing extracts skills, experience, and education automatically",
              },
              {
                icon: "🎯",
                title: "Job Matching Engine",
                desc: "Get personalized job recommendations with compatibility scores",
              },
              {
                icon: "🔐",
                title: "Private & Secure",
                desc: "100% local AI processing. Your data never leaves your hands",
              },
              {
                icon: "⚡",
                title: "Instant Feedback",
                desc: "Get actionable improvement suggestions for your resume",
              },
              {
                icon: "🤝",
                title: "Seamless Applications",
                desc: "Apply to jobs with one click using your AI-analyzed resume",
              },
              {
                icon: "👥",
                title: "HR Dashboard",
                desc: "Review and manage candidates with AI-powered insights",
              },
            ].map((feature, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-lg transition">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of job seekers finding their dream jobs with AI assistance.
          </p>
          <Link
            href="/register"
            className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-slate-100 font-semibold"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2024 ResumeAI. All rights reserved. Powered by Ollama AI.</p>
        </div>
      </footer>
    </>
  );
}
