'use client';
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { menuItems } from '@/lib/menuData';
import { QuantityStepper } from '@/components/shared/QuantityStepper';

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

export function ItemDetailScreen() {
  const { selectedItem, navigate, addToCart, removeFromCart, updateQuantity, cart } = useApp();
  if (!selectedItem) { navigate('menu'); return null; }

  const cartItem = cart.find(ci => ci.item.name === selectedItem.name);
  const inCart = Boolean(cartItem);
  const pairedItems = selectedItem.pairsWith
    .map(name => menuItems.find(m => m.name === name))
    .filter(Boolean);

  const heroImage = CATEGORY_IMAGES[selectedItem.category] || CATEGORY_IMAGES['The Staples'];

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero image */}
      <div className="relative h-[260px] overflow-hidden">
        <Image src={heroImage} alt={selectedItem.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(29,52,97,0.8)_0%,transparent_60%)]" />
        <button
          onClick={() => navigate('menu')}
          className="absolute top-4 left-4 bg-white/90 border-none rounded-[2rem] py-2 px-4 font-semibold cursor-pointer text-[0.85rem] text-navy flex items-center gap-[0.3rem]"
        >
          ← Back
        </button>
        <div className="absolute bottom-4 left-6">
          <div className="text-[0.75rem] text-[#aed6f1] mb-[0.2rem]">{selectedItem.category}</div>
          <h1 className="text-2xl font-extrabold text-white m-0">{selectedItem.name}</h1>
        </div>
      </div>

      <div className="p-6 max-w-[600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Price + spice */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[1.75rem] font-extrabold text-burnt">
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

          <p className="text-gray-700 leading-[1.7] mb-5 text-[0.975rem]">
            {selectedItem.description}
          </p>

          {selectedItem.spiceUpgrade && (
            <div className="bg-[#fff5f2] border border-[#fca5a5] rounded-xl py-3 px-4 mb-5">
              <span className="font-bold text-burnt text-[0.85rem]">🌶🌶🌶 Upgrade available: </span>
              <span className="text-[0.85rem] text-gray-700">{selectedItem.spiceUpgrade}</span>
            </div>
          )}

          {/* Tags */}
          <div className="mb-6">
            <div className="text-[0.8rem] font-bold text-slate-500 mb-2 uppercase tracking-[0.05em]">Dietary</div>
            <div className="flex flex-wrap gap-2">
              {selectedItem.tags.map(tag => (
                <span key={tag} className="py-[0.3rem] px-3 rounded-[2rem] bg-[#e8f4fd] text-navy text-[0.8rem] font-semibold">
                  {TAG_LABELS[tag] || tag}
                </span>
              ))}
            </div>
          </div>

          {/* Pairs with */}
          {pairedItems.length > 0 && (
            <div className="mb-6">
              <div className="text-[0.8rem] font-bold text-slate-500 mb-2 uppercase tracking-[0.05em]">Pairs Well With</div>
              <div className="flex flex-col gap-2">
                {pairedItems.map(paired => {
                  if (!paired) return null;
                  const pairedCartItem = cart.find(ci => ci.item.name === paired.name);
                  return (
                    <div key={paired.name} className="flex items-center justify-between bg-white border border-gray-200 rounded-xl py-[0.6rem] px-4 gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-[0.9rem] text-navy">{paired.name}</div>
                        <div className="text-slate-500 text-[0.85rem]">${paired.price.toFixed(2)}</div>
                      </div>
                      {pairedCartItem ? (
                        <QuantityStepper
                          size="sm"
                          borderRadius="0.6rem"
                          quantity={pairedCartItem.quantity}
                          onDecrement={() => pairedCartItem.quantity > 1 ? updateQuantity(paired.name, pairedCartItem.quantity - 1) : removeFromCart(paired.name)}
                          onIncrement={() => addToCart(paired)}
                          className="shrink-0"
                        />
                      ) : (
                        <button
                          onClick={() => addToCart(paired)}
                          className="bg-navy text-white border-none rounded-[0.6rem] py-[0.4rem] px-3 font-bold text-[0.8rem] cursor-pointer shrink-0"
                        >+ Add</button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Add to cart */}
          {inCart ? (
            <QuantityStepper
              size="lg"
              borderRadius="1rem"
              quantity={cartItem!.quantity}
              onDecrement={() => cartItem!.quantity > 1 ? updateQuantity(selectedItem.name, cartItem!.quantity - 1) : removeFromCart(selectedItem.name)}
              onIncrement={() => addToCart(selectedItem)}
              className="w-full"
            />
          ) : (
            <button
              onClick={() => addToCart(selectedItem)}
              className="w-full p-4 bg-navy text-white border-none rounded-xl font-extrabold text-[1.05rem] cursor-pointer"
            >+ Add to Cart</button>
          )}
        </motion.div>
      </div>
    </div>
  );
}
