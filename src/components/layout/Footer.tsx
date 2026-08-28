import React from 'react';
import { Github, Linkedin, Mail, Terminal, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-background-border bg-background-subtle/60 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-background-border/60">
          {/* Left identity */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded bg-background-elevated border border-background-border flex items-center justify-center text-accent">
                <Terminal className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-text-primary text-base">Gowtham Vudumu</span>
            </div>
            <p className="text-xs text-text-secondary">
              AI/ML Engineer in the making. 3rd-year B.Tech CSE (AI & ML) at NMREC.
            </p>
          </div>

          {/* Social links & Back to top */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://github.com/GowthamV-CoderX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-text-secondary hover:text-text-primary bg-background-elevated border border-background-border hover:border-background-border-hover transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/gowtham-vudumu/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-text-secondary hover:text-text-primary bg-background-elevated border border-background-border hover:border-background-border-hover transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:gowthamvudumu007@gmail.com"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-text-secondary hover:text-text-primary bg-background-elevated border border-background-border hover:border-background-border-hover transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>gowthamvudumu007@gmail.com</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-background-elevated border border-background-border hover:border-accent/40 text-text-secondary hover:text-accent transition-colors ml-auto md:ml-2"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom closing line & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p className="font-mono text-accent/80">
            Built by learning, shipping, breaking, and rebuilding.
          </p>
          <p>
            © {currentYear} Gowtham Vudumu. All verified data & engineering records.
          </p>
        </div>
      </div>
    </footer>
  );
};
