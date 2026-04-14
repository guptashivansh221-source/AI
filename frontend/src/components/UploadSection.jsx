import { useState } from "react";

/**
 * UploadSection
 * Renders only the job description textarea.
 * Calls onSubmit({ jobDescription }) when the user clicks Analyze.
 */
export default function UploadSection({ onSubmit, isLoading }) {
  const [jobDescription, setJobDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!jobDescription.trim()) return;
    onSubmit({ jobDescription });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-slate-300 mb-2">
          Job Description <span className="text-violet-400">*</span>
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={12}
          required
          placeholder="Paste the full job description here..."
          className="w-full rounded-xl bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500
                     px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent
                     resize-none transition"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !jobDescription.trim()}
        className="w-full py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700
                   disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold text-sm
                   transition-all duration-200 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Analyzing with AI...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Analyze Job Description
          </>
        )}
      </button>
    </form>
  );
}
