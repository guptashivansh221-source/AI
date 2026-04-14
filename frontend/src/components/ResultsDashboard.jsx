import ScoreGauge from "./ScoreGauge";

/**
 * ResultsDashboard
 * Renders the full analysis results returned by the backend AI service.
 * Props:
 *   results: { match_score, strengths, missing_keywords, improvement_tips }
 *   onReset: () => void — callback to reset and analyze another resume
 */
export default function ResultsDashboard({ results, onReset }) {
  const { match_score, strengths, missing_keywords, improvement_tips } = results;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-100">Analysis Results</h2>
        <button
          onClick={onReset}
          className="text-sm text-violet-400 hover:text-violet-300 font-medium transition"
        >
          ← Analyze Another
        </button>
      </div>

      {/* Score card */}
      <div className="rounded-2xl bg-slate-800/60 border border-slate-700 p-6 flex flex-col items-center gap-4">
        <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Match Score</p>
        <ScoreGauge score={match_score} />
        {/* Progress bar */}
        <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
          <div
            className="h-2 rounded-full transition-all duration-1000"
            style={{
              width: `${match_score}%`,
              backgroundColor:
                match_score >= 75 ? "#10b981" :
                match_score >= 50 ? "#f59e0b" : "#ef4444",
            }}
          />
        </div>
      </div>

      {/* Three info cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <InfoCard
          title="Strengths"
          icon="✅"
          items={strengths}
          badgeColor="bg-emerald-500/20 text-emerald-300"
          borderColor="border-emerald-700/40"
        />
        <InfoCard
          title="Missing Keywords"
          icon="🔍"
          items={missing_keywords}
          badgeColor="bg-red-500/20 text-red-300"
          borderColor="border-red-700/40"
        />
        <InfoCard
          title="Improvement Tips"
          icon="💡"
          items={improvement_tips}
          badgeColor="bg-amber-500/20 text-amber-300"
          borderColor="border-amber-700/40"
          asList
        />
      </div>
    </div>
  );
}

/**
 * InfoCard
 * Generic card that renders a titled list of items.
 * When asList=true, items are rendered as numbered list items.
 */
function InfoCard({ title, icon, items, badgeColor, borderColor, asList = false }) {
  return (
    <div className={`rounded-2xl bg-slate-800/60 border ${borderColor} p-5 flex flex-col gap-3`}>
      <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
        <span>{icon}</span> {title}
        <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>
          {items.length}
        </span>
      </h3>
      {items.length === 0 ? (
        <p className="text-slate-500 text-xs italic">None identified.</p>
      ) : asList ? (
        <ol className="space-y-2 list-none">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-2 text-sm text-slate-300">
              <span className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${badgeColor}`}>
                {idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="space-y-1.5">
          {items.map((item, idx) => (
            <li key={idx} className={`text-xs font-medium px-2.5 py-1.5 rounded-lg inline-flex w-full ${badgeColor}`}>
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
