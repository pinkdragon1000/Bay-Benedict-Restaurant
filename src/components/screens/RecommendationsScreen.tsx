'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { MenuItemCard } from '@/components/shared/MenuItemCard';
import { SadCrabImage } from '@/components/shared/SadCrabImage';

export function RecommendationsScreen() {
  const { recommendations, navigate } = useApp();

  if (recommendations.length === 0) {
    return (
      <div className="min-h-[80vh] bg-[#f8f8f6] flex flex-col items-center justify-center p-8 text-center">
        <SadCrabImage size={288} />
        <h2 className="text-[1.5rem] font-extrabold text-navy mb-2">
          No perfect matches found
        </h2>
        <p className="text-slate-500 mb-6 max-w-[400px]">
          Try adjusting your preferences or browse the full menu to find something you love.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <button onClick={() => navigate('preferences')} className={secondaryBtn}>Adjust Preferences</button>
          <button onClick={() => navigate('menu')} className={primaryBtn}>Browse Full Menu</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f8f6] py-8 px-6">
      <div className="max-w-[700px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
            <h2 className="text-[1.75rem] font-extrabold text-navy">
              Your picks
            </h2>
            <button onClick={() => navigate('preferences')} className="bg-transparent border-none text-burnt font-semibold cursor-pointer text-[0.9rem]">
              ← Adjust preferences
            </button>
          </div>
          <p className="text-slate-500 mb-6">
            {recommendations.length} curated items based on your preferences
          </p>
        </motion.div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
          {recommendations.map((item, i) => (
            <MenuItemCard key={item.name} item={item} index={i} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <button onClick={() => navigate('menu')} className={secondaryBtn}>
            Browse Full Menu
          </button>
        </div>
      </div>
    </div>
  );
}

const primaryBtn = 'bg-burnt text-white border-none rounded-[2rem] py-3 px-7 font-bold text-base cursor-pointer';
const secondaryBtn = 'bg-transparent text-navy border-2 border-navy rounded-[2rem] py-[0.7rem] px-7 font-bold text-base cursor-pointer';
