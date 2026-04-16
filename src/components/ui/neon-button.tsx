import React from 'react';
import { cn } from '../../lib/utils';
import { type VariantProps, cva } from 'class-variance-authority';

const buttonVariants = cva(
  'relative group border text-foreground mx-auto text-center rounded-full font-body font-semibold tracking-wider transition-all duration-200',
  {
    variants: {
      variant: {
        default: 'bg-teal-400/5 hover:bg-teal-400/0 border-teal-400/30 text-teal-600 hover:text-teal-700',
        solid:   'bg-teal-400 hover:bg-teal-500 text-white border-transparent hover:border-teal-300/50',
        ghost:   'border-transparent bg-transparent hover:border-teal-400/40 hover:bg-teal-400/10 text-gray-700 hover:text-teal-600',
        dark:    'bg-teal-400/10 hover:bg-teal-400/20 border-teal-400/25 text-teal-300 hover:text-teal-200',
      },
      size: {
        default: 'px-7 py-2 text-xs uppercase',
        sm:      'px-4 py-1.5 text-[10px] uppercase',
        lg:      'px-10 py-3 text-sm uppercase',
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
  neon?: boolean;
  asChild?: boolean;
}

const NeonButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, neon = true, size, variant, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      >
        {/* Top neon line */}
        <span
          className={cn(
            'absolute h-px opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out inset-x-0 top-0 bg-gradient-to-r w-3/4 mx-auto from-transparent via-teal-400 to-transparent hidden',
            neon && 'block'
          )}
        />

        {children}

        {/* Bottom neon line */}
        <span
          className={cn(
            'absolute group-hover:opacity-40 opacity-0 transition-all duration-500 ease-in-out inset-x-0 h-px -bottom-px bg-gradient-to-r w-3/4 mx-auto from-transparent via-teal-400 to-transparent hidden',
            neon && 'block'
          )}
        />
      </button>
    );
  }
);

NeonButton.displayName = 'NeonButton';

export { NeonButton, buttonVariants };
