import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Menu, X, Terminal, ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'work', 'engineering', 'stack', 'about', 'trajectory', 'contact'];
      const scrollPos = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'Engineering', href: '#engineering', id: 'engineering' },
    { label: 'Stack', href: '#stack', id: 'stack' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Trajectory', href: '#trajectory', id: 'trajectory' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'py-3 bg-background/85 backdrop-blur-xl border-b border-background-border shadow-lg'
          : 'py-5 bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Name & Active Status */}
        <a
          href="#hero"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-8 h-8 rounded-lg bg-background-elevated border border-background-border flex items-center justify-center text-accent group-hover:border-accent/40 transition-colors">
            <Terminal className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-text-primary text-sm tracking-tight group-hover:text-accent transition-colors">
              Gowtham Vudumu
            </span>
            <span className="text-[10px] font-mono text-text-muted flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              AI/ML Engineer in the making
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full bg-background-elevated/70 border border-background-border/80 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={cn(
                  'px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
                  isActive
                    ? 'text-accent bg-accent/10 shadow-sm'
                    : 'text-text-secondary hover:text-text-primary hover:bg-background-surface/50'
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Social / External Links */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="https://github.com/GowthamV-CoderX"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-background-elevated border border-background-border transition-all group"
            aria-label="GitHub Profile"
          >
            <Github className="w-3.5 h-3.5 text-text-muted group-hover:text-accent transition-colors" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3 text-text-muted opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href="https://www.linkedin.com/in/gowtham-vudumu/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-background-elevated border border-background-border transition-all group"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-3.5 h-3.5 text-text-muted group-hover:text-accent-cyan transition-colors" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3 text-text-muted opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-background-elevated border border-background-border text-text-secondary hover:text-text-primary"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background-elevated/95 backdrop-blur-2xl border-b border-background-border px-6 py-5 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  activeSection === link.id
                    ? 'text-accent bg-accent/10 font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-background-surface'
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-background-border flex items-center gap-3">
            <a
              href="https://github.com/GowthamV-CoderX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium bg-background-surface text-text-secondary hover:text-text-primary border border-background-border"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/gowtham-vudumu/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium bg-background-surface text-text-secondary hover:text-text-primary border border-background-border"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
