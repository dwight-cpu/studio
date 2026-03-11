'use client';

import { cn } from "@/lib/utils";

/**
 * High-fidelity Company Logo component.
 * Replicates the provided Letnix brand identity with custom SVG orbit mark
 * and lowercase typographic lockup.
 * Updated: Removed justify-center to ensure flush alignment with technical descriptions.
 */
export default function CompanyLogo({ 
  className,
  subtitleClassName 
}: { 
  className?: string;
  subtitleClassName?: string 
}) {
  return (
    <div className={cn("flex items-center p-0", className)}>
      <div className="flex items-center gap-3 group">
        <svg
          width="42"
          height="42"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 transition-transform duration-500 group-hover:rotate-12 -ml-1"
        >
          <defs>
            <linearGradient id="letnixGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#9333EA', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#06B6D4', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          {/* Main elliptical orbit path approximating the provided logo mark */}
          <path
            d="M30 75C10 65 15 30 40 20C65 10 90 25 90 55C90 85 60 95 30 75Z"
            stroke="url(#letnixGradient)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Overlapping internal swoosh for depth */}
          <path
            d="M40 20C70 10 95 40 80 70"
            stroke="url(#letnixGradient)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0.8 }}
          />
        </svg>

        <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-bold text-2xl lowercase tracking-tighter leading-none text-foreground">
                letnix
            </span>
            <span className={cn(
                "text-[10px] font-semibold text-muted-foreground uppercase tracking-[0.1em] leading-tight mt-0.5", 
                subtitleClassName
            )}>
                Intelligence that connects
            </span>
        </div>
      </div>
    </div>
  );
}
