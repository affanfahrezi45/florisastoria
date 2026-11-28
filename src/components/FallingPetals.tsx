/**
 * @file FallingPetals.tsx
 * Efek Animasi Kelopak Bunga Jatuh (Falling Petals) Berwarna Merah, Pink, dan Putih
 * Menggunakan HTML5 Canvas 60FPS yang ringan, GPU-friendly, ramah memori,
 * serta mendukung interaksi embusan angin kursor dan aksesibilitas prefers-reduced-motion.
 */

import React, { useEffect, useRef } from 'react';

export interface FallingPetalsProps {
  readonly isEnabled?: boolean;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swaySpeed: number;
  swayAngle: number;
  swayRadius: number;
  rotation: number;
  rotationSpeed: number;
  flip: number;
  flipSpeed: number;
  colorType: 'red' | 'pink' | 'white';
  baseColor: string;
  highlightColor: string;
  shadowColor: string;
  opacity: number;
}

// Palet warna merah, pink, dan putih romantis sesuai permintaan
const PETAL_COLOR_PRESETS = [
  // 1. Kemerahan / Merah Mawar (Crimson Rose & Deep Ruby)
  {
    type: 'red' as const,
    base: '#E11D48',
    highlight: '#FB7185',
    shadow: '#9F1239',
  },
  {
    type: 'red' as const,
    base: '#C5304B',
    highlight: '#F43F5E',
    shadow: '#881337',
  },
  {
    type: 'red' as const,
    base: '#DC2626',
    highlight: '#F87171',
    shadow: '#991B1B',
  },

  // 2. Pink Romantis / Merah Muda (Cherry Blossom & Rose Quartz)
  {
    type: 'pink' as const,
    base: '#F472B6',
    highlight: '#FBCFE8',
    shadow: '#DB2777',
  },
  {
    type: 'pink' as const,
    base: '#FB7185',
    highlight: '#FFE4E6',
    shadow: '#E11D48',
  },
  {
    type: 'pink' as const,
    base: '#FF85A1',
    highlight: '#FFF0F5',
    shadow: '#D84A75',
  },

  // 3. Putih Kelopak / Melati & Mawar Putih (Porcelain Petal White)
  {
    type: 'white' as const,
    base: '#FFFFFF',
    highlight: '#FFFFFF',
    shadow: '#FCE7F3', // bayangan pink lembut agar tampak anggun di atas kanvas putih
  },
  {
    type: 'white' as const,
    base: '#FFF5F7',
    highlight: '#FFFFFF',
    shadow: '#FBCFE8',
  },
  {
    type: 'white' as const,
    base: '#FDF2F4',
    highlight: '#FFFFFF',
    shadow: '#F9A8D4',
  },
] as const;

export const FallingPetals: React.FC<FallingPetalsProps> = ({ isEnabled = true }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isEnabled) return;

    // Cek preferensi aksesibilitas pengguna (prefers-reduced-motion)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Kepadatan kelopak disesuaikan dengan lebar layar
    const petalCount = Math.min(Math.floor((width * height) / 28000), 45);
    const petals: Petal[] = [];

    // Lacak posisi kursor untuk efek hembusan angin interaktif
    let mouseX = -1000;
    let mouseY = -1000;

    const createPetal = (initialY?: number): Petal => {
      const preset = PETAL_COLOR_PRESETS[Math.floor(Math.random() * PETAL_COLOR_PRESETS.length)];
      const size = Math.random() * 8 + 10; // 10px - 18px

      return {
        x: Math.random() * width,
        y: initialY !== undefined ? initialY : Math.random() * height - height,
        size,
        speedY: Math.random() * 1.2 + 0.9, // 0.9 - 2.1 px/frame
        speedX: (Math.random() - 0.5) * 0.6,
        swaySpeed: Math.random() * 0.02 + 0.015,
        swayAngle: Math.random() * Math.PI * 2,
        swayRadius: Math.random() * 1.5 + 1.0,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        flip: Math.random() * Math.PI,
        flipSpeed: Math.random() * 0.03 + 0.02,
        colorType: preset.type,
        baseColor: preset.base,
        highlightColor: preset.highlight,
        shadowColor: preset.shadow,
        opacity: Math.random() * 0.25 + 0.7, // 0.7 - 0.95
      };
    };

    // Inisialisasi awal kelopak bunga tersebar di layar
    for (let i = 0; i < petalCount; i++) {
      petals.push(createPetal(Math.random() * height));
    }

    const handleResize = (): void => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent): void => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = (): void => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    // Fungsi penggambaran bentuk kurva organik kelopak bunga
    const drawPetalShape = (
      context: CanvasRenderingContext2D,
      petal: Petal
    ): void => {
      const s = petal.size;
      const flipScale = Math.sin(petal.flip);

      context.save();
      context.translate(petal.x, petal.y);
      context.rotate(petal.rotation);
      context.scale(1, flipScale); // Simulasi 3D berputar di udara

      context.beginPath();
      context.moveTo(0, -s);
      // Lengkungan sisi kanan kelopak
      context.bezierCurveTo(s * 0.85, -s * 0.5, s * 0.8, s * 0.8, 0, s);
      // Lengkungan sisi kiri kelopak
      context.bezierCurveTo(-s * 0.8, s * 0.8, -s * 0.85, -s * 0.5, 0, -s);
      context.closePath();

      // Gradasi warna lembut pada permukaan kelopak
      const gradient = context.createRadialGradient(
        0,
        -s * 0.3,
        s * 0.1,
        0,
        0,
        s * 1.1
      );
      gradient.addColorStop(0, petal.highlightColor);
      gradient.addColorStop(0.65, petal.baseColor);
      gradient.addColorStop(1, petal.shadowColor);

      context.fillStyle = gradient;
      context.globalAlpha = petal.opacity;

      // Garis tepi halus tipis agar kelopak putih tetap tampak kontras di background terang
      if (petal.colorType === 'white') {
        context.shadowColor = 'rgba(244, 114, 182, 0.35)';
        context.shadowBlur = 4;
        context.strokeStyle = 'rgba(244, 114, 182, 0.4)';
        context.lineWidth = 0.75;
        context.stroke();
      } else if (petal.colorType === 'red') {
        context.shadowColor = 'rgba(159, 18, 57, 0.25)';
        context.shadowBlur = 3;
      } else {
        context.shadowColor = 'rgba(251, 113, 133, 0.25)';
        context.shadowBlur = 3;
      }

      context.fill();

      // Guratan urat halus di tengah kelopak
      context.beginPath();
      context.moveTo(0, -s * 0.7);
      context.quadraticCurveTo(s * 0.1, 0, 0, s * 0.75);
      context.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      context.lineWidth = 0.6;
      context.stroke();

      context.restore();
    };

    // Siklus animasi frame utama
    const render = (): void => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const petal = petals[i];

        // Pembaruan sudut dan pergerakan gelombang goyangan (sway)
        petal.swayAngle += petal.swaySpeed;
        const currentSwayX = Math.sin(petal.swayAngle) * petal.swayRadius;

        petal.y += petal.speedY;
        petal.x += petal.speedX + currentSwayX;
        petal.rotation += petal.rotationSpeed;
        petal.flip += petal.flipSpeed;

        // Interaksi embusan angin saat kursor mendekati kelopak bunga
        const dx = petal.x - mouseX;
        const dy = petal.y - mouseY;
        const distSq = dx * dx + dy * dy;
        const interactionRadius = 90;

        if (distSq < interactionRadius * interactionRadius && distSq > 0) {
          const dist = Math.sqrt(distSq);
          const force = (interactionRadius - dist) / interactionRadius;
          petal.x += (dx / dist) * force * 3.5;
          petal.y += (dy / dist) * force * 2.0;
          petal.rotation += (dx > 0 ? 1 : -1) * 0.05;
        }

        // Gambar kelopak bunga
        drawPetalShape(ctx, petal);

        // Jika kelopak jatuh melewati dasar layar atau keluar ke sisi, reset ke atas layar
        if (petal.y > height + 25 || petal.x < -30 || petal.x > width + 30) {
          petals[i] = createPetal(-20);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-20"
      aria-hidden="true"
      style={{
        width: '100vw',
        height: '100vh',
      }}
    />
  );
};

export default FallingPetals;
