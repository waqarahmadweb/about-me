"use client";

import { Button } from "@/components/ui/Button";

export const DownloadResume = () => {
  return (
    <div className="border-border bg-surface-1 flex flex-col items-center gap-4 rounded-lg border p-8 text-center sm:flex-row sm:text-left">
      <div className="flex-1">
        <h3 className="text-text-primary text-base font-semibold">
          Download Resume
        </h3>
        <p className="text-text-muted mt-1 text-sm">
          Get a PDF copy of my full resume for your records.
        </p>
      </div>
      <Button onClick={() => window.print()} variant="secondary" size="sm">
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
          />
        </svg>
        Print / Save PDF
      </Button>
    </div>
  );
};
