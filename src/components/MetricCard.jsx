export function MetricCard({ label, value, unit, sub, trend, color, barPct, highlighted }) {
  return (
    <div
      className="rounded-lg transition-all duration-300"
      style={{
        background: highlighted ? 'rgba(88,166,255,0.07)' : '#141d2b',
        border: highlighted ? '1px solid rgba(88,166,255,0.35)' : '1px solid #1e2d42',
        padding: '14px 16px',
        flex: 1,
      }}
    >
      <div style={{ fontSize: 9, color: '#8b949e', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
        {label}
      </div>
      <div className="font-mono" style={{ fontSize: 26, fontWeight: 500, color, lineHeight: 1.1 }}>
        {value}{unit}
      </div>
      <div style={{ height: 3, background: '#1e2d42', borderRadius: 2, marginTop: 8, overflow: 'hidden' }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${barPct}%`, background: color }}
        />
      </div>
      <div className="flex items-center gap-2 mt-2" style={{ fontSize: 10, color: '#8b949e' }}>
        <span>{sub}</span>
        {trend && (
          <span
            className="font-mono"
            style={{ fontSize: 9, color: trend.startsWith('-') ? '#f85149' : '#3fb950' }}
          >
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}
