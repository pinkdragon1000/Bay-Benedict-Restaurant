"use client";
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChronicleButton } from './chronicle-button';

interface TextStyle {
  color?: string;
  fontSize?: string;
  gradient?: string;
}
interface ButtonStyle {
  backgroundColor?: string;
  color?: string;
  borderRadius?: string;
  hoverColor?: string;
  hoverForeground?: string;
}
interface SlideContent {
  title: string;
  image: string;
}
interface DicedHeroSectionProps {
  topText: string;
  mainText: string;
  subMainText: string;
  buttonText: string;
  secondaryButtonText?: string;
  onSecondaryButtonClick?: () => void;
  slides: SlideContent[];
  centerImage?: string;
  centerImageAlt?: string;
  fullscreenGrid?: boolean;
  onMainButtonClick?: () => void;
  onGridImageHover?: (index: number) => void;
  onGridImageClick?: (index: number) => void;
  topTextStyle?: TextStyle;
  mainTextStyle?: TextStyle;
  subMainTextStyle?: TextStyle;
  buttonStyle?: ButtonStyle;
  componentBorderRadius?: string;
  backgroundColor?: string;
  separatorColor?: string;
  maxContentWidth?: string;
  mobileBreakpoint?: number;
  fontFamily?: string;
  isRTL?: boolean;
}

export const DicedHeroSection: React.FC<DicedHeroSectionProps> = ({
  topText,
  mainText,
  subMainText,
  buttonText,
  secondaryButtonText,
  onSecondaryButtonClick,
  slides,
  centerImage,
  centerImageAlt = 'featured',
  fullscreenGrid = false,
  onMainButtonClick,
  onGridImageHover,
  onGridImageClick,
  topTextStyle,
  mainTextStyle,
  subMainTextStyle,
  buttonStyle = {},
  componentBorderRadius = '0px',
  backgroundColor,
  separatorColor = '#005baa',
  maxContentWidth = '1536px',
  mobileBreakpoint = 1000,
  fontFamily = 'inherit',
  isRTL = false,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isRTLCheck = (text: string): boolean => /[֐-׿؀-ۿ܀-ݏ]/.test(text);

  useEffect(() => {
    const checkMobile = () => {
      if (containerRef.current) {
        setIsMobile(containerRef.current.offsetWidth < mobileBreakpoint);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [mobileBreakpoint]);

  const getGradientStyle = (gradient?: string) => {
    if (gradient) {
      return { backgroundImage: gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' };
    }
    return {};
  };

  /* ── FULLSCREEN GRID MODE ─────────────────────────────────── */
  if (fullscreenGrid) {
    return (
      <main
        ref={containerRef}
        className="relative w-full h-full flex-1 overflow-hidden"
        style={{ fontFamily }}
      >
        {/* 2×2 grid — no gap, full viewport */}
        <div className="absolute top-[-20%] bottom-0 left-0 right-0 grid grid-cols-2 grid-rows-2">
          {[slides[3], slides[2], slides[1], slides[0]].map((slide, index) => (
            <div key={index} className="relative overflow-hidden">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                onClick={() => onGridImageClick?.(index)}
                onMouseEnter={() => onGridImageHover?.(index)}
              />
            </div>
          ))}

          {centerImage && (
            <Image
              src={centerImage}
              alt={centerImageAlt}
              width={300}
              height={300}
              className="absolute top-1/2 left-1/2 h-auto z-10 pointer-events-none"
              style={{
                transform: 'translate(-50%, -50%)',
                width: isMobile ? 'clamp(210px, 26vw, 300px)' : 'min(260px, 24vw)',
                filter: 'drop-shadow(0 8px 28px rgba(0,0,0,0.55))',
              }}
            />
          )}
        </div>

        {/* Left-to-right overlay */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{ background: 'linear-gradient(to right, rgba(15,30,60,0.35) 0%, rgba(15,30,60,0.20) 45%, rgba(15,30,60,0.15) 75%, rgba(15,30,60,0.35) 100%)' }}
        />
        {/* Bottom fade so text stays readable */}
        <div
          className="absolute bottom-0 left-0 right-0 z-[1] h-[55%] pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(15,30,60,0.88) 0%, rgba(15,30,60,0.55) 50%, transparent 100%)' }}
        />

        {/* Centered text + buttons */}
        <div
          className={`absolute left-0 right-0 z-[2] flex flex-col items-center text-center ${isMobile ? 'py-3 px-5 pb-5' : 'py-8 px-6'}`}
          style={{
            top: isMobile ? 'calc(43% + min(5.5rem, 16vw))' : undefined,
            bottom: isMobile ? undefined : '3rem',
            backdropFilter: 'blur(2px)',
            WebkitBackdropFilter: 'blur(2px)',
          }}
        >
          {topText && (
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="block mb-2 font-bold"
              style={{
                ...topTextStyle,
                ...getGradientStyle(topTextStyle?.gradient),
                textShadow: '0 2px 16px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.5)',
              }}
            >
              {topText}
            </motion.span>
          )}

          {mainText && (
            <>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="m-0"
                style={{ ...mainTextStyle, fontSize: mainTextStyle?.fontSize }}
              >
                <motion.span className="inline-block" style={{ ...getGradientStyle(mainTextStyle?.gradient) }}>
                  {mainText}
                </motion.span>
              </motion.h1>
              <motion.hr
                initial={{ width: 0 }}
                animate={{ width: '6.25rem' }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-1 border-none self-center my-4"
                style={{ background: separatorColor }}
              />
            </>
          )}

          {!mainText && (
            <motion.hr
              initial={{ width: 0 }}
              animate={{ width: '5rem' }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="h-[3px] border-none self-center mt-[0.6rem] mb-4"
              style={{ background: separatorColor }}
            />
          )}

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: mainText ? 0.3 : 0.2 }}
            className="max-w-[480px]"
            style={{
              ...subMainTextStyle,
              ...getGradientStyle(subMainTextStyle?.gradient),
              textShadow: '0 1px 12px rgba(0,0,0,0.95)',
            }}
          >
            {subMainText}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: mainText ? 0.4 : 0.3 }}
            className="mt-5 flex flex-nowrap justify-center"
            style={{ gap: isMobile ? '0.5rem' : '0.875rem' }}
          >
            <ChronicleButton
              text={buttonText}
              onClick={onMainButtonClick}
              hoverColor={buttonStyle?.hoverColor}
              hoverForeground={buttonStyle?.hoverForeground ?? '#fff'}
              borderRadius={buttonStyle?.borderRadius}
              fontFamily={fontFamily}
              customBackground={buttonStyle?.backgroundColor}
              customForeground={buttonStyle?.color}
              width={isMobile ? '130px' : '170px'}
              fontSize={isMobile ? '0.78rem' : undefined}
            />
            {secondaryButtonText && (
              <ChronicleButton
                text={secondaryButtonText}
                onClick={onSecondaryButtonClick}
                outlined
                customBackground="rgba(255,255,255,0.7)"
                customForeground="#1d3461"
                hoverColor="rgba(255,255,255,0.95)"
                hoverForeground="#1d3461"
                borderRadius={buttonStyle?.borderRadius}
                fontFamily={fontFamily}
                width={isMobile ? '130px' : '170px'}
                fontSize={isMobile ? '0.78rem' : undefined}
                outlinePaddingAdjustment="0px"
              />
            )}
          </motion.div>
        </div>
      </main>
    );
  }

  /* ── STANDARD SIDE-BY-SIDE MODE ──────────────────────────── */
  return (
    <main
      ref={containerRef}
      className="p-8 overflow-hidden flex justify-center items-stretch w-full h-auto relative"
      style={{
        borderRadius: componentBorderRadius,
        backgroundColor,
        flexDirection: isMobile ? 'column' : isRTL ? 'row-reverse' : 'row',
        maxWidth: maxContentWidth,
        margin: '0 auto',
        fontFamily,
      }}
    >
      <div
        className="flex-1 flex flex-col justify-center z-[1]"
        style={{
          marginRight: isMobile ? 0 : isRTL ? 0 : '2rem',
          marginLeft: isMobile ? 0 : isRTL ? '2rem' : 0,
          textAlign: isMobile ? 'center' : isRTL ? 'right' : 'left',
          alignItems: isMobile ? 'center' : isRTL ? 'flex-end' : 'flex-start',
          maxWidth: isMobile ? '100%' : '50%',
          paddingBottom: isMobile ? '2rem' : 0,
        }}
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ ...topTextStyle, ...getGradientStyle(topTextStyle?.gradient), direction: isRTLCheck(topText) ? 'rtl' : 'ltr' }}
        >
          {topText}
        </motion.span>
        {mainText && (
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            style={{ ...mainTextStyle, fontSize: mainTextStyle?.fontSize, direction: isRTLCheck(mainText) ? 'rtl' : 'ltr', textAlign: isMobile ? 'center' : isRTLCheck(mainText) ? 'right' : 'left' }}
          >
            <motion.span className="inline-block" style={{ ...getGradientStyle(mainTextStyle?.gradient) }}>
              {mainText}
            </motion.span>
          </motion.h1>
        )}
        <motion.hr
          initial={{ width: 0 }} animate={{ width: '6.25rem' }} transition={{ duration: 0.5, delay: 0.2 }}
          className="h-1 border-none"
          style={{
            background: separatorColor,
            margin: isMobile ? '1.125rem auto 1.875rem' : '1.125rem 0 1.875rem',
            alignSelf: isMobile ? 'center' : 'flex-start',
          }}
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
          style={{ ...subMainTextStyle, ...getGradientStyle(subMainTextStyle?.gradient) }}
        >
          {subMainText}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-4 flex flex-wrap gap-[0.875rem]"
          style={{ justifyContent: isMobile ? 'center' : isRTL ? 'flex-end' : 'flex-start' }}
        >
          <ChronicleButton text={buttonText} onClick={onMainButtonClick} hoverColor={buttonStyle?.hoverColor} hoverForeground={buttonStyle?.hoverForeground ?? '#fff'} borderRadius={buttonStyle?.borderRadius} fontFamily={fontFamily} customBackground={buttonStyle?.backgroundColor} customForeground={buttonStyle?.color} width="170px" />
          {secondaryButtonText && (
            <ChronicleButton text={secondaryButtonText} onClick={onSecondaryButtonClick} outlined customBackground="rgba(255,255,255,0.7)" customForeground="#1d3461" hoverColor="rgba(255,255,255,0.95)" hoverForeground="#1d3461" borderRadius={buttonStyle?.borderRadius} fontFamily={fontFamily} width="170px" outlinePaddingAdjustment="0px" />
          )}
        </motion.div>
      </div>

      <div
        className="flex-1 flex flex-col relative"
        style={{
          alignItems: isRTL ? 'flex-start' : 'flex-end',
          width: isMobile ? '100%' : '50%',
          paddingLeft: isMobile ? 0 : isRTL ? 0 : '2rem',
          paddingRight: isMobile ? 0 : isRTL ? '2rem' : 0,
        }}
      >
        <div className="grid grid-cols-2 gap-5 w-full aspect-square relative">
          {centerImage && (
            <Image
              src={centerImage}
              alt={centerImageAlt}
              width={300}
              height={300}
              className="absolute top-1/2 left-1/2 h-auto z-10 pointer-events-none w-[40%]"
              style={{
                transform: 'translate(-50%, -50%)',
                filter: 'drop-shadow(0 6px 20px rgba(0,0,0,0.35))',
              }}
            />
          )}
          {[slides[3], slides[2], slides[1], slides[0]].map((slide, index) => (
            <div key={index} className="relative w-full overflow-hidden rounded-[20px]" style={{ paddingBottom: '100%' }}>
              <Image src={slide.image} alt={slide.title} fill className={`warped-image ${['bottom-right', 'bottom-left', 'top-right', 'top-left'][index]} object-cover cursor-pointer`} onClick={() => onGridImageClick?.(index)} onMouseEnter={() => onGridImageHover?.(index)} />
            </div>
          ))}
        </div>
      </div>

    </main>
  );
};
