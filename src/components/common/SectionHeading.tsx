import React from 'react';
import { Sparkles } from 'lucide-react';

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  alignment?: 'left' | 'center' | 'right';
  className?: string;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
  alignment = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }[alignment];

  return (
    <div className={`flex flex-col ${alignClass} mb-12 sm:mb-16 ${className}`}>
      {subtitle && (
        <div className="flex items-center gap-2 text-pink-deep text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mb-2">
          <Sparkles className="w-4 h-4 text-pink-primary" />
          <span>{subtitle}</span>
          <Sparkles className="w-4 h-4 text-pink-primary" />
        </div>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-pink-dark tracking-tight max-w-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pink-muted text-sm sm:text-base max-w-2xl leading-relaxed font-medium">
          {description}
        </p>
      )}
      <div className="mt-5 w-20 h-1 rounded-full bg-gradient-to-r from-pink-primary via-pink-rose to-pink-primary shadow-sm" />
    </div>
  );
}
