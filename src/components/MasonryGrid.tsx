import React, { useEffect, useMemo, useState } from 'react';
import type { ProjectItem } from '../types';
import { MotionCard } from './MotionCard';

interface MasonryGridProps {
  items: ProjectItem[];
  onSelect: (item: ProjectItem) => void;
  onCopyPrompt: (item: ProjectItem) => void;
}

function getColumnCount(width: number): number {
  if (width >= 1024) return 4;
  if (width >= 768) return 3;
  return 2;
}

/**
 * 1:1 复刻 motionsites.ai 真瀑布流布局：
 * 桌面端 4 列、窄屏 2 列，按 idx % colCount 顺序排入各纵向 Flex 列，列间距 12px
 */
export const MasonryGrid: React.FC<MasonryGridProps> = ({
  items,
  onSelect,
  onCopyPrompt,
}) => {
  const [colCount, setColCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getColumnCount(window.innerWidth) : 4
  );

  useEffect(() => {
    const handleResize = () => {
      setColCount(getColumnCount(window.innerWidth));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const columns = useMemo(() => {
    const cols: Array<Array<{ item: ProjectItem; globalIdx: number }>> = Array.from(
      { length: colCount },
      () => []
    );
    items.forEach((item, idx) => {
      cols[idx % colCount].push({ item, globalIdx: idx });
    });
    return cols;
  }, [items, colCount]);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#121214] py-20 text-center">
        <p className="text-[15px] font-medium text-white/80">No designs match your filters</p>
        <p className="mt-1 text-[13px] text-white/45">Click "Clear all" to view all designs</p>
      </div>
    );
  }

  return (
    <div className="flex items-start" style={{ gap: '12px' }}>
      {columns.map((colEntries, colIdx) => (
        <div key={colIdx} className="flex min-w-0 flex-1 flex-col gap-5">
          {colEntries.map(({ item, globalIdx }) => (
            <MotionCard
              key={item.id}
              item={item}
              eagerVideo={globalIdx < 12}
              onSelect={onSelect}
              onCopyPrompt={onCopyPrompt}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
