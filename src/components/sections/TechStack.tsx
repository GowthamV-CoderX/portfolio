import React from 'react';
import { Terminal, Database, BrainCircuit, Server, CheckCircle2 } from 'lucide-react';
import { skillCategories } from '../../data/skills';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

export const TechStack: React.FC = () => {
  const categoryIcons = {
    'Machine Learning': BrainCircuit,
    'Data & Analytics': Database,
    'Programming': Terminal,
    'Engineering & Systems': Server,
  };

  return (
    <section id="stack" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl pb-12 border-b border-background-border">
          <div className="flex items-center gap-2">
            <Badge variant="mono">03 / TECHNICAL STACK</Badge>
            <span className="text-xs text-text-muted font-mono">EVIDENCE-BASED TOOLING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
            Technologies Grounded in Evidence
          </h2>
          <p className="text-base text-text-secondary">
            No arbitrary percentage bars or vanity ratings. Every technology listed below is demonstrated through real project implementations, reproducible pipelines, and shipped systems.
          </p>
        </div>

        {/* Stack Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.title as keyof typeof categoryIcons] || Terminal;

            return (
              <Card
                key={idx}
                hoverEffect={true}
                className="p-6 sm:p-8 space-y-6"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-background-border/60">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-xl font-bold text-text-primary">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-xs text-text-secondary pt-1">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills with Evidence */}
                <div className="space-y-3">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-lg bg-background-surface/70 border border-background-border/70 hover:border-background-border-hover transition-colors space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                          <span className="text-xs font-bold text-text-primary font-mono">{skill.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                          {skill.role}
                        </span>
                      </div>
                      <p className="text-[11px] text-text-secondary pl-5 leading-relaxed">
                        {skill.evidence}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};
