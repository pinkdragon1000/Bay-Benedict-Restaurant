'use client';
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { MenuItem } from '@/lib/types';
import { useApp } from '@/context/AppContext';
import { QuantityStepper } from './QuantityStepper';

interface MenuItemCardProps {
  item: MenuItem;
  index?: number;
}

export function MenuItemCard({ item, index = 0 }: MenuItemCardProps) {
  const { addToCart, removeFromCart, updateQuantity, selectItem, cart } = useApp();
  const cartItem = cart.find(ci => ci.item.name === item.name);
  const inCart = Boolean(cartItem);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.05)] flex flex-col cursor-pointer transition-shadow duration-200"
      onClick={() => selectItem(item)}
      whileHover={{ boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}
    >
      {item.image && (
        <div className="h-[140px] overflow-hidden shrink-0 relative">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 300px"
            className="object-cover"
          />
        </div>
      )}

      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1 pr-3">
            <div className="font-bold text-[0.95rem] text-navy mb-[0.2rem]">
              {item.name}
              {item.spiceLevel > 0 && <span className="ml-[0.35rem] text-[0.7rem]">{'🌶'.repeat(item.spiceLevel)}</span>}
            </div>
            <p className="text-[0.8rem] text-slate-500 leading-[1.4] m-0">
              {item.description}
            </p>
          </div>
          <div className="font-extrabold text-base text-navy shrink-0">
            ${item.price.toFixed(2)}
          </div>
        </div>

        <div className="flex flex-wrap gap-[0.3rem] mb-3">
          {item.tags.map(tag => (
            <span key={tag} className="text-[0.65rem] py-[0.1rem] px-[0.45rem] bg-slate-100 rounded-[1rem] text-slate-600 font-semibold">
              {tag}
            </span>
          ))}
        </div>

        {item.spiceUpgrade ? (() => {
          const [upgradeName, upgradeDesc] = item.spiceUpgrade!.split('—').map(p => p.trim());
          const upgradedItemName = `${item.name} - ${upgradeName}`;
          const standardCartItem = cart.find(ci => ci.item.name === item.name);
          const upgradedCartItem = cart.find(ci => ci.item.name === upgradedItemName);
          return (
            <div className="mt-auto bg-[#fff8f6] border border-[#fed7d7] rounded-[0.625rem] py-[0.55rem] px-[0.65rem] flex flex-col gap-[0.4rem]" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.74rem] font-bold text-slate-500">Standard</span>
                <div className="shrink-0 w-30">
                  {standardCartItem ? (
                    <QuantityStepper size="sm" quantity={standardCartItem.quantity}
                      onDecrement={() => standardCartItem.quantity > 1 ? updateQuantity(item.name, standardCartItem.quantity - 1) : removeFromCart(item.name)}
                      onIncrement={() => addToCart(item, { upgraded: false })}
                      className="w-full justify-between"
                    />
                  ) : (
                    <button onClick={() => addToCart(item, { upgraded: false })} className="w-full h-[30px] bg-navy text-white border-none rounded-xl font-bold text-[0.72rem] cursor-pointer flex items-center justify-center">+ Add to Cart</button>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-[0.74rem] font-bold text-burnt">
                    {upgradeName} {'🌶'.repeat(Math.min(item.spiceLevel + 1, 3))}
                  </div>
                  {upgradeDesc && <div className="text-[0.67rem] text-slate-500 leading-[1.3]">{upgradeDesc}</div>}
                </div>
                <div className="shrink-0 w-30">
                  {upgradedCartItem ? (
                    <QuantityStepper size="sm" quantity={upgradedCartItem.quantity}
                      onDecrement={() => upgradedCartItem.quantity > 1 ? updateQuantity(upgradedItemName, upgradedCartItem.quantity - 1) : removeFromCart(upgradedItemName)}
                      onIncrement={() => addToCart(item, { upgraded: true })}
                      className="w-full justify-between"
                    />
                  ) : (
                    <button onClick={() => addToCart(item, { upgraded: true })} className="w-full h-[30px] bg-navy text-white border-none rounded-xl font-bold text-[0.72rem] cursor-pointer flex items-center justify-center">+ Add to Cart</button>
                  )}
                </div>
              </div>
            </div>
          );
        })() : (
          <div className="mt-auto flex gap-2">
            {inCart ? (
              <div className="flex-1" onClick={e => e.stopPropagation()}>
                <QuantityStepper
                  quantity={cartItem!.quantity}
                  onDecrement={() => cartItem!.quantity > 1 ? updateQuantity(item.name, cartItem!.quantity - 1) : removeFromCart(item.name)}
                  onIncrement={() => addToCart(item)}
                  className="w-full"
                />
              </div>
            ) : (
              <button
                onClick={(event) => { event.stopPropagation(); addToCart(item); }}
                className="flex-1 bg-navy text-white border-none rounded-xl py-[0.6rem] font-bold text-[0.85rem] cursor-pointer transition-[background] duration-200"
              >+ Add to Cart</button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
