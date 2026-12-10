import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGES, LanguageKey } from '../data/locales';
import { FlagIcon } from './FlagIcon';

interface LanguagePillProps {
  language: LanguageKey;
  onChange: (lang: LanguageKey) => void;
}

export const LanguagePill: React.FC<LanguagePillProps> = ({ language, onChange }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const active = LANGUAGES.find((l) => l.key === language) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="cn6-pill-control h-[42px] px-4 rounded-full inline-flex items-center gap-2.5 text-[14px] font-medium text-slate-100 hover:border-white/40 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]/60"
      >
        <Globe className="w-[16px] h-[16px] text-slate-300/90 shrink-0" strokeWidth={1.75} />
        <FlagIcon code={active.flag} className="w-[19px] h-[13.5px]" />
        <span className="leading-none">{active.label}</span>
        <ChevronDown
          className={`w-[14px] h-[14px] text-slate-300/85 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={2}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select language"
          className="absolute left-0 top-[calc(100%+8px)] z-30 min-w-[180px] rounded-2xl bg-[#0c1622]/95 border border-white/20 p-1.5 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.75)] backdrop-blur-xl"
        >
          {LANGUAGES.map((item) => {
            const isSelected = item.key === language;
            return (
              <button
                key={item.key}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(item.key);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-[13.5px] transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white/12 text-white font-medium'
                    : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FlagIcon code={item.flag} className="w-[18px] h-[13px]" />
                  <span>{item.label}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#22c55e]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
