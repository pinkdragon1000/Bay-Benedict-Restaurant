'use client';
import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { menuItems } from '@/lib/menuData';
import { QuantityStepper } from './QuantityStepper';

const CATEGORY_IMAGES: Record<string, string> = {
  'The Staples': '/menu-images/the-bay-benedict.png',
  'Heavy Iron Skillets': '/menu-images/heavyweight-steak-crab.png',
  'Traditional Rations': '/menu-images/crab-cake-biscuit.png',
  'Light Catch': '/menu-images/crab-citrus-salad.png',
  'Sides & Provisions': '/menu-images/cast-iron-potatoes.png',
  'Beverages': '/menu-images/boathouse-bloody-mary.png',
};

const TAG_LABELS: Record<string, string> = {
  V: 'Vegetarian', VG: 'Vegan', GF: 'Gluten-Free', DF: 'Dairy-Free',
  NF: 'Nut-Free', SF: 'Shellfish-Free', PF: 'Pork-Free',
};

export function ItemDetailModal() {
  const { selectedItem, selectItem, addToCart, removeFromCart, updateQuantity, cart } = useApp();

  const cartItem = selectedItem ? cart.find(ci => ci.item.name === selectedItem.name) : null;
  const inCart = Boolean(cartItem);
  const pairedItems = selectedItem
    ? selectedItem.pairsWith.map(name => menuItems.find(m => m.name === name)).filter(Boolean)
    : [];
  const heroImage = selectedItem
    ? (selectedItem.image || CATEGORY_IMAGES[selectedItem.category] || CATEGORY_IMAGES['The Staples'])
    : '';

  return (
    <AnimatePresence>
      {selectedItem && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => selectItem(null)}
            className="fixed inset-0 bg-black/50 z-[150]"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[151] flex items-center justify-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="w-[560px] max-w-[94vw] max-h-[88vh] bg-cream rounded-[1.25rem] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.25)] pointer-events-auto flex flex-col"
          >
            {/* Hero image */}
            <div className="relative h-[200px] shrink-0">
              <Image src={heroImage} alt={selectedItem.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(29,52,97,0.8)_0%,transparent_60%)]" />
              <button
                onClick={() => selectItem(null)}
                className="absolute top-3 right-3 bg-white/90 border-none rounded-full w-8 h-8 cursor-pointer flex items-center justify-center text-[0.9rem] text-navy font-bold"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-5">
                <div className="text-[0.7rem] text-[#aed6f1] mb-[0.2rem]">{selectedItem.category}</div>
                <h2 className="text-[1.35rem] font-extrabold text-white m-0">{selectedItem.name}</h2>
              </div>
            </div>

            {/* Content */}
            <div className="py-5 px-6 overflow-y-auto flex-1">
              <div className="flex items-center justify-between mb-[0.875rem]">
                <span className="text-[1.6rem] font-extrabold text-burnt">
                  ${selectedItem.price.toFixed(2)}
                </span>
                {selectedItem.spiceLevel > 0 && (
                  <div className="flex items-center gap-1">
                    <span className="text-base">{'🌶'.repeat(selectedItem.spiceLevel)}</span>
                    <span className="text-[0.75rem] text-slate-500">
                      {['', 'Mild kick', 'Medium heat', 'Fiery'][selectedItem.spiceLevel]}
                    </span>
                  </div>
                )}
              </div>

              <p className="text-gray-700 leading-[1.7] mb-4 text-[0.9rem]">
                {selectedItem.description}
              </p>


              {selectedItem.tags.length > 0 && (
                <div className="mb-4">
                  <div className="text-[0.75rem] font-bold text-slate-500 mb-[0.4rem] uppercase tracking-[0.05em]">Dietary</div>
                  <div className="flex flex-wrap gap-[0.4rem]">
                    {selectedItem.tags.map(tag => (
                      <span key={tag} className="py-1 px-[0.65rem] rounded-[2rem] bg-[#e8f4fd] text-navy text-[0.78rem] font-semibold">
                        {TAG_LABELS[tag] || tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {pairedItems.length > 0 && (
                <div className="mb-5">
                  <div className="text-[0.75rem] font-bold text-slate-500 mb-[0.4rem] uppercase tracking-[0.05em]">Pairs Well With</div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[0.65rem]">
                    {pairedItems.map(paired => {
                      if (!paired) return null;

                      const pairingImage = paired.image || CATEGORY_IMAGES[paired.category] || CATEGORY_IMAGES['The Staples'];

                      return (
                        <div key={paired.name} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                          <div className="flex gap-[0.65rem] p-[0.65rem]">
                            <div className="w-16 h-16 rounded-[0.55rem] overflow-hidden relative shrink-0 bg-gray-200">
                              <Image
                                src={pairingImage}
                                alt={paired.name}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex justify-between gap-2 mb-[0.2rem]">
                                <div className="font-extrabold text-[0.82rem] text-navy leading-tight">
                                  {paired.name}
                                  {paired.spiceLevel > 0 && <span className="ml-[0.3rem] text-[0.65rem]">{'🌶'.repeat(paired.spiceLevel)}</span>}
                                </div>
                                <div className="font-extrabold text-[0.8rem] text-burnt shrink-0">
                                  ${paired.price.toFixed(2)}
                                </div>
                              </div>
                              <p className="text-slate-500 text-[0.72rem] leading-[1.35] m-0">
                                {paired.description}
                              </p>
                            </div>
                          </div>

                          {paired.spiceUpgrade ? (() => {
                            const [upgradeName, upgradeDesc] = paired.spiceUpgrade!.split('—').map(p => p.trim());
                            const upgradedItemName = `${paired.name} - ${upgradeName}`;
                            const standardCartItem = cart.find(ci => ci.item.name === paired.name);
                            const upgradedCartItem = cart.find(ci => ci.item.name === upgradedItemName);
                            return (
                              <div className="border-t border-[#fed7d7] bg-[#fff8f6] py-2 px-[0.65rem] pb-[0.65rem] flex flex-col gap-[0.45rem]">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[0.74rem] font-bold text-slate-500">Standard</span>
                                  <div className="shrink-0 w-30">
                                    {standardCartItem ? (
                                      <QuantityStepper size="sm" quantity={standardCartItem.quantity}
                                        onDecrement={() => standardCartItem.quantity > 1 ? updateQuantity(paired.name, standardCartItem.quantity - 1) : removeFromCart(paired.name)}
                                        onIncrement={() => addToCart(paired, { upgraded: false })}
                                        className="w-full justify-between"
                                      />
                                    ) : (
                                      <button onClick={() => addToCart(paired, { upgraded: false })} className="w-full h-[30px] bg-navy text-white border-none rounded-xl font-bold text-[0.72rem] cursor-pointer flex items-center justify-center">+ Add to Cart</button>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex-1 min-w-0">
                                    <div className="text-[0.74rem] font-bold text-burnt">
                                      {upgradeName} {'🌶'.repeat(Math.min(paired.spiceLevel + 1, 3))}
                                    </div>
                                    {upgradeDesc && <div className="text-[0.67rem] text-slate-500 leading-[1.3]">{upgradeDesc}</div>}
                                  </div>
                                  <div className="shrink-0 w-30">
                                    {upgradedCartItem ? (
                                      <QuantityStepper size="sm" quantity={upgradedCartItem.quantity}
                                        onDecrement={() => upgradedCartItem.quantity > 1 ? updateQuantity(upgradedItemName, upgradedCartItem.quantity - 1) : removeFromCart(upgradedItemName)}
                                        onIncrement={() => addToCart(paired, { upgraded: true })}
                                        className="w-full justify-between"
                                      />
                                    ) : (
                                      <button onClick={() => addToCart(paired, { upgraded: true })} className="w-full h-[30px] bg-navy text-white border-none rounded-xl font-bold text-[0.72rem] cursor-pointer flex items-center justify-center">+ Add to Cart</button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })() : (() => {
                            const pairedCartItem = cart.find(ci => ci.item.name === paired.name);
                            return (
                              <div className="px-[0.65rem] pb-[0.65rem]">
                                {pairedCartItem ? (
                                  <QuantityStepper
                                    size="sm"
                                    borderRadius="0.75rem"
                                    quantity={pairedCartItem.quantity}
                                    onDecrement={() => pairedCartItem.quantity > 1 ? updateQuantity(paired.name, pairedCartItem.quantity - 1) : removeFromCart(paired.name)}
                                    onIncrement={() => addToCart(paired)}
                                    className="w-full"
                                  />
                                ) : (
                                  <button
                                    onClick={() => addToCart(paired)}
                                    className="w-full bg-navy text-white border-none rounded-xl p-2 font-extrabold text-[0.76rem] cursor-pointer"
                                  >+ Add to Cart</button>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
            <div className="py-[0.85rem] px-6 pb-4 border-t border-gray-200 bg-white shrink-0 shadow-[0_-8px_24px_rgba(29,52,97,0.08)]">
              {selectedItem.spiceUpgrade ? (() => {
                const [upgradeName, upgradeDesc] = selectedItem.spiceUpgrade!.split('—').map(p => p.trim());
                const upgradedItemName = `${selectedItem.name} - ${upgradeName}`;
                const standardCartItem = cart.find(ci => ci.item.name === selectedItem.name);
                const upgradedCartItem = cart.find(ci => ci.item.name === upgradedItemName);
                return (
                  <div className="flex flex-col gap-[0.6rem]">
                    <div className="flex items-center gap-3">
                      <span className="flex-1 text-sm font-bold text-slate-500">Standard</span>
                      <div className="shrink-0 w-[9.5rem]">
                        {standardCartItem ? (
                          <QuantityStepper size="md" borderRadius="0.75rem" quantity={standardCartItem.quantity}
                            onDecrement={() => standardCartItem.quantity > 1 ? updateQuantity(selectedItem.name, standardCartItem.quantity - 1) : removeFromCart(selectedItem.name)}
                            onIncrement={() => addToCart(selectedItem, { upgraded: false })}
                            className="w-full"
                          />
                        ) : (
                          <button onClick={() => addToCart(selectedItem, { upgraded: false })} className="w-full py-[0.65rem] bg-navy text-white border-none rounded-xl font-extrabold text-[0.9rem] cursor-pointer">+ Add to Cart</button>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1">
                        <div className="text-sm font-bold text-burnt">
                          {upgradeName} {'🌶'.repeat(Math.min(selectedItem.spiceLevel + 1, 3))}
                        </div>
                        {upgradeDesc && <div className="text-[0.75rem] text-slate-500">{upgradeDesc}</div>}
                      </div>
                      <div className="shrink-0 w-[9.5rem]">
                        {upgradedCartItem ? (
                          <QuantityStepper size="md" borderRadius="0.75rem" quantity={upgradedCartItem.quantity}
                            onDecrement={() => upgradedCartItem.quantity > 1 ? updateQuantity(upgradedItemName, upgradedCartItem.quantity - 1) : removeFromCart(upgradedItemName)}
                            onIncrement={() => addToCart(selectedItem, { upgraded: true })}
                            className="w-full"
                          />
                        ) : (
                          <button onClick={() => addToCart(selectedItem, { upgraded: true })} className="w-full py-[0.65rem] bg-navy text-white border-none rounded-xl font-extrabold text-[0.9rem] cursor-pointer">+ Add to Cart</button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })() : (
                inCart ? (
                  <QuantityStepper size="lg" borderRadius="1rem" quantity={cartItem!.quantity}
                    onDecrement={() => cartItem!.quantity > 1 ? updateQuantity(selectedItem.name, cartItem!.quantity - 1) : removeFromCart(selectedItem.name)}
                    onIncrement={() => addToCart(selectedItem)}
                    className="w-full"
                  />
                ) : (
                  <button onClick={() => addToCart(selectedItem)}
                    className="w-full py-[0.9rem] bg-navy text-white border-none rounded-xl font-extrabold text-base cursor-pointer"
                  >+ Add to Cart</button>
                )
              )}
            </div>
          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
