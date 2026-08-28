import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'cyan' | 'outline' | 'mono';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className,
}) => {
  const baseStyles = 'inline-flex items-center font-medium rounded-full tracking-wide';

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-[11px]',
    md: 'px-3 py-1 text-xs',
  };

  const variantStyles = {
    default: 'bg-background-elevated/80 text-text-secondary border border-background-border',
    accent: 'bg-accent/10 text-accent border border-accent/30',
    cyan: 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30',
    outline: 'border border-background-border text-text-muted bg-transparent',
    mono: 'font-mono text-[11px] bg-background-elevated text-accent/90 border border-background-border px-2 py-0.5 rounded',
  };

  return (
    <span className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}>
      {children}
    </span>
  );
};
