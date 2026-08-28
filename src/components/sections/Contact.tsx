import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowRight, Github, Linkedin } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'gowthamvudumu007@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <div className="inline-flex items-center gap-2">
            <Badge variant="mono">08 / INITIATE CONTACT</Badge>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl sm:text-6xl font-extrabold text-text-primary tracking-tight">
            Have a problem worth solving?
          </h2>

          {/* Supporting Text */}
          <p className="text-base sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            I'm interested in building intelligent systems, solving difficult technical problems, and working with people who care about meaningful engineering.
          </p>

          {/* Interactive Email Box with Copy Feature */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
            <div className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-background-elevated border border-background-border text-sm font-mono text-text-primary">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent" />
                <span className="select-all">{email}</span>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-1.5 rounded-lg hover:bg-background-surface text-text-secondary hover:text-accent transition-colors"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <a
              href={`mailto:${email}?subject=Engineering%20Collaboration`}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto whitespace-nowrap"
              >
                Let's talk →
              </Button>
            </a>
          </div>

          {copied && (
            <div className="text-xs font-mono text-accent animate-in fade-in">
              ✓ Email copied to clipboard
            </div>
          )}

          {/* Action Links */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/gowtham-vudumu/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="secondary"
                size="md"
                icon={<Linkedin className="w-4 h-4" />}
                iconPosition="left"
              >
                LinkedIn ↗
              </Button>
            </a>

            <a
              href="https://github.com/GowthamV-CoderX"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="secondary"
                size="md"
                icon={<Github className="w-4 h-4" />}
                iconPosition="left"
              >
                GitHub ↗
              </Button>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
