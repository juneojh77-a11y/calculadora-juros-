
import React from 'react';

interface InputGroupProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  icon?: string;
  prefix?: string;
  suffix?: string;
}

export const InputGroup: React.FC<InputGroupProps> = ({ label, value, onChange, prefix, suffix }) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.1em] ml-2">{label}</label>
      <div className="relative group android-touch">
        {prefix && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 font-semibold">
            {prefix}
          </div>
        )}
        <input
          type="number"
          inputMode="decimal"
          pattern="[0-9]*"
          value={value === 0 ? '' : value}
          onChange={(e) => onChange(Number(e.target.value))}
          placeholder="0"
          className="w-full bg-slate-800/60 border border-slate-700/50 rounded-[1.25rem] py-4 px-10 text-white text-lg font-medium focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all"
        />
        {suffix && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-500 font-bold">
            {suffix}
          </div>
        )}
      </div>
    </div>
  );
};
