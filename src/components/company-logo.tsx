'use client';

import { cn } from "@/lib/utils";

export default function CompanyLogo({ subtitleClassName }: { subtitleClassName?: string }) {
  return (
    <div className="flex items-center justify-center p-2">
      <div className="flex items-center gap-3">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'hsl(221, 83%, 53%)', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: 'hsl(221, 83%, 43%)', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path
            d="M26.96 10.32C23.53 6.89 18.16 6.89 14.73 10.32C11.3 13.75 11.3 19.12 14.73 22.55L17.79 25.61C18.81 26.63 20.37 26.63 21.39 25.61C22.41 24.59 22.41 23.03 21.39 22.01L18.33 18.95C16.92 17.54 16.92 15.33 18.33 13.92C19.74 12.51 21.95 12.51 23.36 13.92L28.02 18.58C30.85 21.41 30.85 25.96 28.02 28.79C25.19 31.62 20.64 31.62 17.81 28.79L12.45 23.43"
            stroke="url(#logoGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="flex flex-col group-data-[collapsible=icon]:hidden px-2 py-1">
            <span className="font-bold text-lg whitespace-nowrap text-foreground">Letnix</span>
            <span className={cn("hidden sm:block text-xs font-semibold text-muted-foreground/80 whitespace-nowrap", subtitleClassName)}>Intelligence that connects</span>
        </div>
      </div>
    </div>
  );
}