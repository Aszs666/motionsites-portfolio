import React, { useEffect, useRef } from 'react';

/**
 * 接单工作室专属背景：电影变形宽银幕（Anamorphic）钛金暖琥珀动态流光幕布
 * 与求职设计师版的品红方块墙彻底区分，营造高客单价商业导演 / 创意工作室的胶片放映厅质感
 */
export const StudioCinemaBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const pointer = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(canvas.clientWidth, 320);
      h = Math.max(canvas.clientHeight, 300);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY <= rect.bottom + 80) {
        pointer.tx = (e.clientX - rect.left) / Math.max(rect.width, 1);
        pointer.ty = (e.clientY - rect.top) / Math.max(rect.height, 1);
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    const t0 = performance.now();

    const render = (now: number) => {
      const t = (now - t0) * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#070709';
      ctx.fillRect(0, 0, w, h);

      // 1. 多束电影级钨丝琥珀金与钛银斜向柔光帷幕（随时间与鼠标呼吸偏移）
      ctx.globalCompositeOperation = 'screen';
      const curtains = [
        { base: 0.28, sway: 0.09, speed: 0.55, width: 0.26, col: 'rgba(245, 158, 11, 0.16)' },
        { base: 0.52, sway: 0.11, speed: -0.42, width: 0.32, col: 'rgba(251, 191, 36, 0.14)' },
        { base: 0.74, sway: 0.08, speed: 0.65, width: 0.24, col: 'rgba(226, 232, 240, 0.10)' },
      ];

      curtains.forEach((c, idx) => {
        const cx =
          w * (c.base + Math.sin(t * c.speed + idx) * c.sway) +
          (pointer.x - 0.5) * w * 0.14;
        const rw = w * c.width;
        const g = ctx.createRadialGradient(cx, h * 0.18, 10, cx, h * 0.35, rw * 1.4);
        g.addColorStop(0, c.col);
        g.addColorStop(0.55, 'rgba(180, 83, 9, 0.05)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });

      // 2. 变形宽银幕水平光晕扫光（Anamorphic Horizontal Streak）
      const streakY = h * (0.34 + (pointer.y - 0.35) * 0.12);
      const streakX = w * (0.5 + (pointer.x - 0.5) * 0.22 + Math.sin(t * 0.7) * 0.06);
      const sg = ctx.createRadialGradient(streakX, streakY, 2, streakX, streakY, w * 0.45);
      sg.addColorStop(0, 'rgba(254, 243, 199, 0.22)');
      sg.addColorStop(0.25, 'rgba(245, 158, 11, 0.10)');
      sg.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.save();
      ctx.translate(streakX, streakY);
      ctx.scale(1, 0.14);
      ctx.translate(-streakX, -streakY);
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, w, h * 2);
      ctx.restore();

      // 3. 精细垂直声学建筑光栅细线（极低透明度，营造工业精密感而无点阵噪点）
      ctx.globalCompositeOperation = 'source-over';
      const lineStep = 64;
      for (let lx = lineStep; lx < w; lx += lineStep) {
        const dist = Math.abs(lx / w - pointer.x);
        const lum = Math.max(0.025, 0.11 * Math.exp(-(dist * dist) / 0.04));
        const lg = ctx.createLinearGradient(lx, 0, lx, h * 0.85);
        lg.addColorStop(0, `rgba(253, 230, 138, ${lum.toFixed(3)})`);
        lg.addColorStop(1, 'rgba(253, 230, 138, 0)');
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx, h * 0.85);
        ctx.stroke();
      }

      ctx.restore();
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden"
      style={{
        top: '-88px',
        height: '640px',
        maskImage: 'linear-gradient(to bottom, black 0%, black 65%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 65%, transparent 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        data-engine="studio-anamorphic-cinema"
        className="block h-full w-full"
      />
    </div>
  );
};
