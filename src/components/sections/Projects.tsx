import React, { useState } from 'react';
import { ArrowRight, Github, BarChart2, Layers, Cpu, CheckCircle } from 'lucide-react';
import { verifiedProjects } from '../../data/projects';
import { Project } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ProjectCaseStudy } from './ProjectCaseStudy';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Classification', 'NLP / Classification', 'Regression'];

  const filteredProjects = activeCategory === 'All'
    ? verifiedProjects
    : verifiedProjects.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-background-border">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <Badge variant="mono">01 / VERIFIED SYSTEMS</Badge>
              <span className="text-xs text-text-muted font-mono">5 END-TO-END IMPLEMENTATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              Featured Engineering Projects
            </h2>
            <p className="text-base text-text-secondary">
              End-to-end machine learning implementations designed, evaluated, and packaged with zero fabricated numbers. Click any project to inspect the full case study.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-accent text-background font-semibold shadow-sm'
                    : 'bg-background-elevated text-text-secondary hover:text-text-primary border border-background-border hover:border-background-border-hover'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Project Showcase List */}
        <div className="mt-12 space-y-10">
          {filteredProjects.map((project) => {
            return (
              <article
                key={project.id}
                className="group relative rounded-2xl bg-background-elevated/70 border border-background-border hover:border-background-border-hover backdrop-blur-xl p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:shadow-card-hover"
              >
                {/* Top Meta Line */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-background-border/60">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs px-2.5 py-1 rounded bg-background border border-background-border text-accent font-bold">
                      {project.number}
                    </span>
                    <span className="text-xs font-mono text-text-muted uppercase tracking-widest">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-accent font-mono transition-colors"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code ↗</span>
                    </a>
                  </div>
                </div>

                {/* Main Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
                  
                  {/* Left Column: Problem, Description, Pipeline, Stack */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Methodological Flow Snippet */}
                    <div className="p-4 rounded-xl bg-background-surface/80 border border-background-border/80 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono text-accent">
                        <Layers className="w-3.5 h-3.5" />
                        <span>System Pipeline</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-text-secondary font-mono">
                        {project.engineeringArchitecture.pipeline.slice(0, 5).map((step, sIdx) => (
                          <React.Fragment key={sIdx}>
                            <span className="px-2 py-0.5 rounded bg-background border border-background-border text-text-secondary">
                              {step}
                            </span>
                            {sIdx < 4 && <span className="text-text-dark">→</span>}
                          </React.Fragment>
                        ))}
                        {project.engineeringArchitecture.pipeline.length > 5 && (
                          <span className="text-[11px] text-text-muted">+more</span>
                        )}
                      </div>
                    </div>

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap items-center gap-2">
                      {project.technologies.map((tech, tIdx) => (
                        <Badge key={tIdx} variant="mono" size="sm">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-2">
                      <Button
                        size="md"
                        onClick={() => setSelectedProject(project)}
                        icon={<ArrowRight className="w-4 h-4" />}
                      >
                        Deep Dive Case Study
                      </Button>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Button variant="secondary" size="md" icon={<Github className="w-4 h-4" />} iconPosition="left">
                          GitHub ↗
                        </Button>
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Architectural Highlights & Verified Metrics */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="p-5 rounded-xl bg-background-surface/90 border border-background-border space-y-4">
                      <div className="flex items-center justify-between text-xs font-mono text-text-muted">
                        <span className="flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5 text-accent" />
                          VERIFIED HIGHLIGHTS
                        </span>
                        <span className="text-accent font-bold">{project.model.type}</span>
                      </div>

                      {/* Primary Metrics Grid */}
                      <div className="grid grid-cols-2 gap-3">
                        {project.metrics.slice(0, 2).map((m, mIdx) => (
                          <div
                            key={mIdx}
                            className={`p-3.5 rounded-lg border ${
                              m.type === 'primary'
                                ? 'bg-accent/5 border-accent/30'
                                : 'bg-background border-background-border'
                            }`}
                          >
                            <div className="text-[11px] text-text-muted font-medium">{m.label}</div>
                            <div className="text-xl font-mono font-bold text-accent mt-0.5">{m.value}</div>
                            {m.description && (
                              <div className="text-[10px] text-text-secondary mt-1 line-clamp-2 leading-tight">
                                {m.description}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Key highlights checklist */}
                      <div className="space-y-2 pt-1 border-t border-background-border/50">
                        {project.model.highlights.slice(0, 2).map((hl, hlIdx) => (
                          <div key={hlIdx} className="flex items-start gap-2 text-xs text-text-secondary">
                            <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>

                      {/* Quick Case Study Peek Button */}
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="w-full py-2 rounded-lg bg-background hover:bg-background-elevated border border-background-border text-xs font-mono text-text-secondary hover:text-accent transition-colors flex items-center justify-center gap-2"
                      >
                        <BarChart2 className="w-3.5 h-3.5" />
                        <span>Inspect EDA, Data & Architecture →</span>
                      </button>
                    </div>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* Case Study Modal */}
      <ProjectCaseStudy
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
