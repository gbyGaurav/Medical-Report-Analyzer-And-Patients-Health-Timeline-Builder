'use client';

export default function AlertsPanel({ anomalies = [], drugInteractions = [] }) {
  const critical = anomalies.filter(a => a.status === 'critical');
  const warnings = anomalies.filter(a => a.status === 'warning');

  return (
    <div className="space-y-6 animate-fade-in">
      {critical.length > 0 && (
        <div className="glass-card p-5 border-red-500/20">
          <h3 className="text-red-400 font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> Critical Alerts ({critical.length})
          </h3>
          <div className="space-y-2">
            {critical.map((a, i) => (
              <div key={i} className="bg-red-50 dark:bg-red-500/8 border border-red-200 dark:border-red-500/15 p-3 rounded-xl flex items-start gap-3 animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <span className="text-red-400 mt-0.5">🔴</span>
                <div>
                  <span className="text-red-600 dark:text-red-300 font-medium text-sm">{a.parameter}</span>
                  <span className="text-slate-500 dark:text-dark-500 text-sm ml-2">({a.value} {a.unit})</span>
                  <p className="text-slate-600 dark:text-dark-400 text-xs mt-0.5">{a.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {warnings.length > 0 && (
        <div className="glass-card p-5 border-amber-500/20">
          <h3 className="text-amber-400 font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-amber-500 rounded-full" /> Warnings ({warnings.length})
          </h3>
          <div className="space-y-2">
            {warnings.map((a, i) => (
              <div key={i} className="bg-amber-50 dark:bg-amber-500/8 border border-amber-200 dark:border-amber-500/15 p-3 rounded-xl flex items-start gap-3">
                <span className="text-amber-500 dark:text-amber-400 mt-0.5">🟡</span>
                <div>
                  <span className="text-amber-700 dark:text-amber-300 font-medium text-sm">{a.parameter}</span>
                  <span className="text-slate-500 dark:text-dark-500 text-sm ml-2">({a.value} {a.unit})</span>
                  <p className="text-slate-600 dark:text-dark-400 text-xs mt-0.5">{a.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {drugInteractions.length > 0 && (
        <div className="glass-card p-5 border-purple-500/20">
          <h3 className="text-purple-400 font-semibold mb-4 flex items-center gap-2">💊 Drug Interactions ({drugInteractions.length})</h3>
          <div className="space-y-2">
            {drugInteractions.map((di, i) => (
              <div key={i} className="bg-purple-50 dark:bg-purple-500/8 border border-purple-200 dark:border-purple-500/15 p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-purple-700 dark:text-purple-300 font-semibold text-sm">{di.drug_a} ↔ {di.drug_b}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${di.severity === 'critical' ? 'bg-red-500/20 text-red-600 dark:text-red-400' : di.severity === 'high' ? 'bg-orange-500/20 text-orange-600 dark:text-orange-400' : 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400'}`}>
                    {di.severity.toUpperCase()}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-dark-400 text-xs">{di.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
