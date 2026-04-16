import { useState } from 'react';
import { STATUS_META } from '../mockData';

export function MachineCard({ machine, persona }) {
  const [hovered, setHovered] = useState(false);
  const meta = STATUS_META[machine.status] || STATUS_META.idle;
  const isDefective = machine.status === 'defective';
  const isWorking = machine.status === 'working';
  const isUnknown = machine.status === 'unknown';
  const isRepair = machine.status === 'repair';
  const isIdle = machine.status === 'idle';

  const barColor =
    machine.vibration > 75 ? '#f85149' :
    machine.vibration > 50 ? '#d29922' : '#3fb950';

  return (
    <div
      className="relative flex flex-col items-center justify-center rounded-md cursor-pointer select-none transition-all duration-150"
      style={{
        background: isIdle ? 'rgba(20,29,43,0.8)' : meta.bg,
        border: `1px solid ${isIdle ? '#1e2d42' : meta.border}`,
        padding: '8px 4px 7px',
        minHeight: '58px',
        animation: isDefective ? 'pulse-card 1.6s infinite' : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {isDefective && (
        <>
          <div className="absolute inset-0 rounded-md pointer-events-none animate-beam" style={{ border: `1.5px solid rgba(248,81,73,0.55)`, borderRadius: 6 }} />
          <div className="absolute inset-0 rounded-md pointer-events-none animate-beam-2" style={{ border: `1.5px solid rgba(248,81,73,0.4)`, borderRadius: 6 }} />
          <div className="absolute inset-0 rounded-md pointer-events-none animate-beam-3" style={{ border: `1.5px solid rgba(248,81,73,0.25)`, borderRadius: 6 }} />
        </>
      )}

      <span
        className="font-mono text-center leading-none"
        style={{ fontSize: 10, fontWeight: 500, color: isIdle ? '#4d5566' : meta.color }}
      >
        [{String(machine.id).padStart(2, '0')}]
      </span>

      <div className="w-4/5 mt-1.5 rounded-full overflow-hidden" style={{ height: 3, background: '#1e2d42' }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${machine.vibration}%`, background: isIdle ? '#2a3d5a' : barColor }}
        />
      </div>

      {hovered && (
        <div
          className="absolute z-50 rounded-md text-left animate-fade-in pointer-events-none"
          style={{
            bottom: 'calc(100% + 8px)',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#0f1520',
            border: '1px solid #1e2d42',
            padding: '8px 10px',
            whiteSpace: 'nowrap',
            minWidth: 140,
            boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{ fontSize: 10, color: '#8b949e', marginBottom: 2 }}>Machine {String(machine.id).padStart(2, '0')}</div>
          <div className="flex justify-between gap-3" style={{ fontSize: 10 }}>
            <span style={{ color: '#8b949e' }}>Vibration</span>
            <span className="font-mono" style={{ color: '#79c0ff', fontWeight: 500 }}>{machine.vibration}/100</span>
          </div>
          <div className="flex justify-between gap-3" style={{ fontSize: 10 }}>
            <span style={{ color: '#8b949e' }}>Level</span>
            <span className="font-mono" style={{ color: '#79c0ff', fontWeight: 500 }}>{machine.db} dB</span>
          </div>
          <div className="flex justify-between gap-3" style={{ fontSize: 10 }}>
            <span style={{ color: '#8b949e' }}>Temp</span>
            <span className="font-mono" style={{ color: '#79c0ff', fontWeight: 500 }}>{machine.temp}°C</span>
          </div>
          <div className="flex justify-between gap-3" style={{ fontSize: 10 }}>
            <span style={{ color: '#8b949e' }}>Status</span>
            <span className="font-mono" style={{ color: meta.color, fontWeight: 500 }}>{meta.label}</span>
          </div>
        </div>
      )}
    </div>
  );
}
