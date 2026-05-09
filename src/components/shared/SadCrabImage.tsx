'use client';
import React from 'react';
import Image from 'next/image';

interface SadCrabImageProps {
  size?: number;
  marginBottom?: string;
}

export function SadCrabImage({ size = 256, marginBottom = '1rem' }: SadCrabImageProps) {
  return (
    <div style={{ width: size, height: size, marginBottom }} className="relative mx-auto">
      <Image
        src="/sadcrab.png"
        alt="Sad crab"
        fill
        sizes={`${size}px`}
        className="object-contain"
      />
    </div>
  );
}
