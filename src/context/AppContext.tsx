'use client';
import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Screen, CartItem, MenuItem, Preferences, Order } from '@/lib/types';
import { menuItems, categories } from '@/lib/menuData';

const ORDER_TOTALS_KEY = 'bb_order_totals';

interface AppContextType {
  screen: Screen;
  navigate: (screen: Screen) => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  cart: CartItem[];
  addToCart: (item: MenuItem, options?: { upgraded?: boolean }) => void;
  removeFromCart: (itemName: string) => void;
  updateQuantity: (itemName: string, qty: number) => void;
  cartCount: number;
  cartSubtotal: number;
  preferences: Preferences;
  setPreferences: (prefs: Preferences) => void;
  recommendations: MenuItem[];
  setRecommendations: (items: MenuItem[]) => void;
  selectedItem: MenuItem | null;
  selectItem: (item: MenuItem | null) => void;
  activeMenuCategory: string;
  setActiveMenuCategory: (category: string) => void;
  pairingItem: MenuItem | null;
  dismissPairing: () => void;
  addPairingToCart: (options?: { upgraded?: boolean }) => void;
  order: Order | null;
  setOrder: (order: Order) => void;
  clearCart: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<Screen>('landing');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [preferences, setPreferences] = useState<Preferences>({ hungerLevel: null, cravings: [], dietary: [] });
  const [recommendations, setRecommendations] = useState<MenuItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [activeMenuCategory, setActiveMenuCategory] = useState(categories[0]);
  const [pairingItem, setPairingItem] = useState<MenuItem | null>(null);
  const [pairingTimer, setPairingTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [order, setOrderState] = useState<Order | null>(null);

  const setOrder = useCallback((o: Order) => {
    sessionStorage.setItem(ORDER_TOTALS_KEY, JSON.stringify({ tax: o.tax, total: o.total }));
    setOrderState(o);
  }, []);

  const navigate = useCallback((newScreen: Screen) => {
    setScreen(prev => {
      if (prev === 'confirmation' && newScreen !== 'confirmation') {
        sessionStorage.removeItem(ORDER_TOTALS_KEY);
      }
      return newScreen;
    });
    setIsCartOpen(false);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const prepareCartItem = useCallback((item: MenuItem, upgraded = false) => {
    if (!upgraded || !item.spiceUpgrade) return item;

    const upgradeName = item.spiceUpgrade.split('—')[0].trim();
    return {
      ...item,
      name: `${item.name} - ${upgradeName}`,
      description: `${item.description} Upgrade: ${item.spiceUpgrade}.`,
      spiceLevel: Math.max(item.spiceLevel, 3),
      spiceUpgrade: undefined,
    };
  }, []);

  const addItemToCart = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(ci => ci.item.name === item.name);
      if (existing) {
        return prev.map(ci =>
          ci.item.name === item.name ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });

    if (item.pairsWith.length > 0) {
      const pairedName = item.pairsWith[0];
      const paired = menuItems.find(m => m.name === pairedName);
      if (paired) {
        if (pairingTimer) clearTimeout(pairingTimer);
        setPairingItem(paired);
        const t = setTimeout(() => setPairingItem(null), 6000);
        setPairingTimer(t);
      }
    }
  }, [pairingTimer]);

  const addToCart = useCallback((item: MenuItem, options?: { upgraded?: boolean }) => {
    addItemToCart(prepareCartItem(item, options?.upgraded));
  }, [addItemToCart, prepareCartItem]);

  const removeFromCart = useCallback((itemName: string) => {
    setCart(prev => prev.filter(ci => ci.item.name !== itemName));
  }, []);

  const updateQuantity = useCallback((itemName: string, qty: number) => {
    if (qty < 1) {
      setCart(prev => prev.filter(ci => ci.item.name !== itemName));
    } else {
      setCart(prev =>
        prev.map(ci => ci.item.name === itemName ? { ...ci, quantity: qty } : ci)
      );
    }
  }, []);

  const dismissPairing = useCallback(() => {
    if (pairingTimer) clearTimeout(pairingTimer);
    setPairingItem(null);
  }, [pairingTimer]);

  const addPairingToCart = useCallback((options?: { upgraded?: boolean }) => {
    if (pairingItem) {
      addItemToCart(prepareCartItem(pairingItem, options?.upgraded));
      dismissPairing();
    }
  }, [addItemToCart, dismissPairing, pairingItem, prepareCartItem]);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((sum, ci) => sum + ci.quantity, 0);
  const cartSubtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);

  return (
    <AppContext.Provider value={{
      screen, navigate,
      isCartOpen, openCart, closeCart,
      cart, addToCart, removeFromCart, updateQuantity, cartCount, cartSubtotal,
      preferences, setPreferences,
      recommendations, setRecommendations,
      selectedItem, selectItem: setSelectedItem,
      activeMenuCategory, setActiveMenuCategory,
      pairingItem, dismissPairing, addPairingToCart,
      order, setOrder,
      clearCart,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
