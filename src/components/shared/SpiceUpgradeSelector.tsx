'use client';
import React from 'react';

type Theme = 'light' | 'dark';

interface SpiceUpgradeSelectorProps {
  itemName: string;
  spiceUpgrade: string;
  wantsUpgrade: boolean;
  onChange: (value: boolean) => void;
  spiceLevel?: number;
  radioName?: string;
  containerStyle?: React.CSSProperties;
  containerClassName?: string;
  labelFontSize?: string;
  theme?: Theme;
}

const colorClasses = {
  light: { header: 'text-burnt', label: 'text-navy', description: 'text-slate-500' },
  dark:  { header: 'text-bay-gold', label: 'text-white', description: 'text-white/60' },
};

export function SpiceUpgradeSelector({
  itemName,
  spiceUpgrade,
  wantsUpgrade,
  onChange,
  spiceLevel = 3,
  radioName,
  containerStyle,
  containerClassName = defaultContainerClassName,
  labelFontSize = '0.78rem',
  theme = 'light',
}: SpiceUpgradeSelectorProps) {
  const [upgradeName, upgradeDescription] = spiceUpgrade.split('—').map(p => p.trim());
  const name = radioName ?? `${itemName}-upgrade`;
  const c = colorClasses[theme];

  return (
    <div onClick={(e) => e.stopPropagation()} className={containerClassName} style={containerStyle}>
      <div className={`text-[0.72rem] font-extrabold mb-[0.45rem] ${c.header}`}>
        Add {upgradeName}?
      </div>
      <div className="flex flex-col gap-[0.4rem]">
        <label className={`flex items-center gap-[0.35rem] font-bold cursor-pointer ${c.label}`} style={{ fontSize: labelFontSize }}>
          <input
            type="radio"
            name={name}
            checked={!wantsUpgrade}
            onChange={() => onChange(false)}
          />
          Standard
        </label>
        <label className={`flex items-center gap-[0.35rem] font-bold cursor-pointer ${c.label}`} style={{ fontSize: labelFontSize }}>
          <input
            type="radio"
            name={name}
            checked={wantsUpgrade}
            onChange={() => onChange(true)}
          />
          <span>
            <span>{upgradeName} {'🌶'.repeat(spiceLevel)}</span>
            {upgradeDescription && (
              <span className={`block text-[0.72rem] font-semibold leading-[1.35] ${c.description}`}>
                {upgradeDescription}
              </span>
            )}
          </span>
        </label>
      </div>
    </div>
  );
}

const defaultContainerClassName = 'bg-[#fff5f2] border border-[#fed7d7] rounded-xl py-[0.6rem] px-3 mb-3';
