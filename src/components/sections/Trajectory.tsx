import React from 'react';
import { Cpu, Code2, Lightbulb, Check } from 'lucide-react';
import { journeyTimeline, focusPillars } from '../../data/timeline';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

export const Trajectory: React.FC = () => {
  const pillarIcons = [Cpu, Code2, Lightbulb];

  return (
    <section id="trajectory" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl pb-12 border-b border-background-border">
          <div className="flex items-center gap-2">
            <Badge variant="mono">05 / TRAJECTORY & ROADMAP</Badge>
            <span className="text-xs text-text-muted font-mono">GROWTH VECTOR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            Trajectory Over Résumé
          </h2>
          <p className="text-base text-text-secondary">
            Tracking velocity, discipline, and practical milestones from initial coding foundations to end-to-end ML system deployments.
          </p>
        </div>

        {/* Visual Timeline (2024 -> 2025 -> 2026 -> NEXT) */}
        <div className="mt-12 relative">
          {/* Vertical Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-background-border via-accent/40 to-accent-cyan/40" />

          <div className="space-y-12">
            {journeyTimeline.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isCurrent = item.year === '2026';
              const isNext = item.year === 'NEXT';

              return (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Card */}
                  <div className="w-full md:w-1/2">
                    <Card
                      hoverEffect={true}
                      className={`p-6 sm:p-7 space-y-4 ${
                        isCurrent
                          ? 'border-accent/40 bg-background-elevated/90 shadow-accent-glow'
                          : isNext
                          ? 'border-accent-cyan/40 bg-background-elevated/80'
                          : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-xl font-extrabold ${isCurrent ? 'text-accent' : isNext ? 'text-accent-cyan' : 'text-text-primary'}`}>
                          {item.year}
                        </span>
                        <Badge variant={isCurrent ? 'accent' : isNext ? 'cyan' : 'default'} size="sm">
                          {item.badge}
                        </Badge>
                      </div>

                      <h3 className="text-lg font-bold text-text-primary">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {item.description}
                      </p>

                      <ul className="space-y-2 pt-2 border-t border-background-border/50">
                        {item.achievements.map((ach, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-2 text-xs text-text-secondary">
                            <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${isCurrent ? 'text-accent' : isNext ? 'text-accent-cyan' : 'text-text-muted'}`} />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>

                  {/* Center Node Indicator */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center w-9 h-9 rounded-full bg-background-elevated border-2 border-accent/60 z-10">
                    <span className={`w-2.5 h-2.5 rounded-full ${isCurrent ? 'bg-accent animate-ping' : isNext ? 'bg-accent-cyan' : 'bg-accent'}`} />
                  </div>

                  {/* Empty Spacer */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Current Focus Section (Three Pillars) */}
        <div className="mt-24 pt-16 border-t border-background-border">
          <div className="space-y-3 max-w-2xl pb-10">
            <div className="flex items-center gap-2">
              <Badge variant="mono">06 / CURRENT FOCUS</Badge>
              <span className="text-xs text-text-muted font-mono">WHERE I'M GOING NEXT</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
              Three Pillars of Growth
            </h3>
            <p className="text-sm sm:text-base text-text-secondary">
              Strategic technical competencies I am actively advancing every single day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focusPillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || Cpu;

              return (
                <Card
                  key={idx}
                  hoverEffect={true}
                  className="p-6 sm:p-8 space-y-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xl font-bold text-text-primary">
                        {pillar.title}
                      </h4>
                      <div className="text-xs font-mono text-accent">
                        {pillar.tagline}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Core concepts checklist */}
                  <div className="space-y-2 pt-4 border-t border-background-border/60">
                    <div className="text-[11px] font-mono text-text-muted uppercase">Focus Areas</div>
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.coreConcepts.map((concept, cIdx) => (
                        <Badge key={cIdx} variant="mono" size="sm">
                          {concept}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
