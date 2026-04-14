'use client';

import { useEffect, useRef } from 'react';

export default function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    // Get canvas element with null check
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Get 2D rendering context with null check
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Store context in ref for safety
    contextRef.current = ctx;

    let W: number = window.innerWidth;
    let H: number = window.innerHeight;

    // Define Node class with all methods
    class Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      baseAlpha: number;

      constructor() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.r = Math.random() * 1.5 + 0.5;
        this.baseAlpha = Math.random() * 0.3 + 0.1;
      }

      update(): void {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > W) this.vx *= -1;
        if (this.y < 0 || this.y > H) this.vy *= -1;

        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          const force = ((150 - dist) / 150) * 0.02;
          this.vx += dx * force;
          this.vy += dy * force;
        }

        this.vx *= 0.99;
        this.vy *= 0.99;
      }

      draw(context: CanvasRenderingContext2D): void {
        context.beginPath();
        context.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(220,38,38,${this.baseAlpha})`;
        context.fill();
      }
    }

    // Use Node class type
    const nodes: Node[] = [];
    const mouse = { x: -999, y: -999 };

    // Resize function with canvas null check
    function resize(): void {
      const currentCanvas = canvasRef.current; // Get fresh reference
      if (!currentCanvas) return; // Null check here!
      
      W = currentCanvas.width = window.innerWidth;
      H = currentCanvas.height = window.innerHeight;
    }
    
    resize();
    window.addEventListener('resize', resize);

    // Create nodes
    const nodeCount = Math.min(80, Math.floor((W * H) / 15000));
    for (let i = 0; i < nodeCount; i++) {
      nodes.push(new Node());
    }

    // Draw connection lines between nodes
    function drawLines(context: CanvasRenderingContext2D): void {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 160) {
            context.beginPath();
            context.moveTo(nodes[i].x, nodes[i].y);
            context.lineTo(nodes[j].x, nodes[j].y);
            const alpha = (1 - dist / 160) * 0.08;
            context.strokeStyle = `rgba(220,38,38,${alpha})`;
            context.lineWidth = 0.5;
            context.stroke();
          }
        }
      }
    }

    let animationFrameId: number;

    // Main animation loop
    function animateCanvas(): void {
      // Get stored context with null check
      const context = contextRef.current;
      if (!context) return;

      context.clearRect(0, 0, W, H);

      // Create radial gradient for vignette effect
      const grad = context.createRadialGradient(
        W / 2,
        H / 2,
        0,
        W / 2,
        H / 2,
        Math.max(W, H) * 0.7
      );
      grad.addColorStop(0, 'rgba(30,5,5,0)');
      grad.addColorStop(1, 'rgba(5,0,0,0.8)');
      context.fillStyle = grad;
      context.fillRect(0, 0, W, H);

      // Update and draw each node
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update();
        nodes[i].draw(context);
      }
      
      drawLines(context);
      
      animationFrameId = requestAnimationFrame(animateCanvas);
    }
    
    animateCanvas();

    // Mouse event handlers
    const handleMouseMove = (e: MouseEvent): void => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    
    const handleMouseLeave = (): void => {
      mouse.x = -999;
      mouse.y = -999;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Cleanup on unmount
    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      
      contextRef.current = null;
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="bgCanvas" />
      <div className="scan-line" />
      <div className="grid-overlay" />

      {/* Corner brackets */}
      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />

      {/* Dropping blocks */}
      <div className="dropping-blocks">
        {Array.from({ length: 25 }).map((_, index) => (
          <div
            key={`dblock-${index}`}
            className="dblock"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 8 + 6}s`,
              animationDelay: `${Math.random() * 10}s`,
              width: `${Math.random() * 3 + 2}px`,
              height: `${Math.random() * 3 + 2}px`,
            }}
          />
        ))}
      </div>

      {/* Blinking dots */}
      <div className="blink-layer">
        {Array.from({ length: 30 }).map((_, index) => (
          <div
            key={`bdot-${index}`}
            className="bdot"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Hex particles */}
      <div className="hex-particles">
        {['⬡', '⟐', '◇', '△', '⬢', '⊕'].map((char, index) => (
          <div
            key={`hex-${index}`}
            className="hex"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 15 + 12}s`,
              animationDelay: `${Math.random() * 15}s`,
              fontSize: `${Math.random() * 10 + 10}px`,
            }}
          >
            {char}
          </div>
        ))}
      </div>
    </>
  );
}