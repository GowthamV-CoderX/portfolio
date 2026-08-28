import React, { useState, useEffect } from 'react';
import { X, Github, ArrowUpRight, BarChart3, Layers, Database, ShieldAlert, Cpu, Sparkles, CheckCircle2, FileText, ChevronRight } from 'lucide-react';
import { Project } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface ProjectCaseStudyProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({ project, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'data' | 'eda' | 'approach' | 'engineering' | 'lessons'>('overview');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-background/85 backdrop-blur-xl transition-opacity animate-in fade-in"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-background-elevated border border-background-border rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        
        {/* Header Bar */}
        <div className="px-6 py-5 border-b border-background-border flex items-center justify-between bg-background-surface/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs px-2.5 py-1 rounded bg-background border border-background-border text-accent">
              PROJECT {project.number}
            </span>
            <Badge variant="accent" size="sm">{project.category}</Badge>
            <span className="hidden sm:inline-block text-xs text-text-muted">|</span>
            <span className="hidden sm:inline-block text-xs font-mono text-text-secondary">TECHNICAL CASE STUDY</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary bg-background border border-background-border hover:border-background-border-hover transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Inspect Code</span>
              <ArrowUpRight className="w-3 h-3 text-text-muted" />
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-background border border-background-border text-text-secondary hover:text-text-primary hover:border-accent/40 transition-colors"
              aria-label="Close Case Study"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Project Header Info */}
        <div className="px-6 sm:px-8 pt-6 pb-4 bg-background-surface/40 border-b border-background-border/50">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-text-secondary mt-1.5 max-w-3xl">
            {project.tagline}
          </p>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 overflow-x-auto pt-5 pb-1 no-scrollbar text-xs font-medium border-t border-background-border/40 mt-5">
            {[
              { id: 'overview', label: '1. Problem & Overview', icon: FileText },
              { id: 'data', label: '2. Data & Distribution', icon: Database },
              ...(project.edaFindings || project.featureCorrelations ? [{ id: 'eda', label: '3. EDA & Correlations', icon: BarChart3 }] : []),
              { id: 'approach', label: '4. Pipeline Approach', icon: Layers },
              { id: 'engineering', label: '5. Engineering & Serving', icon: Cpu },
              { id: 'lessons', label: '6. Tradeoffs & Lessons', icon: CheckCircle2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-accent/10 text-accent border border-accent/30 font-semibold shadow-sm'
                      : 'text-text-secondary hover:text-text-primary hover:bg-background-surface'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8">
          
          {/* TAB 1: OVERVIEW & PROBLEM */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {/* Problem Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4" />
                  <span>The Real-World Problem</span>
                </div>
                <div className="p-5 rounded-xl bg-background-surface/80 border border-background-border space-y-3">
                  <p className="text-sm sm:text-base text-text-primary leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Verified Results Metrics */}
              <div className="space-y-3">
                <div className="text-xs font-mono text-text-muted uppercase tracking-wider">
                  Verified Technical & Model Metrics
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {project.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border ${
                        m.type === 'primary'
                          ? 'bg-accent/5 border-accent/25'
                          : 'bg-background-surface border-background-border'
                      }`}
                    >
                      <div className="text-xs text-text-muted font-medium">{m.label}</div>
                      <div className={`text-2xl font-bold font-mono mt-1 ${m.type === 'primary' ? 'text-accent' : 'text-text-primary'}`}>
                        {m.value}
                      </div>
                      {m.description && (
                        <div className="text-[11px] text-text-secondary mt-1.5 leading-snug">
                          {m.description}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Model Summary */}
              <div className="p-5 rounded-xl bg-background-surface border border-background-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-text-muted uppercase">Model Architecture</span>
                  <Badge variant="mono">{project.model.type}</Badge>
                </div>
                <h4 className="text-lg font-bold text-text-primary">{project.model.name}</h4>
                <ul className="space-y-2 pt-1">
                  {project.model.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-text-secondary">
                      <span className="text-accent mt-1">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: DATA & DISTRIBUTION */}
          {activeTab === 'data' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider">
                  <Database className="w-4 h-4" />
                  <span>Dataset Integrity & Distribution</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.datasetSummary.totalRecords && (
                    <div className="p-4 rounded-xl bg-background-surface border border-background-border">
                      <div className="text-xs text-text-muted">Raw Dataset Size</div>
                      <div className="text-xl font-bold font-mono text-text-primary mt-1">
                        {project.datasetSummary.totalRecords}
                      </div>
                    </div>
                  )}
                  {project.datasetSummary.cleanedRecords && (
                    <div className="p-4 rounded-xl bg-accent/5 border border-accent/30">
                      <div className="text-xs text-accent">Cleaned Dataset Size</div>
                      <div className="text-xl font-bold font-mono text-accent mt-1">
                        {project.datasetSummary.cleanedRecords}
                      </div>
                    </div>
                  )}
                  {project.datasetSummary.duplicatesRemoved && (
                    <div className="p-4 rounded-xl bg-background-surface border border-background-border">
                      <div className="text-xs text-text-muted">Deduplication Audit</div>
                      <div className="text-xl font-bold font-mono text-text-primary mt-1">
                        {project.datasetSummary.duplicatesRemoved}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Target Class Distribution Bar */}
              {project.datasetSummary.targetDistribution && (
                <div className="p-5 rounded-xl bg-background-surface border border-background-border space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-text-primary font-bold">Class Distribution Breakdown</span>
                    <span className="text-text-muted">Imbalance: ~84.4% vs 15.6%</span>
                  </div>
                  
                  {/* Visual Bar */}
                  <div className="h-4 w-full bg-background rounded-full overflow-hidden flex">
                    <div
                      style={{ width: '84.37%' }}
                      className="bg-slate-600 h-full transition-all"
                      title="False: 10,297 (84.37%)"
                    />
                    <div
                      style={{ width: '15.63%' }}
                      className="bg-accent h-full shadow-accent-glow transition-all"
                      title="True: 1,908 (15.63%)"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    {project.datasetSummary.targetDistribution.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <span className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-slate-500' : 'bg-accent'}`} />
                        <div>
                          <div className="text-xs font-semibold text-text-primary">{item.label}</div>
                          <div className="text-xs font-mono text-text-muted">
                            {item.count.toLocaleString()} sessions ({item.percentage})
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.datasetSummary.notes && (
                <div className="p-4 rounded-xl bg-background-elevated/60 border border-background-border text-xs sm:text-sm text-text-secondary">
                  <strong className="text-text-primary">Data Audit Notes: </strong>
                  {project.datasetSummary.notes}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: EDA & CORRELATIONS */}
          {activeTab === 'eda' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {/* EDA Findings Cards */}
              {project.edaFindings && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider">
                    <BarChart3 className="w-4 h-4" />
                    <span>Verified Exploratory Findings</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {project.edaFindings.map((finding, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-background-surface border border-background-border space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-text-muted">{finding.label}</span>
                          <span className="text-xs font-mono font-bold text-accent">{finding.value}</span>
                        </div>
                        <p className="text-xs text-text-secondary leading-snug">
                          {finding.significance}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Feature Correlation Ranked Matrix */}
              {project.featureCorrelations && (
                <div className="p-5 rounded-xl bg-background-surface border border-background-border space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-text-primary font-bold uppercase">
                      Feature Correlation with Target (Revenue Intent)
                    </span>
                    <span className="text-[11px] font-mono text-text-muted">Pearson Correlation Coefficient</span>
                  </div>

                  <div className="space-y-2.5">
                    {project.featureCorrelations.map((f, idx) => {
                      const isPositive = f.correlation >= 0;
                      const absVal = Math.abs(f.correlation);
                      const widthPercent = Math.min(100, Math.round(absVal * 190));

                      return (
                        <div key={idx} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-text-primary font-medium">{f.feature}</span>
                            <span className={`font-mono text-[11px] ${isPositive ? 'text-accent' : 'text-rose-400'}`}>
                              {isPositive ? `+${f.correlation.toFixed(6)}` : f.correlation.toFixed(6)}
                            </span>
                          </div>
                          
                          {/* Visual progress bar */}
                          <div className="w-full bg-background rounded-full h-2 flex overflow-hidden">
                            <div
                              style={{ width: `${widthPercent}%` }}
                              className={`h-full rounded-full ${isPositive ? 'bg-accent' : 'bg-rose-500/80'}`}
                            />
                          </div>

                          {f.description && (
                            <div className="text-[10px] text-text-muted">{f.description}</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Engineered Feature Relationships */}
              {project.engineeredFeatures && (
                <div className="p-5 rounded-xl bg-background-surface border border-background-border space-y-3">
                  <div className="text-xs font-mono text-accent-cyan font-bold uppercase">
                    Engineered Behavioral Relationships
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.engineeredFeatures.map((ef, i) => (
                      <div key={i} className="p-3 rounded-lg bg-background border border-background-border">
                        <div className="text-xs font-mono text-text-primary font-bold">{ef.name}</div>
                        <div className="text-base font-mono font-bold text-accent mt-1">+{ef.correlation.toFixed(6)}</div>
                        <div className="text-[10px] text-text-muted mt-1">{ef.relationship}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: APPROACH PIPELINE */}
          {activeTab === 'approach' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider">
                <Layers className="w-4 h-4" />
                <span>End-to-End Methodological Flow</span>
              </div>

              <div className="space-y-3">
                {project.approach.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-background-surface border border-background-border flex items-start gap-3.5 group hover:border-background-border-hover transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs sm:text-sm text-text-primary leading-relaxed">
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ENGINEERING & SERVING */}
          {activeTab === 'engineering' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider">
                <Cpu className="w-4 h-4" />
                <span>System Architecture & Deployment</span>
              </div>

              {/* Pipeline Flow Badges */}
              <div className="p-5 rounded-xl bg-background-surface border border-background-border space-y-4">
                <div className="text-xs font-mono text-text-muted uppercase">Data & Inference Pipeline Flow</div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.engineeringArchitecture.pipeline.map((item, idx) => (
                    <React.Fragment key={idx}>
                      <Badge variant={idx === project.engineeringArchitecture.pipeline.length - 1 ? 'accent' : 'default'} size="sm">
                        {item}
                      </Badge>
                      {idx < project.engineeringArchitecture.pipeline.length - 1 && (
                        <ChevronRight className="w-3.5 h-3.5 text-text-dark" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Engineering Components Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.engineeringArchitecture.components.map((comp, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-background-surface border border-background-border space-y-1.5">
                    <div className="text-xs font-mono text-accent font-bold">{comp.name}</div>
                    <p className="text-xs text-text-secondary leading-relaxed">{comp.detail}</p>
                  </div>
                ))}
              </div>

              {/* Frameworks Used */}
              <div className="p-4 rounded-xl bg-background-surface border border-background-border flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-text-muted">Tools & Frameworks:</span>
                <div className="flex flex-wrap gap-2">
                  {project.engineeringArchitecture.frameworks.map((fw, idx) => (
                    <Badge key={idx} variant="mono" size="sm">{fw}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: LESSONS & TRADEOFFS */}
          {activeTab === 'lessons' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Engineering Insights & Tradeoffs</span>
              </div>

              <div className="space-y-3">
                {project.lessonsLearned.map((lesson, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-background-surface border border-background-border flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {lesson}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl bg-accent/5 border border-accent/25 space-y-2">
                <div className="text-xs font-mono font-bold text-accent uppercase">Core Engineering Takeaway</div>
                <p className="text-xs sm:text-sm text-text-primary leading-relaxed">
                  Machine learning models are not isolated algorithmic experiments; they are critical functional sub-components of software systems. True engineering excellence comes from data hygiene, zero-leakage pipeline design, and reliable serving.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Footer CTA */}
        <div className="px-6 py-4 border-t border-background-border bg-background-surface/90 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-text-muted">
            All code and reproducible pipelines available on GitHub.
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Button size="sm" icon={<Github className="w-3.5 h-3.5" />} iconPosition="left">
                View Repository ↗
              </Button>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
