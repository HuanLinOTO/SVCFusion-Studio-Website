"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

function AuraField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let animationId: number;
    let time = 0;

    const draw = () => {
      time += 0.008;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height * 0.48;

      // Single expanding breath ring - slow and deliberate
      const breathPhase = (Math.sin(time * 0.8) + 1) / 2;
      const baseRadius = Math.min(canvas.width, canvas.height) * 0.25;
      const breathRadius = baseRadius + breathPhase * baseRadius * 0.3;
      
      // Outer glow - very subtle
      const outerGlow = ctx.createRadialGradient(
        centerX, centerY, breathRadius * 0.8,
        centerX, centerY, breathRadius * 1.8
      );
      outerGlow.addColorStop(0, "rgba(180, 220, 100, 0.03)");
      outerGlow.addColorStop(1, "rgba(180, 220, 100, 0)");
      ctx.beginPath();
      ctx.arc(centerX, centerY, breathRadius * 1.8, 0, Math.PI * 2);
      ctx.fillStyle = outerGlow;
      ctx.fill();

      // Main ring - single, elegant
      ctx.beginPath();
      ctx.arc(centerX, centerY, breathRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(180, 220, 100, ${0.15 + breathPhase * 0.1})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inner subtle glow
      const innerGlow = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, breathRadius * 0.6
      );
      innerGlow.addColorStop(0, "rgba(255, 255, 255, 0.04)");
      innerGlow.addColorStop(0.5, "rgba(180, 220, 100, 0.02)");
      innerGlow.addColorStop(1, "rgba(180, 220, 100, 0)");
      ctx.beginPath();
      ctx.arc(centerX, centerY, breathRadius * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = innerGlow;
      ctx.fill();

      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
    />
  );
}

export function HeroSection() {
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-24">
      <AuraField />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background pointer-events-none" />

      {/* Content */}
      <div 
        className={`relative z-10 max-w-6xl mx-auto text-center transition-all duration-1000 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-sm text-muted-foreground font-mono tracking-wide">
            AI Voice Synthesis Platform
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl lg:text-[8rem] font-serif italic leading-[0.9] tracking-tight mb-6">
          <span className="block text-balance">
            <span className="text-foreground">Your Voice,</span>
          </span>
          <span className="block text-accent">Reimagined</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-16 leading-relaxed">
          SVCFusion Studio transforms vocal recordings with next-generation AI.
          Create, blend, and shape voices with unprecedented precision.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="group bg-foreground text-background hover:bg-accent hover:text-accent-foreground px-8 py-6 text-base"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <Play
              className={`w-4 h-4 mr-2 transition-transform ${isHovered ? "scale-110" : ""}`}
            />
            Start Creating
            <ArrowRight
              className={`w-4 h-4 ml-2 transition-transform ${isHovered ? "translate-x-1" : ""}`}
            />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-border text-foreground hover:bg-card px-8 py-6 text-base bg-transparent"
          >
            View Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 pt-12 border-t border-border max-w-xl mx-auto">
          {[
            { value: "50K+", label: "Creators" },
            { value: "1M+", label: "Voices Generated" },
            { value: "0.3s", label: "Latency" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-serif italic text-foreground">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground font-mono uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-border to-transparent" />
      </div>
    </section>
  );
}
