import { STATUS_META } from '../mockData';

export function AlertItem({ alert, onValidate, onDismiss }) {
  const meta = STATUS_META[alert.status] || STATUS_META.idle;
  const isDefective = alert.status === 'defective';
  const isUnknown = alert.status === 'unknown';

  return (
    <div
      className="rounded-lg transition-all duration-200 animate-fade-in"
      style={{
        background: '#141d2b',
        border: `1px solid ${isDefective ? 'rgba(248,81,73,0.4)' : '#1e2d42'}`,
        padding: '11px 13px',
        marginBottom: 8,
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full animate-blink" style={{ background: meta.color }} />
          <span className="font-mono" style={{ fontSize: 12, fontWeight: 500, color: '#e6edf3' }}>
            Machine [{String(alert.id).padStart(2, '0')}]
          </span>
          <span style={{ fontSize: 9, color: '#4d5566' }}>{alert.ts}</span>
        </div>
        <span
          className="font-mono"
          style={{
            fontSize: 9, fontWeight: 500, padding: '2px 7px', borderRadius: 4,
            background: meta.bg, color: meta.color, border: `1px solid ${meta.border}`,
          }}
        >
          {meta.label}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <div className="flex-1 rounded-full overflow-hidden" style={{ height: 4, background: '#1e2d42' }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${alert.conf}%`, background: meta.color }}
          />
        </div>
        <span className="font-mono" style={{ fontSize: 10, color: '#8b949e', minWidth: 36, textAlign: 'right' }}>
          {alert.conf}%
        </span>
      </div>

      {(isDefective || isUnknown) && (
        <div className="flex gap-2 mt-2">
          {isDefective && (
            <button
              onClick={() => onValidate(alert.id)}
              className="font-mono transition-all duration-150 active:scale-95"
              style={{
                fontSize: 10, fontWeight: 500, padding: '4px 10px', borderRadius: 4,
                background: 'rgba(248,81,73,0.15)', border: '1px solid rgba(248,81,73,0.4)',
                color: '#f85149', cursor: 'pointer',
              }}
            >
              Validate & Dispatch
            </button>
          )}
          <button
            onClick={() => onDismiss(alert.id)}
            className="font-mono transition-all duration-150 active:scale-95"
            style={{
              fontSize: 10, fontWeight: 500, padding: '4px 10px', borderRadius: 4,
              background: '#1a2436', border: '1px solid #1e2d42',
              color: '#8b949e', cursor: 'pointer',
            }}
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}
