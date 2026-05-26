/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import confetti from 'canvas-confetti';

// Create a safe, main-thread-only confetti instance to prevent Web Worker errors in sandboxed iframes (e.g. Vercel, AI Studio)
const safeConfetti = confetti.create(null, {
  resize: true,
  useWorker: false
});

export function fireGoldConfetti() {
  // Fire festive gold and silver colors from both bottom corners
  const duration = 2000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

  const randomInRange = (min: number, max: number) => {
    return Math.random() * (max - min) + min;
  };

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // golden colors
    const colors = ['#fff2be', '#dfb221', '#bf9212', '#7d560c', '#ffffff', '#d4af37'];

    safeConfetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: randomInRange(0.7, 0.9) },
      colors
    });
    safeConfetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: randomInRange(0.7, 0.9) },
      colors
    });
  }, 250);
}

export function fireCenterBurst() {
  const colors = ['#fff2be', '#dfb221', '#bf9212', '#a47b10', '#ffffff'];
  
  // Center blast
  safeConfetti({
    particleCount: 120,
    spread: 100,
    origin: { y: 0.6 },
    colors,
    scalar: 1.2,
    gravity: 1.1
  });

  // Small sparkles
  setTimeout(() => {
    safeConfetti({
      particleCount: 60,
      angle: 60,
      spread: 45,
      origin: { x: 0, y: 0.6 },
      colors
    });
    safeConfetti({
      particleCount: 60,
      angle: 120,
      spread: 45,
      origin: { x: 1, y: 0.6 },
      colors
    });
  }, 300);
}
