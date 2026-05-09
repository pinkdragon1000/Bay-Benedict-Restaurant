'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { SadCrabImage } from '@/components/shared/SadCrabImage';
import { QuantityStepper } from './QuantityStepper';

const TAX_RATE = 0.06;

export function CartSidebar() {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, cartSubtotal, navigate } = useApp();

  const tax = cartSubtotal * TAX_RATE;
  const total = cartSubtotal + tax;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/45 z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed top-0 right-0 h-dvh w-[480px] max-w-[96vw] bg-white z-[101] flex flex-col shadow-[-8px_0_40px_rgba(0,0,0,0.18)]"
          >
            {/* Header */}
            <div className="py-[1.1rem] px-6 bg-navy flex justify-between items-center shrink-0">
              <h2 className="font-extrabold text-[1.05rem] text-white m-0">
                Your Order
              </h2>
              <button
                onClick={closeCart}
                className="bg-white/15 border-none rounded-full w-8 h-8 text-white cursor-pointer text-base flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-2">
              {cart.length === 0 ? (
                <div className="text-center py-16 px-8">
                  <SadCrabImage size={224} marginBottom="0.75rem" />
                  <p className="text-slate-500 font-semibold m-0">Your cart is empty</p>
                  <button
                    onClick={() => { closeCart(); navigate('menu'); }}
                    className="mt-4 bg-transparent border-none text-burnt font-bold cursor-pointer text-[0.9rem]"
                  >
                    Browse the menu →
                  </button>
                </div>
              ) : (
                cart.map(ci => (
                  <div
                    key={ci.item.name}
                    className="flex items-center gap-[0.85rem] px-6 py-[0.875rem] border-b border-slate-100"
                  >
                    <div className="flex-1 min-w-0">
                      {(() => {
                        const dashIdx = ci.item.name.indexOf(' - ');
                        const baseName = dashIdx !== -1 ? ci.item.name.slice(0, dashIdx) : ci.item.name;
                        const upgradeName = dashIdx !== -1 ? ci.item.name.slice(dashIdx + 3) : null;
                        return (
                          <>
                            <div className="font-bold text-sm text-navy leading-tight [overflow-wrap:anywhere]">
                              {baseName}
                            </div>
                            {upgradeName && (
                              <div className="text-[0.72rem] text-burnt font-semibold mt-[0.1rem]">
                                + {upgradeName}
                              </div>
                            )}
                          </>
                        );
                      })()}
                      <div className="text-[0.775rem] text-slate-500 mt-[0.1rem]">
                        ${ci.item.price.toFixed(2)} each
                      </div>
                    </div>

                    <QuantityStepper
                      size="sm"
                      quantity={ci.quantity}
                      onDecrement={() => ci.quantity > 1 ? updateQuantity(ci.item.name, ci.quantity - 1) : removeFromCart(ci.item.name)}
                      onIncrement={() => updateQuantity(ci.item.name, ci.quantity + 1)}
                      className="shrink-0"
                    />

                    <div className="font-extrabold text-[0.9rem] text-navy min-w-14 text-right shrink-0">
                      ${(ci.item.price * ci.quantity).toFixed(2)}
                    </div>

                    <button
                      onClick={() => removeFromCart(ci.item.name)}
                      className="bg-transparent border-none text-slate-300 cursor-pointer text-[0.9rem] shrink-0 p-[0.2rem]"
                    >✕</button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-5 border-t border-gray-200 bg-cream shrink-0">
                <div className="flex justify-between text-[0.85rem] text-slate-500 mb-[0.3rem]">
                  <span>Subtotal</span><span>${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[0.85rem] text-slate-500 mb-3">
                  <span>Tax (6% MD)</span><span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-extrabold text-[1.1rem] text-navy mb-4">
                  <span>Total</span><span>${total.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => { closeCart(); navigate('checkout'); }}
                  className="w-full py-[0.9rem] bg-burnt text-white border-none rounded-xl font-extrabold text-base cursor-pointer"
                >
                  Proceed to Checkout →
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
