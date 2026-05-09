'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '@/context/AppContext';

export function CartButton() {
  const { cartCount, openCart } = useApp();
  const previousCartCount = useRef(cartCount);
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    if (cartCount > previousCartCount.current) {
      setIsPulsing(false);
      const restart = window.setTimeout(() => setIsPulsing(true), 0);
      const stop = window.setTimeout(() => setIsPulsing(false), 520);

      previousCartCount.current = cartCount;

      return () => {
        window.clearTimeout(restart);
        window.clearTimeout(stop);
      };
    }

    previousCartCount.current = cartCount;
  }, [cartCount]);

  return (
    <>
      <button
        className={`${isPulsing ? 'cartButtonPulse' : ''} ${cartCount > 0 ? 'bg-burnt' : 'bg-burnt/85'} border border-white/35 cursor-pointer rounded-[2rem] py-[0.4rem] px-4 flex items-center gap-[0.4rem] text-white font-bold text-[0.9rem] transition-[background,transform,box-shadow] duration-200`}
        onClick={openCart}
      >
        <CartIcon />
        {cartCount > 0 && <span className="text-white font-extrabold">{cartCount}</span>}
      </button>
      <style>{`
        .cartButtonPulse {
          animation: cartButtonPulse 0.48s ease-out;
        }

        @keyframes cartButtonPulse {
          0% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(245, 230, 200, 0.42);
          }
          42% {
            transform: scale(1.04);
            box-shadow: 0 0 0 7px rgba(245, 230, 200, 0.16);
          }
          100% {
            transform: scale(1);
            box-shadow: 0 0 0 11px rgba(245, 230, 200, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cartButtonPulse {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
