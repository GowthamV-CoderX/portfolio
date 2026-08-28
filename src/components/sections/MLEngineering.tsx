import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, AlertCircle, Wrench, Sparkles, Check } from 'lucide-react';
import { mlPipelineStages } from '../../data/mlPipeline';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const MLEngineering: React.FC = () => {
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(0);
  const activeStage = mlPipelineStages[selectedStageIndex];

  return (
    <section id="engineering" className="py-24 relative overflow-hidden bg-background-subtle/40 border-y border-background-border/60">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-2">
            <Badge variant="mono">02 / SYSTEMS ARCHITECTURE</Badge>
            <span className="text-xs text-text-muted font-mono">END-TO-END DISCIPLINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
            Beyond the notebook.
          </h2>
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
            Building a model is only one part of the job. I care about what happens before and after training. Machine learning delivers value only when engineered as an integrated, robust software pipeline.
          </p>
        </div>

        {/* Interactive 10-Stage Pipeline Horizontal Stepper */}
        <div className="mt-12">
          <div className="p-2 sm:p-3 rounded-2xl bg-background-elevated/80 border border-background-border backdrop-blur-xl">
            <div className="text-[11px] font-mono text-text-muted px-3 py-2 flex items-center justify-between">
              <span>INTERACTIVE 10-STAGE ML PIPELINE ARCHITECTURE</span>
              <span className="text-accent font-semibold">STAGE {activeStage.step} OF 10: {activeStage.title}</span>
            </div>

            {/* Stepper buttons grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-1.5 pt-1">
              {mlPipelineStages.map((stage, idx) => {
                const isActive = selectedStageIndex === idx;
                const isPast = idx < selectedStageIndex;

                return (
                  <button
                    key={stage.id}
                    onClick={() => setSelectedStageIndex(idx)}
                    className={`relative p-2.5 rounded-xl text-left transition-all duration-200 flex flex-col justify-between min-h-[72px] border ${
                      isActive
                        ? 'bg-accent/15 border-accent text-accent shadow-accent-glow'
                        : isPast
                        ? 'bg-background-surface/80 border-accent/20 text-text-primary hover:border-accent/40'
                        : 'bg-background-surface/40 border-background-border text-text-secondary hover:text-text-primary hover:bg-background-surface'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-accent' : isPast ? 'text-accent/80' : 'text-text-muted'}`}>
                        {String(stage.step).padStart(2, '0')}
                      </span>
                      {isPast && <Check className="w-3 h-3 text-accent" />}
                    </div>
                    <span className="text-xs font-bold font-mono tracking-tight line-clamp-1">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detailed Stage Deep-Dive Card */}
        <div className="mt-8 rounded-2xl bg-background-elevated/90 border border-background-border/90 p-6 sm:p-8 lg:p-10 backdrop-blur-2xl transition-all shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Stage Overview */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-accent/10 border border-accent/30 text-accent font-bold">
                    STAGE {String(activeStage.step).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-mono text-text-muted uppercase">
                    {activeStage.subtitle}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                  {activeStage.title}
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {activeStage.description}
                </p>
              </div>

              {/* Engineering Rationale Box */}
              <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-accent">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Engineering Rationale</span>
                </div>
                <p className="text-xs sm:text-sm text-text-primary leading-relaxed">
                  {activeStage.engineeringRationale}
                </p>
              </div>

              {/* Tools & Technologies */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-text-muted">
                  <Wrench className="w-3.5 h-3.5 text-accent" />
                  <span>Core Tools & Technologies</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeStage.toolsUsed.map((tool, tIdx) => (
                    <Badge key={tIdx} variant="mono" size="sm">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Quick Pipeline Navigation */}
              <div className="flex items-center gap-3 pt-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={selectedStageIndex === 0}
                  onClick={() => setSelectedStageIndex(prev => Math.max(0, prev - 1))}
                >
                  ← Previous Stage
                </Button>
                <Button
                  size="sm"
                  disabled={selectedStageIndex === mlPipelineStages.length - 1}
                  onClick={() => setSelectedStageIndex(prev => Math.min(mlPipelineStages.length - 1, prev + 1))}
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Next Stage →
                </Button>
              </div>
            </div>

            {/* Right Stage Technical Breakdown */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Key Operations Checklist */}
              <div className="p-5 rounded-xl bg-background-surface border border-background-border space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-text-primary font-bold uppercase">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span>Key Engineering Operations</span>
                </div>
                <ul className="space-y-2.5">
                  {activeStage.keyOperations.map((op, opIdx) => (
                    <li key={opIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary">
                      <span className="text-accent font-mono font-bold mt-0.5">▸</span>
                      <span>{op}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Failure Modes & Edge Cases Handled */}
              <div className="p-5 rounded-xl bg-background-surface border border-background-border space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-rose-400 font-bold uppercase">
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <span>Failure Modes & Edge Cases Addressed</span>
                </div>
                <ul className="space-y-2.5">
                  {activeStage.failureModesHandled.map((fm, fmIdx) => (
                    <li key={fmIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-muted">
                      <span className="text-rose-400/80 font-mono font-bold mt-0.5">✕</span>
                      <span>{fm}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
