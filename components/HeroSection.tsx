'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  fadeIn,
  smoothTransition,
  getDelayedTransition,
  scaleOnHover,
  scaleOnTap,
  getAccessibleVariants,
  getAccessibleTransition,
} from '@/utils/animations';

interface HeroSectionProps {
  title: string;
  tagline?: string;
  subtitle: string;
  ctaText: string;
  imageUrl?: string;
  onCtaClick: () => void;
}

export default function HeroSection({
  title,
  tagline,
  subtitle,
  ctaText,
  imageUrl,
  onCtaClick,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-label="Hero section"
      className={`bg-primary-white text-primary-black flex items-center justify-center px-3 sm:px-6 lg:px-8 ${imageUrl ? 'pt-20 pb-6 tablet:pt-28 tablet:pb-10' : 'min-h-screen py-4'}`}
    >
      <div className={`mx-auto w-full ${imageUrl ? 'max-w-6xl grid grid-cols-1 tablet:grid-cols-2 gap-4 tablet:gap-12 items-center' : 'max-w-4xl'}`}>
        {imageUrl && (
          <motion.div
            className="order-2 tablet:order-1 relative w-full max-w-[220px] mobile:max-w-[260px] tablet:max-w-md mx-auto aspect-square"
            variants={getAccessibleVariants(fadeIn)}
            initial="initial"
            animate="animate"
            transition={getAccessibleTransition(getDelayedTransition(0.1))}
          >
            <Image
              src={imageUrl}
              alt="Sonny Surendran, Fractional COO"
              fill
              sizes="(min-width: 768px) 448px, 260px"
              className="object-cover shadow-2xl"
              priority
            />
          </motion.div>
        )}
        <div className="order-1 tablet:order-2 text-center contents tablet:block">
        <motion.div
          className="order-1 mb-1 tablet:mb-6"
          variants={getAccessibleVariants(fadeIn)}
          initial="initial"
          animate="animate"
          transition={getAccessibleTransition(smoothTransition)}
        >
          <Image
            src="/logo.png"
            alt="COOforRent"
            width={250}
            height={83}
            priority
            className="h-auto w-full max-w-[200px] tablet:max-w-[250px] mx-auto"
          />
          {tagline && (
            <p className="mt-2 tablet:mt-4 text-xl mobile:text-2xl tablet:text-4xl font-bold uppercase tracking-wide text-primary-black text-center">
              {tagline}
            </p>
          )}
        </motion.div>
        <motion.p
          className="order-3 text-center text-base mobile:text-lg tablet:text-3xl mb-4 tablet:mb-8 text-neutral-gray800 leading-relaxed px-1"
          variants={getAccessibleVariants(fadeIn)}
          initial="initial"
          animate="animate"
          transition={getAccessibleTransition(getDelayedTransition(0.2))}
        >
          {subtitle}
        </motion.p>
        <motion.button
          onClick={onCtaClick}
          aria-label="Get in touch with us"
          className="order-4 mx-auto block bg-primary-black text-primary-white px-8 py-4 text-base font-semibold transition-all duration-200 min-h-[44px] hover:bg-neutral-gray900 hover:shadow-lg active:bg-neutral-gray800 focus:outline-none focus:ring-2 focus:ring-primary-black focus:ring-offset-2 focus:ring-offset-primary-white touch-target"
          variants={getAccessibleVariants(fadeIn)}
          initial="initial"
          animate="animate"
          transition={getAccessibleTransition(getDelayedTransition(0.4))}
          whileHover={scaleOnHover}
          whileTap={scaleOnTap}
        >
          {ctaText}
        </motion.button>
        </div>
      </div>
    </section>
  );
}
