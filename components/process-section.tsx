"use client";

import { Upload, Cpu, Download, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Upload,
    number: "01",
    title: "Upload",
    description: "Drop your audio file or record directly in the browser. We support all major formats.",
  },
  {
    icon: Cpu,
    number: "02", 
    title: "Process",
    description: "Our AI analyzes the vocal characteristics and applies your chosen voice model.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Refine",
    description: "Fine-tune pitch, formant, and expression with intuitive controls.",
  },
  {
    icon: Download,
    number: "04",
    title: "Export",
    description: "Download in studio-quality formats. Ready for any DAW or platform.",
  },
];

export function ProcessSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
            How It Works
          </div>
          <h2 className="text-4xl md:text-6xl font-serif italic text-foreground">
            Simple <span className="text-accent">Workflow</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-24 left-0 right-0 h-px bg-border hidden lg:block" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative group">
                  {/* Step card */}
                  <div className="text-center lg:text-left">
                    {/* Icon with number */}
                    <div className="relative inline-flex items-center justify-center mb-6">
                      <div className="w-20 h-20 rounded-full border-2 border-border bg-background flex items-center justify-center group-hover:border-accent transition-colors duration-300">
                        <Icon className="w-8 h-8 text-foreground group-hover:text-accent transition-colors" />
                      </div>
                      {/* Number badge */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center">
                        <span className="text-xs font-mono text-accent">{step.number}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-serif italic text-foreground mb-3">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto lg:mx-0">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow for desktop */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-24 -right-2 transform -translate-y-1/2">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-border"
                      >
                        <path
                          d="M9 6L15 12L9 18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
