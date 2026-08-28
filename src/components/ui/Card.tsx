import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
  glow?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverEffect = true,
  glow = false,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'relative rounded-xl bg-background-elevated/70 border border-background-border backdrop-blur-md transition-all duration-300',
        hoverEffect && 'hover:border-background-border-hover hover:bg-background-surface/90 hover:shadow-card-hover',
        glow && 'shadow-accent-glow border-accent/40',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
