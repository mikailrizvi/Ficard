'use client';

import { forwardRef } from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass' | 'interactive';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ variant = 'default', padding = 'md', className = '', children, ...props }, ref) => {
        const baseClass = 'card';
        const variantClass = variant === 'glass' ? 'card-glass' : variant === 'interactive' ? 'card-interactive' : '';

        const paddingStyles: Record<string, string> = {
            none: '',
            sm: 'p-4',
            md: 'p-6',
            lg: 'p-8',
        };

        return (
            <div
                ref={ref}
                className={`${baseClass} ${variantClass} ${paddingStyles[padding]} ${className}`.trim()}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';

export default Card;
