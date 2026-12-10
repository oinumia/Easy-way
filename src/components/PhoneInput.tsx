import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { COUNTRIES, CountryItem } from '../data/countries';
import { FlagIcon } from './FlagIcon';

interface PhoneInputProps {
  id: string;
  country: CountryItem;
  onCountryChange: (country: CountryItem) => void;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  invalid?: boolean;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({
  id,
  country,
  onCountryChange,
  value,
  onChange,
  placeholder,
  invalid = false,
}) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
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
    <div ref={wrapperRef} className="relative">
      <div className="cn6-input-shell h-[54px] rounded-[14px] px-4 flex items-center gap-3" data-invalid={invalid}>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Country code ${country.name} ${country.dialCode}`}
          className="h-[40px] flex items-center gap-2 shrink-0 text-slate-100 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]/60 rounded-lg pr-1"
        >
          <FlagIcon code={country.code} className="w-[21px] h-[14.5px]" />
          <span className="text-[14.5px] font-medium tabular-nums tracking-tight text-slate-100">
            {country.dialCode}
          </span>
          <ChevronDown
            className={`w-[14px] h-[14px] text-slate-300/80 transition-transform duration-150 ${
              open ? 'rotate-180' : ''
            }`}
            strokeWidth={2}
          />
        </button>

        <input
          id={id}
          type="tel"
          inputMode="tel"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="tel-national"
          aria-label={placeholder}
          className="w-full h-full bg-transparent text-[15px] tabular-nums text-slate-100 placeholder:text-slate-300/45 focus:outline-none"
        />
      </div>

      {open && (
        <div
          role="listbox"
          aria-label="Select country calling code"
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-[232px] overflow-y-auto rounded-2xl bg-[#0c1622]/95 border border-white/20 p-1.5 shadow-[0_20px_44px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl"
        >
          {COUNTRIES.map((item) => {
            const isSelected = item.code === country.code && item.dialCode === country.dialCode;
            return (
              <button
                key={`${item.code}-${item.dialCode}`}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onCountryChange(item);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-[13.5px] transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white/12 text-white font-medium'
                    : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <FlagIcon code={item.code} className="w-[19px] h-[13.5px]" />
                  <span className="truncate">{item.name}</span>
                </span>
                <span className="flex items-center gap-2 shrink-0 tabular-nums text-slate-300/80">
                  <span>{item.dialCode}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#22c55e]" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
