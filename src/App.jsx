import { useState, useCallback } from 'react';
import {
  LayoutDashboard, Home, Map, Activity, Settings,
  Music2, AlertTriangle, BellOff,
} from 'lucide-react';
import { INITIAL_MACHINES, INITIAL_ALERTS, METRICS } from './mockData';
import { MachineCard } from './components/MachineCard';
import { AlertItem } from './components/AlertItem';
import { Toast } from './components/Toast';
import { MetricCard } from './components/MetricCard';
import { RawWaveCanvas, IsoWaveCanvas } from './components/WaveCanvas';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Home, label: 'Home' },
  { icon: Map, label: 'Factory Map' },
  { icon: Activity, label: 'Failure History' },
  { icon: Settings, label: 'Settings' },
];

export default function App() {
  const [machines, setMachines] = useState(INITIAL_MACHINES);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [toast, setToast] = useState(null);
  const [persona, setPersona] = useState('tech');
  const [activeNav, setActiveNav] = useState(0);
  const [notifAck, setNotifAck] = useState(false);

  const hasDefective = alerts.some(a => a.status === 'defective');

  const showToast = useCallback((title, body, type = 'alert') => {
    setToast({ title, body, type, time: new Date().toLocaleTimeString() });
  }, []);

  const handleValidate = useCallback((machineId) => {
    setMachines(prev =>
      prev.map(m => m.id === machineId ? { ...m, status: 'repair' } : m)
    );
    setAlerts(prev =>
      prev.map(a => a.id === machineId ? { ...a, status: 'repair' } : a)
    );
    setNotifAck(true);
    showToast(
      `Machine [${String(machineId).padStart(2, '0')}] — Awaiting Repair`,
      `Alert validated. Repair ticket #${4470 + machineId} opened. Maintenance dispatched to floor 2B.`,
      'repair'
    );
  }, [showToast]);

  const handleDismiss = useCallback((machineId) => {
    setAlerts(prev => prev.filter(a => a.id !== machineId));
    setMachines(prev =>
      prev.map(m => m.id === machineId ? { ...m, status: 'idle' } : m)
    );
  }, []);

  const toggleNotif = () => {
    if (hasDefective && !notifAck) {
      showToast(
        'Critical — Machine [14] Defective',
        'Bearing failure detected at 94% confidence. Work order auto-generated. Maintenance required.',
        'alert'
      );
    }
  };

  const isMgr = persona === 'mgr';

  return (
    <div
      className="flex flex-col"
      style={{ width: '100vw', height: '100vh', background: '#0a0e14', overflow: 'hidden', position: 'relative' }}
    >
      {/* ── Header ── */}
      <header
        style={{
          height: 50,
          background: '#0f1520',
          borderBottom: '1px solid #1e2d42',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '0 16px',
          flexShrink: 0,
          zIndex: 10,
          position: 'relative',
        }}
      >
        <div className="flex items-center gap-2 flex-shrink-0">
          <Music2 size={15} color="#58a6ff" />
          <span className="font-mono" style={{ fontSize: 13, fontWeight: 500, color: '#e6edf3', letterSpacing: '0.03em' }}>
            Project Resonate
          </span>
        </div>

        <span className="font-mono" style={{ fontSize: 9, fontWeight: 500, padding: '3px 7px', borderRadius: 4, background: 'rgba(210,153,34,0.12)', color: '#d29922', border: '1px solid rgba(210,153,34,0.3)' }}>
          90dB Ambient
        </span>
        <span className="font-mono" style={{ fontSize: 9, fontWeight: 500, padding: '3px 7px', borderRadius: 4, background: 'rgba(63,185,80,0.12)', color: '#3fb950', border: '1px solid rgba(63,185,80,0.3)' }}>
          System: Active
        </span>

        <div style={{ flex: 1 }} />

        {/* Persona toggle */}
        <div
          className="flex items-center gap-0.5 flex-shrink-0"
          style={{ background: '#141d2b', border: '1px solid #1e2d42', borderRadius: 6, padding: 3 }}
        >
          {['tech', 'mgr'].map(p => (
            <button
              key={p}
              onClick={() => setPersona(p)}
              className="font-mono transition-all duration-150"
              style={{
                fontSize: 10, fontWeight: 500, padding: '4px 11px', borderRadius: 4, border: 'none',
                cursor: 'pointer', whiteSpace: 'nowrap',
                background: persona === p ? '#58a6ff' : 'transparent',
                color: persona === p ? '#fff' : '#8b949e',
              }}
            >
              {p === 'tech' ? 'Technician' : 'Manager'}
            </button>
          ))}
        </div>

        {/* Alert bell */}
        <button
          onClick={toggleNotif}
          className="flex items-center gap-2 font-mono flex-shrink-0 transition-all duration-150 active:scale-95"
          style={{
            fontSize: 10, fontWeight: 500, padding: '5px 10px', borderRadius: 6, cursor: 'pointer',
            background: notifAck ? 'rgba(188,140,255,0.12)' : hasDefective ? 'rgba(248,81,73,0.12)' : 'rgba(63,185,80,0.1)',
            border: notifAck ? '1px solid rgba(188,140,255,0.35)' : hasDefective ? '1px solid rgba(248,81,73,0.35)' : '1px solid rgba(63,185,80,0.3)',
            color: notifAck ? '#bc8cff' : hasDefective ? '#f85149' : '#3fb950',
          }}
        >
          {hasDefective && !notifAck
            ? <span className="rounded-full animate-blink" style={{ width: 6, height: 6, background: '#f85149', display: 'inline-block' }} />
            : notifAck
            ? <span className="rounded-full" style={{ width: 6, height: 6, background: '#bc8cff', display: 'inline-block' }} />
            : <BellOff size={11} />
          }
          {notifAck ? 'Repair: [14]' : hasDefective ? 'Alert: [14]' : 'No Alerts'}
        </button>

        <div
          className="flex items-center justify-center rounded-full flex-shrink-0 font-mono"
          style={{ width: 28, height: 28, background: 'rgba(88,166,255,0.15)', border: '1px solid rgba(88,166,255,0.3)', fontSize: 10, fontWeight: 500, color: '#58a6ff' }}
        >
          JD
        </div>
        <span style={{ fontSize: 12, color: '#8b949e', flexShrink: 0 }}>John</span>

        <Toast toast={toast} onClose={() => setToast(null)} />
      </header>

      {/* ── Body ── */}
      <div className="flex flex-1 min-h-0">

        {/* Sidebar */}
        <nav
          style={{
            width: 46, background: '#0f1520', borderRight: '1px solid #1e2d42',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            padding: '10px 0', gap: 3, flexShrink: 0,
          }}
        >
          {NAV_ITEMS.map(({ icon: Icon, label }, i) => (
            <button
              key={i}
              title={label}
              onClick={() => setActiveNav(i)}
              className="transition-all duration-150"
              style={{
                width: 34, height: 34, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', border: 'none',
                background: activeNav === i ? 'rgba(88,166,255,0.12)' : 'transparent',
                color: activeNav === i ? '#58a6ff' : '#4d5566',
              }}
            >
              <Icon size={15} />
            </button>
          ))}
        </nav>

        {/* Main content */}
        <div className="flex flex-col flex-1 min-w-0 min-h-0">

          {/* Top content row — Zone 1 + Right column (Zone 2 + Zone 3) */}
          <div
            className="flex flex-1 min-h-0"
            style={{
              transition: 'flex 0.3s ease',
              flex: isMgr ? '0 0 auto' : '1 1 auto',
              minHeight: isMgr ? 220 : 0,
              maxHeight: isMgr ? 280 : undefined,
            }}
          >
            {/* Zone 1 — Spatial Filtering */}
            <div
              className="flex flex-col min-h-0"
              style={{ flex: 1, padding: '14px 16px', borderRight: '1px solid #1e2d42', overflow: 'hidden' }}
            >
              <div className="flex items-center gap-2 mb-3 flex-shrink-0">
                <span className="rounded-full animate-blink" style={{ width: 6, height: 6, background: '#3fb950', display: 'inline-block', flexShrink: 0 }} />
                <span className="font-mono" style={{ fontSize: 9, fontWeight: 500, color: '#8b949e', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Zone 1 — Spatial Filtering
                </span>
                <span className="font-mono ml-auto" style={{ fontSize: 9, color: '#4d5566' }}>
                  24 machines · {alerts.length} flagged
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
                  gap: 6,
                  flex: 1,
                  alignContent: 'start',
                }}
              >
                {machines.map(m => (
                  <MachineCard key={m.id} machine={m} persona={persona} />
                ))}
              </div>
            </div>

            {/* Right column */}
            <div
              style={{ width: 320, flexShrink: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
            >
              {/* Zone 2 — Acoustic Analysis */}
              <div style={{ padding: '14px 14px 12px', borderBottom: '1px solid #1e2d42', flexShrink: 0 }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono" style={{ fontSize: 9, fontWeight: 500, color: '#8b949e', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Zone 2 — Acoustic Analysis
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={{ background: '#141d2b', border: '1px solid #1e2d42', borderRadius: 8, padding: '8px 8px 6px', overflow: 'hidden' }}>
                    <RawWaveCanvas />
                    <div className="font-mono text-center mt-1" style={{ fontSize: 9, color: '#8b949e', letterSpacing: '0.04em' }}>Raw Input</div>
                  </div>
                  <div style={{ background: '#141d2b', border: '1px solid rgba(248,81,73,0.2)', borderRadius: 8, padding: '8px 8px 6px', overflow: 'hidden' }}>
                    <IsoWaveCanvas />
                    <div className="font-mono text-center mt-1" style={{ fontSize: 9, color: '#f85149', letterSpacing: '0.04em' }}>Isolated Bearing Freq</div>
                  </div>
                </div>
              </div>

              {/* Zone 3 — Alert Queue */}
              <div style={{ flex: 1, padding: '12px 14px', overflow: 'hidden', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                <div className="flex items-center justify-between mb-3 flex-shrink-0">
                  <span className="font-mono" style={{ fontSize: 9, fontWeight: 500, color: '#8b949e', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Zone 3 — Alert Queue
                  </span>
                  <span
                    className="font-mono"
                    style={{ fontSize: 9, padding: '1px 6px', borderRadius: 3, background: 'rgba(248,81,73,0.12)', color: '#f85149', border: '1px solid rgba(248,81,73,0.25)' }}
                  >
                    {alerts.filter(a => a.status === 'defective').length} critical
                  </span>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
                  {alerts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full" style={{ color: '#4d5566' }}>
                      <AlertTriangle size={20} style={{ marginBottom: 6 }} />
                      <span className="font-mono" style={{ fontSize: 10 }}>No active alerts</span>
                    </div>
                  ) : (
                    alerts.map(a => (
                      <AlertItem
                        key={a.id}
                        alert={a}
                        onValidate={handleValidate}
                        onDismiss={handleDismiss}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Zone 4 — Metrics Bar */}
          <div
            style={{
              background: '#0f1520',
              borderTop: '1px solid #1e2d42',
              padding: '14px 16px',
              display: 'flex',
              gap: 12,
              flexShrink: 0,
              transition: 'all 0.3s ease',
              flex: isMgr ? 1 : '0 0 auto',
            }}
          >
            <div className="flex-shrink-0 flex items-center" style={{ width: 110 }}>
              <div>
                <div className="font-mono" style={{ fontSize: 9, color: '#4d5566', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>Zone 4</div>
                <div className="font-mono" style={{ fontSize: 11, fontWeight: 500, color: '#8b949e' }}>Performance</div>
                <div className="font-mono" style={{ fontSize: 11, fontWeight: 500, color: '#8b949e' }}>Metrics</div>
              </div>
            </div>

            <MetricCard
              label="ROI Target"
              value={METRICS.roi.value}
              unit="%"
              sub="On Track"
              trend="+4% MoM"
              color="#3fb950"
              barPct={78}
              highlighted={isMgr}
            />
            <MetricCard
              label="Prevented Downtime"
              value={METRICS.downtime.value}
              unit=" hrs"
              sub="This month"
              trend="+2 hrs"
              color="#58a6ff"
              barPct={66}
              highlighted={isMgr}
            />
            <MetricCard
              label="False Positive Rate"
              value="<1"
              unit="%"
              sub="30-day average"
              trend="-0.2%"
              color="#79c0ff"
              barPct={4}
              highlighted={isMgr}
            />

            {isMgr && (
              <>
                <MetricCard
                  label="Active Machines"
                  value={machines.filter(m => m.status !== 'idle').length}
                  unit=""
                  sub="of 24 total"
                  color="#bc8cff"
                  barPct={Math.round(machines.filter(m => m.status !== 'idle').length / 24 * 100)}
                  highlighted={true}
                />
                <MetricCard
                  label="Avg Vibration Score"
                  value={Math.round(machines.reduce((s, m) => s + m.vibration, 0) / machines.length)}
                  unit="/100"
                  sub="Fleet average"
                  color="#d29922"
                  barPct={Math.round(machines.reduce((s, m) => s + m.vibration, 0) / machines.length)}
                  highlighted={true}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
