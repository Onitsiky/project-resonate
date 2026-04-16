export const INITIAL_MACHINES = Array.from({ length: 24 }, (_, i) => {
  const id = i + 1;
  
  const baseStatus =
    id === 4 || id === 14 ? 'defective' :
    [2, 3, 5, 7, 11, 18, 21, 22, 23].includes(id) ? 'working' :
    id === 19 || id === 10 | id === 24 ? 'checking' : 'idle';

  let vibMin, vibMax;
  switch (baseStatus) {
    case 'working':
      vibMin = 12; vibMax = 40;
      break;
    case 'checking':
      vibMin = 65; vibMax = 74;
      break;
    case 'defective':
      vibMin = 75; vibMax = 100;
      break;
    case 'idle':
    default:
      vibMin = 0; vibMax = 11;
      break;
  }

  return {
    id,
    status: baseStatus,
    vibration: Math.floor(Math.random() * (vibMax - vibMin + 1)) + vibMin,
    db: Math.round(72 + Math.random() * 22),
    temp: Math.round(38 + Math.random() * 30),
    uptime: Math.round(70 + Math.random() * 30),
  };
});

export const INITIAL_ALERTS = [
  { id: 14, status: 'defective', conf: 94, ts: '14:07:55' },
  { id: 4, status: 'defective', conf: 96, ts: '14:07:55' },
  { id: 19, status: 'checking', conf: 60, ts: '14:04:38' },
  { id: 10, status: 'checking', conf: 67, ts: '16:04:38' },
  { id: 24, status: 'checking', conf: 71, ts: '16:04:38' },
  { id: 11, status: 'working', conf: 18, ts: '14:02:11' },
  {id: 2, status: 'working', conf: 18, ts: '12:02:12'},
  {id: 3, status: 'working', conf: 16, ts: '14:03:12'},
  {id: 5, status: 'working', conf: 26, ts: '13:02:12'},
  {id: 7, status: 'working', conf: 32, ts: '13:02:12'},
  {id: 18, status: 'working', conf: 20, ts: '13:02:12'},
  {id: 21, status: 'working', conf: 32, ts: '13:02:12'},
  {id: 22, status: 'working', conf: 36, ts: '13:02:12'},
  {id: 23, status: 'working', conf: 26, ts: '13:02:12'},
];

export const METRICS = {
  roi: { value: 78, label: 'ROI Target', sub: 'On Track', unit: '%', trend: '+4%' },
  downtime: { value: 10, label: 'Prevented Downtime', sub: 'This month', unit: ' hrs', trend: '+2 hrs' },
  fp: { value: 0.8, label: 'False Positive Rate', sub: '30-day avg', unit: '%', trend: '-0.2%' },
};

export const STATUS_META = {
  defective: { label: 'Defective', color: '#f85149', bg: 'rgba(248,81,73,0.12)', border: 'rgba(248,81,73,0.35)' },
  working:   { label: 'Working',   color: '#3fb950', bg: 'rgba(63,185,80,0.12)',  border: 'rgba(63,185,80,0.3)' },
  checking:   { label: 'Checking',   color: '#d29922', bg: 'rgba(210,153,34,0.12)', border: 'rgba(210,153,34,0.3)' },
  repair:    { label: 'Awaiting Repair', color: '#bc8cff', bg: 'rgba(188,140,255,0.12)', border: 'rgba(188,140,255,0.35)' },
  idle:      { label: 'Idle',      color: '#4d5566', bg: 'rgba(77,85,102,0.1)',   border: 'rgba(77,85,102,0.2)' },
};
