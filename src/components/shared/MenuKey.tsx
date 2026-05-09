'use client';
import React from 'react';

const DIETARY_KEYS = [
  ['V', 'Vegetarian'],
  ['VG', 'Vegan'],
  ['GF', 'Gluten-Free'],
  ['DF', 'Dairy-Free'],
  ['NF', 'Nut-Free'],
  ['SF', 'Shellfish-Free'],
  ['PF', 'Pork-Free'],
];

const SPICE_KEYS = [
  ['🌶', 'Mild kick'],
  ['🌶🌶', 'Medium heat'],
  ['🌶🌶🌶', 'Fiery upgrade'],
];

interface MenuKeyProps {
  marginBottom?: string;
}

export function MenuKey({ marginBottom = '1rem' }: MenuKeyProps) {
  return (
    <div
      className="bg-white border border-gray-200 rounded-xl py-[0.85rem] px-4 grid gap-3"
      style={{ marginBottom }}
    >
      <div>
        <div className="text-slate-500 text-[0.72rem] font-extrabold tracking-[0.05em] mb-[0.45rem] uppercase">Dietary Key</div>
        <div className="flex flex-wrap gap-x-3 gap-y-[0.45rem]">
          {DIETARY_KEYS.map(([code, label]) => (
            <span key={code} className="items-center text-slate-500 inline-flex text-[0.78rem] gap-[0.3rem] leading-[1.25]">
              <strong className="bg-slate-100 rounded-[1rem] text-slate-500 text-[0.65rem] font-semibold py-[0.1rem] px-[0.45rem]">{code}</strong>
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
      <div>
        <div className="text-slate-500 text-[0.72rem] font-extrabold tracking-[0.05em] mb-[0.45rem] uppercase">Spice Levels</div>
        <div className="flex flex-wrap gap-x-3 gap-y-[0.45rem]">
          {SPICE_KEYS.map(([code, label]) => (
            <span key={code} className="items-center text-slate-500 inline-flex text-[0.78rem] gap-[0.3rem] leading-[1.25]">
              <strong className="text-burnt">{code}</strong>
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
