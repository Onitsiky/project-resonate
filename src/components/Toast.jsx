import { useEffect } from 'react';
import { AlertTriangle, X, CheckCircle } from 'lucide-react';

export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 7000);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;

  const isRepair = toast.type === 'repair';

  return (
    <div
      className="animate-slide-in"
      style={{
        position: 'absolute',
        top: 56,
        right: 14,
        width: 290,
        zIndex: 200,
        background: '#0f1520',
        border: `1px solid ${isRepair ? 'rgba(188,140,255,0.5)' : 'rgba(248,81,73,0.5)'}`,
        borderRadius: 10,
        padding: '13px 14px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
      }}
    >
      <button
        onClick={onClose}
        style={{ position: 'absolute', top: 8, right: 10, background: 'none', border: 'none', color: '#8b949e', cursor: 'pointer', fontSize: 13 }}
      >
        <X size={14} />
      </button>
      <div className="flex items-center gap-2 mb-2">
        <div
          className="flex items-center justify-center rounded-full flex-shrink-0"
          style={{
            width: 22, height: 22,
            background: isRepair ? 'rgba(188,140,255,0.15)' : 'rgba(248,81,73,0.15)',
          }}
        >
          {isRepair
            ? <CheckCircle size={12} color="#bc8cff" />
            : <AlertTriangle size={12} color="#f85149" />
          }
        </div>
        <span
          className="font-mono"
          style={{ fontSize: 11, fontWeight: 500, color: isRepair ? '#bc8cff' : '#f85149' }}
        >
          {toast.title}
        </span>
      </div>
      <p style={{ fontSize: 11, color: '#8b949e', lineHeight: 1.55 }}>{toast.body}</p>
      <p className="font-mono" style={{ fontSize: 9, color: '#4d5566', marginTop: 6 }}>{toast.time}</p>
    </div>
  );
}
