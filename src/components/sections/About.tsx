import React from 'react';
import { Hammer } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

export const About: React.FC = () => {
  const engineeringCycle = [
    { label: 'Learn', desc: 'Acquire what is necessary for the problem' },
    { label: 'Understand', desc: 'Internalize theoretical & mathematical mechanics' },
    { label: 'Build', desc: 'Write functional, modular, clean code' },
    { label: 'Break', desc: 'Stress-test edge cases & test data leakage' },
    { label: 'Debug', desc: 'Diagnose root causes with instrumentation' },
    { label: 'Ship', desc: 'Package and deploy live accessible systems' },
    { label: 'Improve', desc: 'Refine metrics, latency, and architecture' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background-subtle/50 border-t border-background-border">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent-cyan/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Narrative & Philosophy */}
          <div className="lg:col-span-7 space-y-7">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="mono">04 / PHILOSOPHY & BACKGROUND</Badge>
                <span className="text-xs text-text-muted font-mono">CORE IDENTITY</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
                Still early. Already building.
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-text-secondary leading-relaxed">
              <p>
                I am a third-year Computer Science and Engineering (AI & ML) student at Nalla Malla Reddy Engineering College (NMREC), graduating in 2028.
              </p>
              <p>
                My goal is not simply to master algorithms on paper, but to become an engineer who can reliably navigate the complete lifecycle of technical products:
              </p>
            </div>

            {/* Progression Flow Pill */}
            <div className="p-4 rounded-xl bg-background-elevated border border-background-border flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-text-primary">
              <span className="text-accent font-bold">Problem</span>
              <span className="text-text-muted">→</span>
              <span>Idea</span>
              <span className="text-text-muted">→</span>
              <span>Prototype</span>
              <span className="text-text-muted">→</span>
              <span className="text-accent-cyan font-bold">System</span>
              <span className="text-text-muted">→</span>
              <span className="text-accent font-bold">Deployment</span>
            </div>

            {/* The Builder Mindset */}
            <div className="p-6 rounded-2xl bg-background-elevated/70 border border-background-border/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-accent font-bold uppercase tracking-wider">
                <Hammer className="w-4 h-4" />
                <span>The Engineering Approach</span>
              </div>
              <p className="text-sm sm:text-base text-text-primary font-mono italic leading-relaxed">
                "Learn what is necessary. Understand it deeply. Build it. Break it. Debug it. Ship it. Improve it."
              </p>
              <p className="text-xs text-text-secondary leading-relaxed pt-1">
                No shortcuts, no inflated claims. Just disciplined iteration on data, models, APIs, and real software constraints.
              </p>
            </div>
          </div>

          {/* Right Column: Engineering Cycle & Academic Context */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="p-6 sm:p-7 space-y-6">
              <div className="flex items-center justify-between border-b border-background-border/60 pb-4">
                <div className="space-y-0.5">
                  <div className="text-xs font-mono text-accent uppercase">Academic Context</div>
                  <div className="text-base font-bold text-text-primary">B.Tech CSE (AI & ML)</div>
                </div>
                <Badge variant="outline" size="sm">2024 – 2028</Badge>
              </div>

              <div className="space-y-2 text-xs text-text-secondary">
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Institution:</span>
                  <span className="text-text-primary font-medium">Nalla Malla Reddy Eng. College</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Current Status:</span>
                  <span className="text-text-primary font-medium">3rd Year Undergraduate</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Expected Graduation:</span>
                  <span className="text-accent font-mono font-bold">2028</span>
                </div>
              </div>

              {/* Step-by-Step Cycle */}
              <div className="space-y-2.5 pt-3 border-t border-background-border/60">
                <div className="text-xs font-mono text-text-muted uppercase">Continuous Engineering Loop</div>
                <div className="space-y-2">
                  {engineeringCycle.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs">
                      <span className="font-mono text-accent font-bold w-5">{idx + 1}.</span>
                      <div>
                        <span className="font-semibold text-text-primary">{item.label}</span>
                        <span className="text-text-muted"> — {item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

        </div>

      </div>
    </section>
  );
};
