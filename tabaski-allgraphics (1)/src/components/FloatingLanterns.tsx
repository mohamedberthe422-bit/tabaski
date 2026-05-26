/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface LanternProps {
  className?: string;
  delay?: number;
  duration?: number;
  scale?: number;
  glowColor?: string;
}

export function SingleLantern({ className = '', delay = 0, duration = 5, scale = 1, glowColor = 'rgba(250, 229, 132, 0.4)' }: LanternProps) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [-12, 12, -12] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      style={{ scale }}
      className={`relative flex flex-col items-center select-none ${className}`}
    >
      {/* Thread */}
      <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-gold-600/70 to-gold-400" />

      {/* Hanging ring */}
      <div className="w-5 h-5 rounded-full border border-gold-400 flex items-center justify-center -mt-0.5 bg-transparent">
        <div className="w-2.5 h-2.5 rounded-full border border-gold-500/50" />
      </div>

      {/* Cap / Dome */}
      <div className="w-10 h-3 bg-gradient-to-r from-gold-800 via-gold-400 to-gold-800 rounded-t-full -mt-0.5 border-b border-gold-900/30" />

      {/* Intricate Dome connector */}
      <div className="w-7 h-2 bg-gradient-to-r from-gold-700 via-gold-300 to-gold-700 border-x border-gold-900/40" />

      {/* Lantern Main Glass Frame */}
      <div className="relative w-12 h-16 bg-gradient-to-b from-black/80 to-black/60 border border-gold-500 rounded-[12px] flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(223,178,33,0.15)]">
        {/* Lattice Pattern SVG */}
        <div className="absolute inset-x-0 inset-y-1 opacity-25 flex justify-around">
          <div className="w-0.5 h-full bg-gold-400" />
          <div className="w-0.5 h-full bg-gold-400" />
          <div className="w-0.5 h-full bg-gold-400" />
        </div>
        <div className="absolute inset-y-0 inset-x-1 opacity-25 flex flex-col justify-around">
          <div className="h-0.5 w-full bg-gold-400" />
          <div className="h-0.5 w-full bg-gold-400" />
        </div>

        {/* Glow & Candle Flickering */}
        <div 
          className="absolute w-6 h-10 rounded-full blur-[6px] opacity-70 animate-pulse bg-gold-400/80"
          style={{ 
            boxShadow: `0 0 20px 8px ${glowColor}`,
            animationDuration: `${1.5 + Math.random() * 1.5}s`
          }}
        />

        {/* Candle Core */}
        <div className="absolute bottom-2 w-3 h-5 bg-gradient-to-t from-gold-400 to-white rounded-t-full opacity-90 shadow-lg flex flex-col items-center">
          {/* Flame wick */}
          <div className="w-1 h-2 bg-amber-500/80 rounded-t-full -mt-1.5 animate-bounce" />
        </div>

        {/* Crescent Star overlay on Glass */}
        <div className="absolute text-gold-300 pointer-events-none opacity-40 text-[9px] font-bold select-none">
          ☪
        </div>
      </div>

      {/* Bottom Cap */}
      <div className="w-10 h-2 bg-gradient-to-r from-gold-800 via-gold-400 to-gold-800 rounded-b-md" />

      {/* Hanging fringe / tassel */}
      <div className="w-2 h-4 bg-gradient-to-b from-gold-400 to-transparent rounded-full mt-0.5" />
    </motion.div>
  );
}

export default function FloatingLanterns() {
  return (
    <div className="absolute inset-x-0 top-0 h-96 pointer-events-none overflow-hidden z-10 select-none">
      {/* Left Lantern (Large) */}
      <SingleLantern
        className="absolute left-4 sm:left-12 -top-8"
        delay={0.2}
        duration={5.5}
        scale={0.95}
      />

      {/* Far Left Lantern (Mini / Deep) */}
      <SingleLantern
        className="absolute left-24 sm:left-32 -top-12 opacity-40 blur-[0.5px]"
        delay={1.5}
        duration={6.2}
        scale={0.6}
        glowColor="rgba(223, 178, 33, 0.2)"
      />

      {/* Right Lantern (Large) */}
      <SingleLantern
        className="absolute right-4 sm:right-12 -top-4"
        delay={0.8}
        duration={4.8}
        scale={1}
      />

      {/* Far Right Lantern (Mini / Deep) */}
      <SingleLantern
        className="absolute right-24 sm:right-32 -top-14 opacity-50 blur-[0.5px]"
        delay={1.9}
        duration={5.8}
        scale={0.65}
        glowColor="rgba(223, 178, 33, 0.2)"
      />
    </div>
  );
}
