import React, { useEffect, useRef } from 'react';

/**
 * 浅色版专属 60fps 纯净流光丝绸背景（0 噪点、0 点阵）：
 * 1. 多层半透明蓝紫青粉流光丝绸波带持续柔滑流动；
 * 2. 鼠标移动时丝绸波带随指针弹性弯曲，并留下柔和消散的流光轨迹；
 * 3. 点击空白处扩散清透的玻璃水波光环。
 */
export const LightInteractiveHeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const targetMouse = { x: -9999, y: -9999, active: false };
    const smoothMouse = { x: -9999, y: -9999 };
    const trail: Array<{ x: number; y: number; alpha: number }> = [];
    const ripples: Array<{ x: number; y: number; start: number }> = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(canvas.clientWidth, 320);
      height = Math.max(canvas.clientHeight, 260);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top - 40 || e.clientY > rect.bottom + 40) {
        targetMouse.active = false;
        return;
      }
      targetMouse.x = e.clientX - rect.left;
      targetMouse.y = e.clientY - rect.top;
      targetMouse.active = true;
      if (smoothMouse.x < -1000) {
        smoothMouse.x = targetMouse.x;
        smoothMouse.y = targetMouse.y;
      }
      trail.push({ x: targetMouse.x, y: targetMouse.y, alpha: 1 });
      if (trail.length > 18) trail.shift();
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        ripples.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          start: performance.now(),
        });
        if (ripples.length > 4) ripples.shift();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    let rafId = 0;
    const t0 = performance.now();

    const drawRibbon = (
      t: number,
      yBaseRatio: number,
      amp: number,
      freq: number,
      speed: number,
      thickness: number,
      colorStops: [string, string, string]
    ) => {
      const grad = ctx.createLinearGradient(0, 0, width, height * 0.75);
      grad.addColorStop(0, colorStops[0]);
      grad.addColorStop(0.5, colorStops[1]);
      grad.addColorStop(1, colorStops[2]);

      ctx.beginPath();
      const steps = 42;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = u * width;
        let mousePull = 0;
        if (targetMouse.active && smoothMouse.x > -500) {
          const dx = x - smoothMouse.x;
          const dy = height * yBaseRatio - smoothMouse.y;
          const dist = Math.hypot(dx, dy);
          mousePull =
            Math.exp(-(dist * dist) / (280 * 280)) *
            (smoothMouse.y - height * yBaseRatio) *
            0.38;
        }
        const y =
          height * yBaseRatio +
          Math.sin(u * freq + t * speed) * amp +
          Math.cos(u * (freq * 1.5) - t * (speed * 0.72)) * (amp * 0.45) +
          mousePull;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      for (let i = steps; i >= 0; i--) {
        const u = i / steps;
        const x = u * width;
        let mousePull = 0;
        if (targetMouse.active && smoothMouse.x > -500) {
          const dx = x - smoothMouse.x;
          const dy = height * yBaseRatio - smoothMouse.y;
          const dist = Math.hypot(dx, dy);
          mousePull =
            Math.exp(-(dist * dist) / (280 * 280)) *
            (smoothMouse.y - height * yBaseRatio) *
            0.38;
        }
        const taper = Math.sin(u * Math.PI);
        const y =
          height * yBaseRatio +
          thickness * (0.35 + 0.65 * taper) +
          Math.sin(u * freq + t * speed + 0.48) * amp +
          Math.cos(u * (freq * 1.5) - t * (speed * 0.72)) * (amp * 0.45) +
          mousePull;
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    };

    const render = (now: number) => {
      const t = (now - t0) * 0.001;

      if (targetMouse.active) {
        smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.12;
        smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.12;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. 纯净雪白底色
      ctx.fillStyle = '#fafafa';
      ctx.fillRect(0, 0, width, height);

      // 2. 三层无噪点流光丝绸波带
      ctx.save();
      ctx.filter = 'blur(32px)';
      drawRibbon(t, 0.24, 42, 4.0, 1.1, 130, [
        'rgba(59, 130, 246, 0.15)',
        'rgba(99, 102, 241, 0.20)',
        'rgba(14, 165, 233, 0.14)',
      ]);
      drawRibbon(t + 1.9, 0.42, 48, 3.4, -0.9, 110, [
        'rgba(168, 85, 247, 0.12)',
        'rgba(56, 189, 248, 0.17)',
        'rgba(244, 114, 182, 0.13)',
      ]);
      drawRibbon(t + 3.6, 0.56, 32, 4.8, 0.75, 85, [
        'rgba(16, 185, 129, 0.07)',
        'rgba(99, 102, 241, 0.12)',
        'rgba(59, 130, 246, 0.10)',
      ]);
      ctx.restore();

      // 3. 鼠标柔和丝滑流光轨迹
      for (let i = trail.length - 1; i >= 0; i--) {
        const pt = trail[i];
        pt.alpha *= 0.92;
        if (pt.alpha < 0.02) {
          trail.splice(i, 1);
          continue;
        }
        const r = 140 * pt.alpha + 40;
        const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, r);
        g.addColorStop(0, `rgba(59, 130, 246, ${(0.075 * pt.alpha).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(139, 92, 246, ${(0.04 * pt.alpha).toFixed(3)})`);
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. 点击扩散的清透玻璃水波光环
      for (let k = ripples.length - 1; k >= 0; k--) {
        const rp = ripples[k];
        const elapsed = (now - rp.start) * 0.001;
        if (elapsed > 1.8) {
          ripples.splice(k, 1);
          continue;
        }
        const progress = elapsed / 1.8;
        const eased = 1 - Math.pow(1 - progress, 2.4);
        const radius = 24 + eased * 340;
        const alpha = (1 - progress) * 0.24;

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 2.2 * (1 - progress * 0.6);
        ctx.stroke();
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden"
      style={{
        top: '-88px',
        height: '600px',
        maskImage: 'linear-gradient(to bottom, black 0%, black 72%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 72%, transparent 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        data-engine="pure-silk-flow"
        className="block h-full w-full"
      />
    </div>
  );
};
