"use client";

import { ArrowRight, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function CTASection() {
  const [email, setEmail] = useState("");

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background" />
      
      {/* Floating music notes decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['♪', '♫', '♩', '♬', '♭', '♮'].map((note, i) => (
          <span
            key={i}
            className="absolute text-4xl text-accent/10 animate-float font-serif"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {note}
          </span>
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-accent/30 bg-accent/10 mb-8">
          <Headphones className="w-10 h-10 text-accent" />
        </div>

        {/* Headline */}
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif italic text-foreground mb-6 leading-tight">
          Ready to Transform
          <br />
          <span className="text-accent">Your Sound?</span>
        </h2>

        {/* Subtitle */}
        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-12">
          Join thousands of creators already using SVCFusion Studio to push the boundaries of what's possible with voice.
        </p>

        {/* Email signup */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-8">
          <div className="relative flex-1 w-full">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-14 px-6 rounded-full bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors font-mono text-sm"
            />
          </div>
          <Button
            size="lg"
            className="h-14 px-8 rounded-full bg-foreground text-background hover:bg-accent hover:text-accent-foreground transition-all group whitespace-nowrap"
          >
            Get Early Access
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground font-mono">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Free to start
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            No credit card required
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Cancel anytime
          </span>
        </div>
      </div>
    </section>
  );
}
