'use client';
import React, { useLayoutEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { getAvailableCravings, getRecommendations } from '@/lib/personalization';
import type { HungerLevel, Craving } from '@/lib/types';

const DIETARY_OPTIONS = [
  'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free',
  'Nut-Free', 'Shellfish-Free', 'Pork-Free', 'No Red Meat', 'None',
];

const HUNGER_DESCRIPTIONS: Record<HungerLevel, string> = {
  Snack: 'Light bite, not too much',
  Regular: 'A proper breakfast',
  Hungry: 'Bring everything',
};

export function PreferenceScreen() {
  const { navigate, setPreferences, setRecommendations, preferences } = useApp();
  const [step, setStep] = useState(0);
  const [hungerLevel, setHungerLevel] = useState<HungerLevel | null>(preferences.hungerLevel);
  const [cravings, setCravings] = useState<Craving[]>(preferences.cravings);
  const [dietary, setDietary] = useState<string[]>(preferences.dietary);

  const availableCravings = hungerLevel ? getAvailableCravings(hungerLevel) : [];

  useLayoutEffect(() => {
    document
      .querySelector<HTMLElement>('[data-app-scroll-container]')
      ?.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [step]);

  const toggleCraving = (c: Craving) => {
    setCravings(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  };

  const toggleDietary = (d: string) => {
    if (d === 'None') { setDietary(['None']); return; }
    setDietary(prev => {
      const without = prev.filter(x => x !== 'None');
      return without.includes(d) ? without.filter(x => x !== d) : [...without, d];
    });
  };

  const handleGenerate = () => {
    if (!hungerLevel) return;
    const prefs = { hungerLevel, cravings, dietary };
    setPreferences(prefs);
    const recs = getRecommendations(hungerLevel, cravings, dietary);
    setRecommendations(recs);
    navigate('recommendations');
  };

  const steps = ['Hunger', 'Cravings', 'Dietary'];

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Progress */}
      <div className="bg-white px-8 pt-6 pb-0 border-b border-gray-200">
        <div className="max-w-[600px] mx-auto">
          <div className="flex gap-2 mb-4">
            {steps.map((s, i) => (
              <div key={s} className="flex-1">
                <div
                  className={`h-1 rounded-sm transition-[background] duration-300 ${i <= step ? 'bg-burnt' : 'bg-gray-200'}`}
                />
                <div
                  className={`text-[0.7rem] mt-1 text-center ${i <= step ? 'text-burnt' : 'text-gray-400'} ${i === step ? 'font-bold' : 'font-normal'}`}
                >
                  {s}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 p-8 max-w-[600px] mx-auto w-full">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
              <h2 className="text-[1.75rem] font-extrabold text-navy mb-2">
                How hungry are you?
              </h2>
              <p className="text-slate-500 mb-6">This shapes your entire recommendation.</p>
              <div className="flex flex-col gap-3">
                {(['Snack', 'Regular', 'Hungry'] as HungerLevel[]).map(level => (
                  <button
                    key={level}
                    onClick={() => { setHungerLevel(level); setCravings([]); }}
                    className={`py-5 px-6 rounded-2xl border-2 cursor-pointer text-left transition-all duration-200 ${hungerLevel === level ? 'border-burnt bg-[#fff5f2]' : 'border-gray-200 bg-white'}`}
                  >
                    <div className="font-bold text-[1.1rem] text-navy">{level}</div>
                    <div className="text-[0.85rem] text-slate-500 mt-[0.2rem]">
                      {HUNGER_DESCRIPTIONS[level]}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-8 gap-4">
                <button onClick={() => navigate('landing')} className={ghostBtn}>Back</button>
                <button onClick={() => setStep(1)} disabled={!hungerLevel} className={hungerLevel ? primaryBtn : disabledBtn}>
                  Next →
                </button>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
              <h2 className="text-[1.75rem] font-extrabold text-navy mb-2">
                What are you craving?
              </h2>
              <p className="text-slate-500 mb-6">Select all that apply. We&apos;ll find your best matches.</p>
              <div className="flex flex-wrap gap-3">
                {availableCravings.map(c => (
                  <button
                    key={c}
                    onClick={() => toggleCraving(c)}
                    className={`py-[0.6rem] px-5 rounded-[2rem] border-2 font-semibold cursor-pointer text-[0.95rem] transition-all duration-150 ${cravings.includes(c) ? 'border-burnt bg-burnt text-white' : 'border-gray-200 bg-white text-navy'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <p className="text-[0.8rem] text-gray-400 mt-4">
                Leave empty to use all options for your hunger level.
              </p>
              <div className="flex justify-between mt-8 gap-4">
                <button onClick={() => setStep(0)} className={ghostBtn}>← Back</button>
                <button onClick={() => setStep(2)} className={primaryBtn}>Next →</button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
              <h2 className="text-[1.75rem] font-extrabold text-navy mb-2">
                Any dietary needs?
              </h2>
              <p className="text-slate-500 mb-6">We&apos;ll filter your recommendations accordingly.</p>
              <div className="flex flex-wrap gap-3">
                {DIETARY_OPTIONS.map(d => (
                  <button
                    key={d}
                    onClick={() => toggleDietary(d)}
                    className={`py-[0.6rem] px-5 rounded-[2rem] border-2 font-semibold cursor-pointer text-[0.9rem] transition-all duration-150 ${dietary.includes(d) ? 'border-navy bg-navy text-white' : 'border-gray-200 bg-white text-navy'}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-8 gap-4">
                <button onClick={() => setStep(1)} className={ghostBtn}>← Back</button>
                <button onClick={handleGenerate} className={primaryBtn}>
                  Find My Picks ✦
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const primaryBtn = 'bg-burnt text-white border-none rounded-[2rem] py-3 px-7 font-bold text-base cursor-pointer';
const disabledBtn = 'bg-gray-200 text-gray-400 border-none rounded-[2rem] py-3 px-7 font-bold text-base cursor-not-allowed';
const ghostBtn = 'bg-transparent text-slate-500 border-2 border-gray-200 rounded-[2rem] py-3 px-6 font-semibold text-base cursor-pointer';
