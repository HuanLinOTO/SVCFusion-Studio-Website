"use client";

import { Mic, Wand2, Layers, Zap, Music, Globe } from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: Mic,
    title: "Voice Cloning",
    description:
      "Capture any voice with just seconds of audio. Our AI learns timbre, accent, and emotional nuance.",
    accent: "from-accent/20 to-transparent",
  },
  {
    icon: Wand2,
    title: "Real-time Conversion",
    description:
      "Transform your voice live with sub-300ms latency. Perfect for streaming and live performances.",
    accent: "from-foreground/10 to-transparent",
  },
  {
    icon: Layers,
    title: "Multi-track Fusion",
    description:
      "Blend multiple voice models into unique hybrid voices. Create sounds never heard before.",
    accent: "from-accent/20 to-transparent",
  },
  {
    icon: Zap,
    title: "Zero Latency Mode",
    description:
      "Direct hardware integration for professional studios. Experience real-time without compromise.",
    accent: "from-foreground/10 to-transparent",
  },
  {
    icon: Music,
    title: "Pitch & Formant Control",
    description:
      "Fine-tune every aspect of the output. Professional-grade controls for audio engineers.",
    accent: "from-accent/20 to-transparent",
  },
  {
    icon: Globe,
    title: "Multi-language Support",
    description:
      "Train and convert in 50+ languages. Preserve pronunciation while transforming voice identity.",
    accent: "from-foreground/10 to-transparent",
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = feature.icon;

  return (
    <div
      className="group relative p-8 rounded-lg border border-border bg-card/30 backdrop-blur-sm transition-all duration-500 hover:border-accent/50 hover:bg-card/50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient background */}
      <div
        className={`absolute inset-0 rounded-lg bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Number */}
        <div className="absolute -top-4 -right-2 text-6xl font-serif italic text-border/50 select-none">
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-full border border-border flex items-center justify-center mb-6 transition-all duration-300 ${isHovered ? "bg-accent border-accent" : "bg-card"}`}
        >
          <Icon
            className={`w-5 h-5 transition-colors ${isHovered ? "text-accent-foreground" : "text-foreground"}`}
          />
        </div>

        {/* Title */}
        <h3 className="text-xl font-serif italic text-foreground mb-3">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed">
          {feature.description}
        </p>

        {/* Learn more link */}
        <div
          className={`mt-6 text-sm font-mono text-accent transition-all duration-300 ${isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
        >
          Learn more →
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section className="relative py-32 px-6">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="inline-block font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
            Features
          </div>
          <h2 className="text-4xl md:text-6xl font-serif italic text-foreground mb-6">
            The Future of
            <br />
            <span className="text-accent">Voice Synthesis</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Professional-grade tools powered by state-of-the-art AI, designed
            for creators who demand perfection.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
