import React, { useEffect, useRef, useState } from 'react';

interface InteractiveTiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
  onClick?: () => void;
}

/**
 * 3D 磁吸视差倾斜 + 光学玻璃镜面追光容器（用于首屏战绩舱与浅色双层光学作品卡片）
 */
export const InteractiveTiltCard: React.FC<InteractiveTiltCardProps> = ({
  children,
  className = '',
  maxTilt = 4.5,
  glareColor = 'rgba(59, 130, 246, 0.14)',
  onClick,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px) scale3d(1.01, 1.01, 1.01)`;
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)';
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          '--gx': '50%',
          '--gy': '50%',
          transition: hovered
            ? 'transform 0.09s ease-out, box-shadow 0.25s ease-out, border-color 0.25s ease-out'
            : 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease-out',
          willChange: 'transform',
        } as React.CSSProperties
      }
      className={`relative overflow-hidden ${className}`}
    >
      {/* 鼠标跟随光学镜面反光层 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(340px circle at var(--gx) var(--gy), ${glareColor}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * 磁性吸附弹性按钮：指针靠近时按钮产生细腻物理牵引跟随，离开时弹簧回弹
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState(false);

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate3d(${(dx * 0.22).toFixed(1)}px, ${(dy * 0.28).toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    setActive(false);
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={onClick}
      onPointerEnter={() => setActive(true)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        transition: active
          ? 'transform 0.08s ease-out'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
    >
      {children}
    </button>
  );
};

/**
 * 数字动态跳动计数器（如 "19%→47%", "+92%", "$1.4M" 入场或悬停触发平滑递增）
 */
export const AnimatedMetricValue: React.FC<{ value: string }> = ({ value }) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    // 提取最后一个核心数值做 650ms 缓动递增
    const match = value.match(/^(.*?)(\d+(?:\.\d+)?)([^0-9]*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const duration = 720;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = (target * eased).toFixed(decimals);
      setDisplay(`${prefix}${cur}${suffix}`);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{display}</>;
};
