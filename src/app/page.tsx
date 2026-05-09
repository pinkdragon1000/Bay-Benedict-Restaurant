'use client';
import { useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from '@/context/AppContext';
import { DicedHeroSection } from '@/components/ui/diced-hero-section';
import { Header } from '@/components/shared/Header';
import { CartSidebar } from '@/components/shared/CartSidebar';
import { CartButton } from '@/components/shared/CartButton';
import { ItemDetailModal } from '@/components/shared/ItemDetailModal';
import { PairingToast } from '@/components/shared/PairingToast';
import { PreferenceScreen } from '@/components/screens/PreferenceScreen';
import { RecommendationsScreen } from '@/components/screens/RecommendationsScreen';
import { MenuScreen } from '@/components/screens/MenuScreen';

import { CartScreen } from '@/components/screens/CartScreen';
import { CheckoutScreen } from '@/components/screens/CheckoutScreen';
import { ConfirmationScreen } from '@/components/screens/ConfirmationScreen';


function AppShell() {
  const { screen, navigate } = useApp();
  const showHeader = screen !== 'landing';
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [screen]);

  return (
    <div className="h-dvh flex flex-col">
      {showHeader && <Header />}
      {!showHeader && (
        <div className="fixed top-4 right-4 z-50">
          <CartButton />
        </div>
      )}
      <div
        ref={scrollContainerRef}
        data-app-scroll-container
        className="flex-1 overflow-y-auto flex flex-col"
      >
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, y: screen === 'landing' ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className={screen === 'landing' ? 'flex-1 flex flex-col' : ''}
        >
          {screen === 'landing' && (
            <div className="flex-1 flex flex-col">
              <DicedHeroSection
                fullscreenGrid
                topText="Chesapeake's Finest Brunch"
                mainText=""
                subMainText="Bold crab, cast-iron skillets, and Old Bay — every plate is a story of the bay."
                buttonText="Help Me Choose"
                secondaryButtonText="Browse Menu"
                onMainButtonClick={() => navigate('preferences')}
                onSecondaryButtonClick={() => navigate('menu')}
                centerImage="/crab-mascot.png"
                centerImageAlt="Bay Benedict mascot"
                slides={[
                  {
                    title: "The Bay Benedict",
                    image: "/menu-images/the-bay-benedict.png",
                  },
                  {
                    title: "The Boathouse Bloody Mary",
                    image: "/menu-images/boathouse-bloody-mary.png",
                  },
                  {
                    title: "Crab Cakes & Coffee",
                    image: "/menu-images/crab-cakes-coffee.png",
                  },
                  {
                    title: "Harbor Hash",
                    image: "/menu-images/harbor-hash.png",
                  },
                ]}
                topTextStyle={{ color: '#f5e6c8', fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}
                mainTextStyle={{
                  fontSize: '4.5rem',
                  gradient: 'linear-gradient(45deg, var(--diced-hero-section-main-gradient-from), var(--diced-hero-section-main-gradient-to))',
                }}
                subMainTextStyle={{ color: '#eddfc4' }}
                buttonStyle={{
                  backgroundColor: 'var(--diced-hero-section-button-bg)',
                  color: 'var(--diced-hero-section-button-fg)',
                  borderRadius: '2rem',
                  hoverColor: '#d4603a',
                  hoverForeground: '#ffffff',
                }}
                separatorColor="var(--diced-hero-section-separator)"
                mobileBreakpoint={1200}
                fontFamily="Arial, sans-serif"
              />
            </div>
          )}
          {screen === 'preferences' && <PreferenceScreen />}
          {screen === 'recommendations' && <RecommendationsScreen />}
          {screen === 'menu' && <MenuScreen />}

          {screen === 'cart' && <CartScreen />}
          {screen === 'checkout' && <CheckoutScreen />}
          {screen === 'confirmation' && <ConfirmationScreen />}
        </motion.div>
      </AnimatePresence>
      <footer className="bg-navy text-white/70 text-center p-4 text-[0.8rem] tracking-[0.02em] shrink-0">
        <span className="text-[#f5e6c8] font-bold">Bay Benedict</span>
        {'  ·  '}
        14 Harbor Way, Annapolis, MD 21401
        {'  ·  '}
        <a href="tel:+14105550182" className="text-inherit no-underline">(410) 555-0182</a>
      </footer>
      </div>
      <ItemDetailModal />
      <CartSidebar />
      <PairingToast />
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
