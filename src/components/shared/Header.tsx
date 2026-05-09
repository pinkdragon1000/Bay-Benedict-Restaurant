'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { categories } from '@/lib/menuData';
import { CartButton } from './CartButton';

export function Header() {
  const { navigate, screen, activeMenuCategory, setActiveMenuCategory } = useApp();
  const [isSectionMenuOpen, setIsSectionMenuOpen] = useState(false);

  return (
    <header className="appHeader bg-navy text-white px-6 min-h-[88px] flex items-center justify-between sticky top-0 z-50 shadow-[0_2px_8px_rgba(0,0,0,0.2)]">
      <div className="headerLeft flex items-center gap-[0.6rem] min-w-0">
        {screen === 'menu' && (
          <div className="headerMobileCategoryMenu headerSectionMenu relative shrink-0">
            <button
              onClick={() => setIsSectionMenuOpen(prev => !prev)}
              aria-expanded={isSectionMenuOpen}
              aria-controls="header-mobile-category-menu"
              aria-label="Menu sections"
              className="bg-white/[0.12] border border-white/[0.18] text-white rounded-[0.6rem] cursor-pointer flex items-center justify-center w-[38px] h-[38px] font-extrabold text-[1.3rem] leading-none"
            >
              ☰
            </button>

            {isSectionMenuOpen && (
              <div
                id="header-mobile-category-menu"
                className="absolute left-0 top-[calc(100%+0.6rem)] w-[260px] max-w-[82vw] bg-white border border-gray-200 rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.22)] overflow-hidden"
              >
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveMenuCategory(cat);
                      setIsSectionMenuOpen(false);
                    }}
                    className={`w-full border-none border-b border-[#f1f5f9] cursor-pointer py-[0.85rem] px-4 text-left font-extrabold text-[0.9rem] ${activeMenuCategory === cat ? 'bg-[#fff5f2] text-burnt' : 'bg-white text-navy'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <button
          className="headerBrandButton bg-transparent border-none cursor-pointer flex items-center gap-2 min-w-0"
          onClick={() => {
            setIsSectionMenuOpen(false);
            navigate('landing');
          }}
        >
          <Image src="/happycrab.png" alt="Bay Benedict" height={80} width={80} className="h-[80px] w-auto shrink-0" />
          <span className="font-bold text-[1.1rem] text-white tracking-[0.02em] whitespace-nowrap overflow-hidden text-ellipsis">
            Bay Benedict
          </span>
        </button>
      </div>

      <nav className="headerNav flex items-center gap-4">
        {screen !== 'menu' && (
          <button
            onClick={() => {
              setIsSectionMenuOpen(false);
              navigate('menu');
            }}
            className="bg-transparent border-none cursor-pointer text-white/80 font-semibold text-[0.9rem]"
          >
            Menu
          </button>
        )}
        <CartButton />
      </nav>
    </header>
  );
}
