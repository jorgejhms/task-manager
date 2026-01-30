import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-accent-primary text-bg-primary hover:bg-accent-primary/90 shadow-glow hover:shadow-glow-lg',
        destructive: 'bg-dracula-red text-white hover:bg-dracula-red/90',
        outline: 'border border-accent-primary text-accent-primary hover:bg-accent-primary/10',
        secondary: 'bg-dracula-purple text-white hover:bg-dracula-purple/90 shadow-glow hover:shadow-glow-lg',
        ghost: 'text-fg-primary hover:bg-bg-tertiary',
        link: 'text-accent-primary underline-offset-4 hover:underline glow-text',
        neon: 'bg-accent-primary text-bg-primary neon-box hover:neon-text',
        retro: 'retro-border bg-bg-primary text-accent-primary hover:bg-accent-primary/10',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
