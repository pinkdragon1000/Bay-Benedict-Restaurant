'use client';
import React from 'react';

interface QuantityStepperProps {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
  max?: number;
  variant?: 'orange' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
  borderRadius?: string;
  style?: React.CSSProperties;
  className?: string;
}

const SIZE_MAP = {
  sm: {
    btnBox: 'w-[26px] h-[26px]',
    btnFont: 'text-[1rem]',
    btnPadding: 'py-[0.4rem] px-[0.7rem]',
    spanFont: 'text-[0.85rem]',
    spanMinWidth: 'min-w-[1.25rem]',
    gap: 'gap-[0.35rem]',
  },
  md: {
    btnBox: 'w-8 h-8',
    btnFont: 'text-[1.1rem]',
    btnPadding: 'py-[0.6rem] px-[0.85rem]',
    spanFont: 'text-[0.9rem]',
    spanMinWidth: 'min-w-[1.5rem]',
    gap: 'gap-2',
  },
  lg: {
    btnBox: '',
    btnFont: 'text-[1.4rem]',
    btnPadding: 'py-4 px-6',
    spanFont: 'text-[1.05rem]',
    spanMinWidth: 'min-w-[1.5rem]',
    gap: '',
  },
};

export function QuantityStepper({
  quantity,
  onDecrement,
  onIncrement,
  max = 10,
  size = 'md',
  borderRadius = '0.75rem',
  style,
  className = '',
}: QuantityStepperProps) {
  const s = SIZE_MAP[size];
  const atMax = quantity >= max;

  return (
    <div className={`flex items-center bg-bay-gold overflow-hidden ${className}`} style={{ borderRadius, ...style }}>
      <button
        onClick={onDecrement}
        className={`bg-transparent border-none text-white font-bold cursor-pointer leading-none ${s.btnFont} ${s.btnPadding}`}
      >−</button>
      <span className={`flex-1 text-center text-white font-extrabold ${s.spanFont} ${s.spanMinWidth}`}>
        {quantity}
      </span>
      <button
        onClick={atMax ? undefined : onIncrement}
        className={`bg-transparent border-none font-bold leading-none ${s.btnFont} ${s.btnPadding} ${atMax ? 'text-white/40 cursor-default' : 'text-white cursor-pointer'}`}
      >+</button>
    </div>
  );
}
