'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { menuItems, categories } from '@/lib/menuData';
import { MenuItemCard } from '@/components/shared/MenuItemCard';
import { MenuKey } from '@/components/shared/MenuKey';
import { SadCrabImage } from '@/components/shared/SadCrabImage';
import { useApp } from '@/context/AppContext';

export function MenuScreen() {
  const { activeMenuCategory, setActiveMenuCategory } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isKeyOpen, setIsKeyOpen] = useState(false);
  const keyDropdownRef = useRef<HTMLDivElement>(null);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  useEffect(() => {
    if (!isKeyOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!keyDropdownRef.current?.contains(event.target as Node)) {
        setIsKeyOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isKeyOpen]);

  const displayedItems = useMemo(() => {
    if (!normalizedQuery) return menuItems.filter(i => i.category === activeMenuCategory);

    return menuItems
      .map((item, index) => {
        const name = item.name.toLowerCase();
        const category = item.category.toLowerCase();
        const description = item.description.toLowerCase();
        const spiceUpgrade = (item.spiceUpgrade || '').toLowerCase();
        const tags = item.tags.join(' ').toLowerCase();
        const cravings = item.cravings.join(' ').toLowerCase();
        const nameWords = name.split(/[^a-z0-9]+/);

        let score = 0;
        if (name === normalizedQuery) score += 1000;
        if (name.includes(normalizedQuery)) score += 500;
        if (nameWords.some(word => word.startsWith(normalizedQuery))) score += 200;
        if (category.includes(normalizedQuery)) score += 120;
        if (description.includes(normalizedQuery)) score += 80;
        if (spiceUpgrade.includes(normalizedQuery)) score += 60;
        if (tags.includes(normalizedQuery)) score += 45;
        if (cravings.includes(normalizedQuery)) score += 35;

        return { item, score, index };
      })
      .filter(result => result.score > 0)
      .sort((a, b) => b.score - a.score || a.item.name.length - b.item.name.length || a.index - b.index)
      .map(result => result.item);
  }, [activeMenuCategory, normalizedQuery]);

  return (
    <div className="min-h-screen bg-[#f8f8f6]">
      <div className="menuSearchBand bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-[900px] mx-auto px-6 pt-[0.85rem] pb-0 relative">
          <div className="flex items-stretch gap-[0.55rem]">
            <div className="flex-1 min-w-0 flex items-center gap-2 bg-[#f8f8f6] border border-gray-200 rounded-[0.65rem] py-2 px-[0.7rem]">
              <span className="text-slate-500 text-[1.2rem] leading-none w-[1.2rem] h-[1.2rem] flex items-center justify-center shrink-0">⌕</span>
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search menu"
                aria-label="Search menu"
                className="w-full border-none outline-none bg-transparent text-navy font-semibold text-[0.9rem]"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setIsKeyOpen(false);
                  }}
                  aria-label="Clear search"
                  className="bg-transparent border-none text-slate-500 cursor-pointer font-extrabold py-[0.1rem] px-[0.25rem]"
                >
                  ✕
                </button>
              )}
            </div>
            <div ref={keyDropdownRef} className="relative flex shrink-0">
              <button
                onClick={() => setIsKeyOpen(prev => !prev)}
                aria-expanded={isKeyOpen}
                aria-controls="menu-key-dropdown"
                className={`border border-gray-200 rounded-[0.65rem] cursor-pointer shrink-0 text-[0.76rem] font-extrabold px-[0.8rem] ${isKeyOpen ? 'bg-navy text-white' : 'bg-white text-navy'}`}
              >
                Key
              </button>
              {isKeyOpen && (
                <div
                  id="menu-key-dropdown"
                  className="absolute right-0 top-[calc(100%+0.5rem)] w-[min(420px,calc(100vw-3rem))] z-[60] shadow-[0_16px_40px_rgba(0,0,0,0.16)]"
                >
                  <MenuKey marginBottom="0" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={`menuDesktopCategoryNav overflow-x-auto ${normalizedQuery ? 'invisible' : 'visible'}`}>
            <div className="flex px-4 gap-0 min-w-max max-w-[900px] mx-auto">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveMenuCategory(cat)}
                  className={`bg-transparent border-none cursor-pointer py-4 px-5 font-semibold text-[0.875rem] whitespace-nowrap transition-all duration-150 border-b-2 ${activeMenuCategory === cat ? 'text-burnt border-burnt' : 'text-slate-500 border-transparent'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
      </div>

      <div className="p-6 max-w-[900px] mx-auto">
        <motion.div
          key={activeMenuCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <h2 className="text-[1.4rem] font-extrabold text-navy mb-4">
            {normalizedQuery ? `Search results for "${searchQuery.trim()}"` : activeMenuCategory}
          </h2>
          {displayedItems.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
              {displayedItems.map((item, i) => (
                <MenuItemCard key={item.name} item={item} index={i} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
              <SadCrabImage size={240} marginBottom="0.75rem" />
              <h3 className="text-navy text-base font-extrabold mt-0 mb-[0.35rem]">No matches found</h3>
              <p className="text-slate-500 text-[0.9rem] m-0">Try another search or browse a category.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
