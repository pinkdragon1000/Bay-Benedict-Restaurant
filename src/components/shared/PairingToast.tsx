'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { SpiceUpgradeSelector } from './SpiceUpgradeSelector';

export function PairingToast() {
  const { pairingItem, dismissPairing, addPairingToCart, selectItem } = useApp();
  const [upgradeSelection, setUpgradeSelection] = useState({ itemName: '', wantsUpgrade: false });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  const wantsUpgrade = pairingItem?.name === upgradeSelection.itemName ? upgradeSelection.wantsUpgrade : false;

  return (
    <AnimatePresence>
      {pairingItem && (
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className={`fixed bg-navy text-white rounded-2xl py-[0.875rem] px-5 flex flex-col gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.3)] z-[200] max-w-[90vw] ${isMobile ? 'top-36 left-4 right-4' : 'top-28 left-6 min-w-[300px]'}`}
        >
          <button
            onClick={dismissPairing}
            className="absolute top-2 right-2 bg-white/10 text-white border-none rounded-lg py-1 px-2 cursor-pointer text-[0.8rem] leading-none"
          >
            ✕
          </button>
          <div className="pr-6">
            <div className="text-[0.75rem] text-[#aed6f1] mb-[0.2rem]">
              Pairs well with
            </div>
            <div className="font-bold text-[0.95rem]">
              {pairingItem.name}
              {pairingItem.spiceLevel > 0 && <span className="ml-[0.35rem] text-[0.75rem]">{'🌶'.repeat(pairingItem.spiceLevel)}</span>}
            </div>
            <div className="text-[0.8rem] text-[#aed6f1]">
              ${pairingItem.price.toFixed(2)}
            </div>
            {pairingItem.spiceUpgrade && (
              <SpiceUpgradeSelector
                itemName={pairingItem.name}
                spiceUpgrade={pairingItem.spiceUpgrade}
                wantsUpgrade={wantsUpgrade}
                onChange={(value) => setUpgradeSelection({ itemName: pairingItem.name, wantsUpgrade: value })}
                spiceLevel={Math.min(pairingItem.spiceLevel + 1, 3)}
                radioName={`${pairingItem.name}-toast-upgrade`}
                containerClassName="mt-[0.55rem] pl-3 border-l-2 border-l-[rgba(255,255,255,0.15)]"
                labelFontSize="0.75rem"
                theme="dark"
              />

            )}
          </div>
          <div className="flex gap-[0.625rem]">
            <button
              onClick={() => addPairingToCart({ upgraded: wantsUpgrade })}
              className="flex-1 bg-bay-gold text-navy border-none rounded-xl py-2 px-[0.875rem] font-bold text-[0.85rem] cursor-pointer whitespace-nowrap"
            >
              Add
            </button>
            <button
              onClick={() => {
                if (pairingItem) selectItem(pairingItem);
                dismissPairing();
              }}
              className="flex-1 bg-white/10 text-white border border-white/24 rounded-lg py-2 px-[0.875rem] font-bold text-[0.85rem] cursor-pointer whitespace-nowrap"
            >
              View Details
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
