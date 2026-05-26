/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class
    class Particle {
      x: number = 0;
      y: number = 0;
      size: number = 0;
      speedX: number = 0;
      speedY: number = 0;
      opacity: number = 0;
      alphaSpeed: number = 0;
      color: string = '';

      constructor() {
        this.reset();
        // Distribute randomly across the screen initially
        this.y = Math.random() * height;
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 20;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() * 0.4 - 0.2);
        this.speedY = -(Math.random() * 0.8 + 0.2); // Go upwards
        this.opacity = Math.random() * 0.5 + 0.1;
        this.alphaSpeed = (Math.random() * 0.01 + 0.002) * (Math.random() > 0.5 ? 1 : -1);

        // Luxury golden color palette
        const goldPalettes = [
          'rgba(255, 242, 190, ', // Light gold
          'rgba(223, 178, 33, ',  // Mid gold
          'rgba(191, 146, 18, ',  // Deep gold
          'rgba(125, 86, 12, '    // Bronze gold
        ];
        this.color = goldPalettes[Math.floor(Math.random() * goldPalettes.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Twinkle effect (fade in and out)
        this.opacity += this.alphaSpeed;
        if (this.opacity <= 0.05 || this.opacity >= 0.8) {
          this.alphaSpeed = -this.alphaSpeed;
        }

        // Reset if goes off screen
        if (this.y < -10 || this.x < -10 || this.x > width + 10) {
          this.reset();
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + Math.max(0.01, this.opacity) + ')';
        ctx.fill();
      }
    }

    const particlesArray: Particle[] = [];
    const particleCount = Math.min(80, Math.floor((width * height) / 20000));

    for (let i = 0; i < particleCount; i++) {
        particlesArray.push(new Particle());
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particlesArray.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
