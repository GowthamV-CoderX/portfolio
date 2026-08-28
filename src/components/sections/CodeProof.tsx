import React from 'react';
import { Github, Linkedin, ArrowUpRight, GitBranch } from 'lucide-react';
import { verifiedProjects } from '../../data/projects';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

export const CodeProof: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background-subtle/40 border-t border-background-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="mono">07 / VERIFIABLE CODE</Badge>
                <span className="text-xs text-text-muted font-mono">OPEN SOURCE ARTIFACTS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
                The code is the proof.
              </h2>
              <p className="text-base text-text-secondary leading-relaxed">
                Claims are easy to write. Working repositories, reproducible notebooks, and clean commits are the only verifiable proof of engineering capability.
              </p>
            </div>

            {/* Direct Profiles Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* GitHub Card */}
              <a
                href="https://github.com/GowthamV-CoderX"
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <Card hoverEffect={true} className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-background-surface border border-background-border flex items-center justify-center text-accent group-hover:border-accent/40 transition-colors">
                      <Github className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div>
                    <div className="text-xs text-text-muted font-mono">GITHUB PROFILE</div>
                    <div className="text-base font-bold text-text-primary group-hover:text-accent transition-colors font-mono">
                      GowthamV-CoderX
                    </div>
                  </div>
                  <p className="text-xs text-text-secondary">
                    Inspect repositories, pipelines, and commits.
                  </p>
                </Card>
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://www.linkedin.com/in/gowtham-vudumu/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <Card hoverEffect={true} className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-background-surface border border-background-border flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/40 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div>
                    <div className="text-xs text-text-muted font-mono">PROFESSIONAL NETWORK</div>
                    <div className="text-base font-bold text-text-primary group-hover:text-accent-cyan transition-colors">
                      gowtham-vudumu
                    </div>
                  </div>
                  <p className="text-xs text-text-secondary">
                    Connect and view academic trajectory.
                  </p>
                </Card>
              </a>
            </div>
          </div>

          {/* Right Column: Code Repository List */}
          <div className="lg:col-span-6 space-y-3">
            <div className="text-xs font-mono text-text-muted uppercase px-1">
              Verified Project Repositories
            </div>

            <div className="space-y-3">
              {verifiedProjects.map((project) => (
                <a
                  key={project.id}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="p-4 rounded-xl bg-background-elevated/70 border border-background-border hover:border-background-border-hover transition-all flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <GitBranch className="w-4 h-4 text-accent group-hover:rotate-12 transition-transform" />
                      <div>
                        <div className="text-sm font-bold text-text-primary group-hover:text-accent transition-colors font-mono">
                          {project.id}
                        </div>
                        <div className="text-xs text-text-secondary line-clamp-1">
                          {project.tagline}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Badge variant="mono" size="sm">{project.category}</Badge>
                      <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
