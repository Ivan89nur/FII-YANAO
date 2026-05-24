"use client";

import React, { useEffect, useRef } from 'react';

export default function AiBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width: number;
    let height: number;

    const particles: Particle[] = [];
    const particleCount = 60;
    const connectionDistance = 200;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 102, 204, 0.3)";
        ctx.fill();
      }
    }

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const init = () => {
      resize();
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const drawAurora = (time: number) => {
      if (!ctx) return;
      
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      const shift1 = Math.sin(time * 0.0002) * 30;
      const shift2 = Math.cos(time * 0.0003) * 30;

      gradient.addColorStop(0, "rgba(0, 102, 204, 0)");
      gradient.addColorStop(0.4, "rgba(0, 102, 204, 0.03)");
      gradient.addColorStop(0.6, "rgba(0, 130, 220, 0.05)");
      gradient.addColorStop(1, "rgba(0, 102, 204, 0)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.6 + shift1);
      ctx.bezierCurveTo(
        width * 0.3, height * 0.3 + shift2,
        width * 0.7, height * 0.8 - shift1,
        width, height * 0.4 + shift2
      );
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();
    };

    const drawGrid = () => {
      if (!ctx) return;
      const gridSize = 80;
      ctx.strokeStyle = "rgba(0, 102, 204, 0.04)";
      ctx.lineWidth = 1;

      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      
      drawGrid();
      drawAurora(time);

      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const opacity = 1 - dist / connectionDistance;
            ctx.strokeStyle = `rgba(0, 102, 204, ${opacity * 0.2})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    init();
    render(0);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}
