"use client";

import { useState, useRef } from "react";
import { Play, Pause, Volume2 } from "lucide-react";

const showcaseItems = [
  {
    title: "Music Production",
    subtitle: "Vocal Layering",
    description:
      "Create rich harmonies by cloning and transforming a single vocal take into full choir arrangements.",
    waveformColor: "bg-accent",
  },
  {
    title: "Content Creation",
    subtitle: "Character Voices",
    description:
      "Bring characters to life with distinct, consistent voice personalities for your podcasts and videos.",
    waveformColor: "bg-foreground",
  },
  {
    title: "Game Development",
    subtitle: "NPC Dialogue",
    description:
      "Generate thousands of unique NPC voices from a single voice actor, saving time and budget.",
    waveformColor: "bg-accent",
  },
];

function WaveformVisual({
  color,
  isPlaying,
}: {
  color: string;
  isPlaying: boolean;
}) {
  return (
    <div className="flex items-center gap-[1px] h-16">
      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={i}
          className={`w-1 ${color} rounded-full transition-all duration-150`}
          style={{
            height: isPlaying
              ? `${Math.sin(i * 0.3) * 30 + 50 + Math.random() * 20}%`
              : `${Math.sin(i * 0.2) * 20 + 30}%`,
            opacity: isPlaying ? 1 : 0.4,
            transform: isPlaying ? `scaleY(${0.8 + Math.random() * 0.4})` : "scaleY(1)",
          }}
        />
      ))}
    </div>
  );
}

function ShowcaseCard({ item, index }: { item: (typeof showcaseItems)[0]; index: number }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="group relative">
      {/* Card */}
      <div className="relative p-8 md:p-12 rounded-2xl border border-border bg-card/20 backdrop-blur-sm overflow-hidden">
        {/* Large number background */}
        <div className="absolute -top-8 -right-4 text-[12rem] font-serif italic text-border/20 leading-none select-none">
          {index + 1}
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-8">
            <div>
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-2">
                {item.subtitle}
              </div>
              <h3 className="text-3xl md:text-4xl font-serif italic text-foreground">
                {item.title}
              </h3>
            </div>

            {/* Play button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                isPlaying
                  ? "bg-accent border-accent text-accent-foreground"
                  : "border-border text-foreground hover:border-accent hover:text-accent"
              }`}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-1" />
              )}
            </button>
          </div>

          {/* Waveform */}
          <div className="mb-8">
            <WaveformVisual color={item.waveformColor} isPlaying={isPlaying} />
          </div>

          {/* Progress bar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
              <div
                className={`h-full ${item.waveformColor} rounded-full transition-all duration-500`}
                style={{ width: isPlaying ? "45%" : "0%" }}
              />
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {isPlaying ? "1:23" : "0:00"} / 3:12
            </span>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ShowcaseSection() {
  return (
    <section className="relative py-32 px-6 bg-card/30">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Use Cases
            </div>
            <h2 className="text-4xl md:text-5xl font-serif italic text-foreground">
              Endless <span className="text-accent">Possibilities</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Volume2 className="w-4 h-4" />
            <span className="text-sm font-mono">Click to preview</span>
          </div>
        </div>

        {/* Showcase grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {showcaseItems.map((item, index) => (
            <ShowcaseCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
