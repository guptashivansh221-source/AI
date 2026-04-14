import { useState } from "react";
import axios from "axios";
import UploadSection from "./components/UploadSection";
import ResultsDashboard from "./components/ResultsDashboard";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async ({ jobDescription }) => {
    setIsLoading(true);
    setError(null);
    setResults(null);

    const formData = new FormData();
    formData.append("job_description", jobDescription);

    try {
      const response = await axios.post(`${API_BASE}/api/analyze`, formData, {
        timeout: 60000,
      });
      setResults(response.data);
    } catch (err) {
      const detail =
        err.response?.data?.detail ||
        err.message ||
        "An unexpected error occurred. Please try again.";
      setError(detail);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/30
                          text-violet-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Powered by Google Gemini AI
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">
            AI Job Description Analyzer
          </h1>
          <p className="text-slate-400 text-base max-w-xl mx-auto">
            Paste any job description to instantly extract key requirements, must-have skills,
            ATS keywords, and actionable tips for applicants.
          </p>
        </header>

        <div className="bg-slate-900/80 backdrop-blur border border-slate-700/50 rounded-3xl p-8 shadow-2xl">
          {error && (
            <div className="mb-6 flex gap-3 bg-red-500/10 border border-red-500/30 text-red-300
                            text-sm rounded-xl px-4 py-3">
              <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {isLoading && (
            <div className="space-y-4 animate-pulse">
              <div className="h-5 w-1/3 bg-slate-700 rounded-lg" />
              <div className="h-32 bg-slate-800 rounded-2xl" />
              <div className="grid grid-cols-3 gap-4">
                <div className="h-48 bg-slate-800 rounded-2xl" />
                <div className="h-48 bg-slate-800 rounded-2xl" />
                <div className="h-48 bg-slate-800 rounded-2xl" />
              </div>
              <p className="text-center text-slate-500 text-sm">
                🤖 The AI is analyzing the job description. This may take 10–20 seconds...
              </p>
            </div>
          )}

          {!isLoading && results && (
            <ResultsDashboard results={results} onReset={handleReset} />
          )}

          {!isLoading && !results && (
            <UploadSection onSubmit={handleAnalyze} isLoading={isLoading} />
          )}
        </div>

        <p className="text-center text-slate-600 text-xs mt-8">
          No data is stored. Analysis runs in-memory and is discarded immediately.
        </p>
      </div>
    </div>
  );
}
