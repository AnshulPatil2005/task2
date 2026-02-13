import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'featured' | 'category';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const baseStyles = 'inline-block px-3 py-1 text-xs font-semibold rounded-full';

  const variantStyles = {
    default: 'bg-gym-charcoal text-white',
    featured: 'bg-hero-gradient text-white',
    category: 'bg-gym-red/20 text-gym-red border border-gym-red/30',
  };

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
};
