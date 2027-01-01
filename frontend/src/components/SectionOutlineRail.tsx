import { useState } from 'react';
import { ListTree, X, ChevronUp } from 'lucide-react';

export interface OutlineHeading {
  id: string;
  label: string;
  level: number;
}

interface SectionOutlineRailProps {
  headings: OutlineHeading[];
  onJump: (id: string) => void;
}

export default function SectionOutlineRail({ headings, onJump }: SectionOutlineRailProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

  if (!headings || headings.length === 0) return null;

  return (
    <>
      {/* Desktop Sticky Outline Rail */}
      <aside
        className="hidden lg:flex flex-col fixed right-5 top-20 z-20 w-52 max-h-[68vh] p-2.5 rounded-[8px] border border-line dark:border-line bg-surface/90 dark:bg-surface/90 manuscript-backdrop-blur shadow-lg animate-fade-slide"
        aria-label="Section Outline"
      >
        <div className="flex items-center gap-1.5 pb-2 mb-1.5 border-b border-line dark:border-line text-[10px] uppercase tracking-[0.06em] text-fg-muted dark:text-fg-secondary">
          <ListTree size={11} className="text-accent" />
          <span>Outline</span>
          <span className="ml-auto tabular-nums">{headings.length}</span>
        </div>
        <nav className="overflow-y-auto hud-scroll space-y-0.5 pr-0.5">
          {headings.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => onJump(h.id)}
              className={`w-full text-left px-2 py-1 rounded-[5px] text-[11px] leading-snug text-fg-secondary dark:text-slate-300 hover:text-accent hover:bg-elevated/80 dark:hover:bg-fg/[0.05] transition-colors truncate cursor-pointer ${
                h.level >= 3 ? 'pl-4 text-[10.5px] opacity-85' : 'font-medium'
              }`}
              title={h.label}
            >
              {h.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Mobile / Android Floating Bottom Outline Pill + Sheet */}
      <div className="lg:hidden fixed right-3 bottom-[max(1rem,env(safe-area-inset-bottom,0px))] z-30">
        <button
          type="button"
          onClick={() => setSheetOpen((o) => !o)}
          className="px-3 py-2 rounded-full border border-line-strong dark:border-line-strong bg-surface/95 dark:bg-surface/95 shadow-xl text-[11px] font-mono font-medium text-fg dark:text-fg inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ListTree size={12} className="text-accent" />
          <span>Outline</span>
          <ChevronUp size={12} className={`transition-transform ${sheetOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {sheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50 flex items-end"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="w-full max-h-[62vh] rounded-t-[14px] border-t border-line dark:border-line-strong bg-surface dark:bg-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] flex flex-col gap-2 animate-view-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-line dark:border-line">
              <span className="text-[11px] uppercase tracking-[0.06em] text-fg-secondary dark:text-slate-300 inline-flex items-center gap-1.5">
                <ListTree size={12} className="text-accent" />
                <span>Manuscript Outline</span>
              </span>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="p-1 rounded text-fg-muted hover:text-fg dark:hover:text-fg cursor-pointer"
                aria-label="Close outline"
              >
                <X size={14} />
              </button>
            </div>
            <div className="overflow-y-auto hud-scroll space-y-1">
              {headings.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onJump(h.id);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-[6px] text-[12.5px] text-fg dark:text-slate-200 hover:bg-elevated dark:hover:bg-fg/[0.06] cursor-pointer ${
                    h.level >= 3 ? 'pl-6 text-[11.5px] text-fg-secondary dark:text-slate-400' : 'font-medium'
                  }`}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
