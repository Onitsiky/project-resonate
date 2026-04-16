import { useEffect, useRef } from 'react';

export function RawWaveCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let t = 0, raf;
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = '#58a6ff';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = h / 2
          + Math.sin((x + t) * 0.16) * (h * 0.28)
          + Math.sin((x + t) * 0.41) * (h * 0.16)
          + Math.sin((x + t) * 0.88 + 1.2) * (h * 0.1)
          + (Math.random() - 0.5) * (h * 0.08);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      t += 2.5;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} width={300} height={80} style={{ width: '100%', height: '80px', display: 'block' }} />;
}

export function IsoWaveCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let t = 0, peakH = 0.4, dir = 1, raf;
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      peakH += dir * 0.0025;
      if (peakH > 0.46 || peakH < 0.28) dir *= -1;
      const pk = w * 0.5 + Math.sin(t * 0.022) * (w * 0.06);

      ctx.fillStyle = 'rgba(248,81,73,0.1)';
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      for (let x = 0; x < w; x++) {
        const n = (x - pk) / (w * 0.08);
        const y = h / 2 - Math.exp(-n * n) * (h * peakH);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h / 2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#f85149';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const n = (x - pk) / (w * 0.08);
        const y = h / 2 - Math.exp(-n * n) * (h * peakH);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(248,81,73,0.3)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(pk, 4);
      ctx.lineTo(pk, h - 4);
      ctx.stroke();
      ctx.setLineDash([]);

      t++;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} width={300} height={80} style={{ width: '100%', height: '80px', display: 'block' }} />;
}
