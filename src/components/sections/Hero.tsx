import React, { useState } from 'react';
import { ArrowRight, Github, Sparkles, Layers, Cpu, Database } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { AISystemsCore } from '../3d/AISystemsCore';

export const Hero: React.FC = () => {
  const [is3DHovered, setIs3DHovered] = useState(false);

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Subtle background gradient and grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Positioning & Copy */}
          <div className="lg:col-span-7 space-y-7 text-left">
            {/* Top Status & Role Pill */}
            <div className="inline-flex items-center gap-2">
              <Badge variant="mono" className="text-accent py-1 px-3 border-accent/25 bg-accent/5">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse mr-1" />
                AI / ML ENGINEER • BUILDER • PROBLEM SOLVER
              </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.12]">
              I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-emerald-400 to-accent-cyan">intelligent systems</span> that solve real problems.
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
              Third-year B.Tech CSE (AI & ML) student building and deploying end-to-end machine learning systems across classification, NLP, regression, and tabular prediction.
            </p>

            {/* Core Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#work">
                <Button
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  className="shadow-accent-glow font-medium"
                >
                  Explore my work
                </Button>
              </a>

              <a
                href="https://github.com/GowthamV-CoderX"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="secondary"
                  size="lg"
                  icon={<Github className="w-4 h-4" />}
                  iconPosition="left"
                >
                  GitHub ↗
                </Button>
              </a>
            </div>

            {/* Verified Technical Proof Metrics Bar */}
            <div className="pt-8 border-t border-background-border grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="space-y-1">
                <div className="text-2xl font-bold font-mono text-accent">5</div>
                <div className="text-[11px] text-text-muted font-medium uppercase tracking-wider">Verified Projects</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold font-mono text-text-primary">12,205</div>
                <div className="text-[11px] text-text-muted font-medium uppercase tracking-wider">Clean Sessions</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold font-mono text-accent-cyan">98.2%</div>
                <div className="text-[11px] text-text-muted font-medium uppercase tracking-wider">SVM Accuracy</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold font-mono text-accent">0.94</div>
                <div className="text-[11px] text-text-muted font-medium uppercase tracking-wider">NLP F1 Score</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D AI Systems Core */}
          <div 
            className="lg:col-span-5 relative flex items-center justify-center"
            onMouseEnter={() => setIs3DHovered(true)}
            onMouseLeave={() => setIs3DHovered(false)}
          >
            {/* Ambient bounding frame */}
            <div className="relative w-full max-w-lg aspect-square rounded-2xl bg-background-elevated/40 border border-background-border/80 backdrop-blur-xl p-3 flex flex-col justify-between shadow-2xl overflow-hidden group">
              {/* Top Meta Bar */}
              <div className="flex items-center justify-between px-3 py-2 border-b border-background-border/50 text-[11px] font-mono text-text-muted z-10">
                <div className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-accent" />
                  <span>AI SYSTEMS COMPUTATIONAL CORE</span>
                </div>
                <div className="flex items-center gap-1.5 text-accent">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
                  <span>LIVE 3D</span>
                </div>
              </div>

              {/* 3D Canvas Mount */}
              <div className="flex-1 w-full h-full relative">
                <AISystemsCore isHovered={is3DHovered} />
              </div>

              {/* Bottom Pipeline Micro-Pill */}
              <div className="px-3 py-2 border-t border-background-border/50 flex items-center justify-between text-[10px] font-mono text-text-muted z-10 bg-background/60 backdrop-blur-md rounded-b-xl">
                <div className="flex items-center gap-2">
                  <Database className="w-3 h-3 text-accent" />
                  <span>DATA</span>
                  <span>→</span>
                  <Layers className="w-3 h-3 text-accent-cyan" />
                  <span>INTELLIGENCE</span>
                  <span>→</span>
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  <span>DECISION</span>
                </div>
                <span className="hidden sm:inline text-text-dark">drag / move cursor</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
