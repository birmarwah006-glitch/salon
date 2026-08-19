import React, { useEffect, useRef } from 'react';

export default function WaveCanvas() {
  const canvasRef = useRef(null);
  const scrollPosRef = useRef(0);
  const targetScrollPosRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      targetScrollPosRef.current = window.scrollY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });

    let step = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      scrollPosRef.current += (targetScrollPosRef.current - scrollPosRef.current) * 0.08;
      const scrollOffset = scrollPosRef.current * 0.0015;

      step += 0.008;

      const waveCount = 5;
      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath();
        
        const yOffset = (height / (waveCount + 1)) * (i + 1);
        const amplitude = 35 + i * 15 + Math.sin(step + i) * 10;
        const frequency = 0.002 + i * 0.0006;
        const speed = step * (1 + i * 0.2) + scrollOffset * (i % 2 === 0 ? 1.5 : -1.5);

        ctx.moveTo(0, yOffset);

        for (let x = 0; x <= width; x += 10) {
          const curlSin = Math.sin(x * frequency + speed);
          const curlCos = Math.cos(x * (frequency * 1.5) - speed * 0.7);
          const y = yOffset + curlSin * amplitude + curlCos * (amplitude * 0.4);
          ctx.lineTo(x, y);
        }

        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        if (i % 3 === 0) {
          gradient.addColorStop(0, 'rgba(90, 28, 34, 0)');
          gradient.addColorStop(0.5, 'rgba(90, 28, 34, 0.15)');
          gradient.addColorStop(1, 'rgba(229, 184, 188, 0)');
        } else if (i % 3 === 1) {
          gradient.addColorStop(0, 'rgba(229, 184, 188, 0)');
          gradient.addColorStop(0.5, 'rgba(229, 184, 188, 0.25)');
          gradient.addColorStop(1, 'rgba(90, 28, 34, 0)');
        } else {
          gradient.addColorStop(0, 'rgba(122, 42, 50, 0)');
          gradient.addColorStop(0.5, 'rgba(122, 42, 50, 0.12)');
          gradient.addColorStop(1, 'rgba(229, 184, 188, 0)');
        }

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.0;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
    />
  );
}
