'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { SadCrabImage } from '@/components/shared/SadCrabImage';
import { QuantityStepper } from '@/components/shared/QuantityStepper';

const TAX_RATE = 0.06;

export function CartScreen() {
  const { cart, removeFromCart, updateQuantity, cartSubtotal, navigate } = useApp();

  const tax = cartSubtotal * TAX_RATE;
  const total = cartSubtotal + tax;

  if (cart.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-8 text-center">
        <SadCrabImage size={288} />
        <h2 className="text-2xl font-extrabold text-navy mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-6">Add some items from the menu to get started.</p>
        <button onClick={() => navigate('menu')} className={primaryBtn}>Browse Menu</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-[600px] mx-auto p-6">
        <h2 className="text-2xl font-extrabold text-navy mb-6">
          Your Order
        </h2>

        <div className="flex flex-col gap-3 mb-6">
          <AnimatePresence>
            {cart.map(ci => (
              <motion.div
                key={ci.item.name}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white rounded-2xl border border-gray-200 py-4 px-5 overflow-hidden"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    {(() => {
                      const dashIdx = ci.item.name.indexOf(' - ');
                      const baseName = dashIdx !== -1 ? ci.item.name.slice(0, dashIdx) : ci.item.name;
                      const upgradeName = dashIdx !== -1 ? ci.item.name.slice(dashIdx + 3) : null;
                      return (
                        <>
                          <div className="font-bold text-navy text-[0.95rem]">{baseName}</div>
                          {upgradeName && (
                            <div className="text-[0.78rem] text-burnt font-semibold mt-[0.1rem]">
                              + {upgradeName}
                            </div>
                          )}
                        </>
                      );
                    })()}
                    <div className="text-slate-500 text-[0.8rem] mt-[0.1rem]">
                      ${ci.item.price.toFixed(2)} each
                    </div>
                  </div>

                  <QuantityStepper
                    size="md"
                    quantity={ci.quantity}
                    onDecrement={() => ci.quantity > 1 ? updateQuantity(ci.item.name, ci.quantity - 1) : removeFromCart(ci.item.name)}
                    onIncrement={() => updateQuantity(ci.item.name, ci.quantity + 1)}
                  />

                  <div className="font-extrabold text-navy text-base min-w-16 text-right">
                    ${(ci.item.price * ci.quantity).toFixed(2)}
                  </div>

                  <button
                    onClick={() => removeFromCart(ci.item.name)}
                    className="bg-transparent border-none text-gray-400 cursor-pointer text-[1.1rem] p-1"
                  >✕</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
          <div className="flex justify-between mb-2 text-slate-500 text-[0.9rem]">
            <span>Subtotal</span><span>${cartSubtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-3 text-slate-500 text-[0.9rem]">
            <span>Tax (6% MD)</span><span>${tax.toFixed(2)}</span>
          </div>
          <div className="h-px bg-gray-200 my-3" />
          <div className="flex justify-between font-extrabold text-[1.1rem] text-navy">
            <span>Total</span><span>${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button onClick={() => navigate('checkout')} className={primaryBtn}>
            Proceed to Checkout →
          </button>
          <button onClick={() => navigate('menu')} className={secondaryBtn}>
            Continue Browsing
          </button>
        </div>
      </div>
    </div>
  );
}

const primaryBtn = 'w-full p-4 bg-burnt text-white border-none rounded-2xl font-extrabold text-base cursor-pointer';
const secondaryBtn = 'w-full py-3.5 bg-transparent text-navy border-2 border-navy rounded-2xl font-bold text-base cursor-pointer';
