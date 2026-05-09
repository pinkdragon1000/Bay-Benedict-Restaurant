'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';

const STEPS = ['Order Received', 'Preparing', 'Almost Ready', 'Ready for Pickup'];
const STEP_DELAYS = [0, 3000, 6500, 10500];

export function ConfirmationScreen() {
  const { order, navigate } = useApp();
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timers = STEP_DELAYS.slice(1).map((delay, i) =>
      setTimeout(() => setCurrentStep(i + 1), delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  if (!order) { navigate('landing'); return null; }

  const steps = order.method === 'Delivery'
    ? ['Order Received', 'Preparing', 'Almost Ready', 'Ready for Delivery']
    : STEPS;

  return (
    <div className="min-h-screen bg-[#f8f8f6] pb-12">
      <div className="max-w-[560px] mx-auto p-6">

        {/* Success header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="text-center py-8 pb-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', damping: 10 }}
            className="w-[100px] h-[100px] mx-auto mb-4 relative"
          >
            <Image src="/crab-mascot.png" alt="Crab mascot" fill className="object-contain" />
          </motion.div>
          <h2 className="text-[1.6rem] font-extrabold text-navy mb-1">
            Order Confirmed!
          </h2>
          <div className="inline-flex items-center gap-2">
            <div className="font-mono text-navy font-bold tracking-[0.1em] text-base">
              {order.id}
            </div>
            <button
              onClick={() => {
                const style = document.createElement('style');
                style.innerHTML = '.appHeader { display: none !important; }';
                document.head.appendChild(style);
                let restored = false;
                const restore = () => {
                  if (restored) return;
                  restored = true;
                  style.remove();
                };
                window.addEventListener('afterprint', restore, { once: true });
                window.print();
                setTimeout(restore, 1000);
              }}
              className="bg-white text-navy border-[1.5px] border-gray-200 rounded-lg py-[0.3rem] px-[0.6rem] cursor-pointer flex items-center gap-[0.3rem] font-bold text-base leading-none"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              Print
            </button>
          </div>
        </motion.div>

        {/* Progress tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-gray-200 p-6 mb-4"
        >
          <div className="font-bold text-slate-500 text-[0.8rem] uppercase tracking-[0.05em] mb-5">
            Order Status · Est. {order.estimatedTime}
          </div>
          <div className="relative">
            {/* Track line */}
            <div className="absolute top-[18px] left-[18px] right-[18px] h-[3px] bg-gray-200 z-0" />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute top-[18px] left-[18px] h-[3px] bg-burnt z-[1]"
            />
            <div className="flex justify-between relative z-[2]">
              {steps.map((step, i) => (
                <div key={step} className="flex flex-col items-center gap-2 flex-1">
                  <motion.div
                    animate={{
                      background: i <= currentStep ? '#c44d29' : '#e5e7eb',
                      scale: i === currentStep ? 1.2 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[0.85rem] text-white font-bold"
                  >
                    {i < currentStep ? '✓' : i + 1}
                  </motion.div>
                  <div className={`text-[0.65rem] text-center max-w-[60px] leading-[1.2] ${i === currentStep ? 'font-bold' : 'font-normal'} ${i <= currentStep ? 'text-navy' : 'text-gray-400'}`}>
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Order details */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-4">
            <div className="font-bold text-slate-500 text-[0.8rem] uppercase tracking-[0.05em] mb-3">Order Summary</div>
            {order.items.map(ci => (
              <div key={ci.item.name} className="flex justify-between mb-[0.4rem] text-sm text-gray-700">
                <span>{ci.item.name} × {ci.quantity}</span>
                <span className="font-semibold">${(ci.item.price * ci.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="h-px bg-gray-200 my-3" />
            <div className="flex justify-between text-[0.85rem] text-slate-500 mb-1">
              <span>Tax</span><span>${order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-extrabold text-[1.05rem] text-navy">
              <span>Total</span><span>${order.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
            <div className="font-bold text-slate-500 text-[0.8rem] uppercase tracking-[0.05em] mb-3">Details</div>
            <Detail label="Name" value={order.name} />
            <Detail label="Phone" value={order.phone} />
            <Detail label="Method" value={order.method} />
            {order.address && <Detail label="Address" value={order.address} />}
          </div>

          <button
            onClick={() => navigate('landing')}
            className="w-full p-4 bg-navy text-white border-none rounded-2xl font-extrabold text-base cursor-pointer"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between mb-[0.4rem] text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-navy">{value}</span>
    </div>
  );
}
