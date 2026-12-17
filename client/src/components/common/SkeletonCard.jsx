import React from 'react';

export default function SkeletonCard({ count = 3 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="card-surface p-6 space-y-4 animate-pulse">
          <div className="h-5 w-24 rounded-full bg-ice dark:bg-navy-light" />
          <div className="h-6 w-3/4 rounded-lg bg-ice dark:bg-navy-light" />
          <div className="space-y-2">
            <div className="h-3.5 w-full rounded bg-ice dark:bg-navy-light" />
            <div className="h-3.5 w-5/6 rounded bg-ice dark:bg-navy-light" />
          </div>
          <div className="pt-4 border-t border-ice dark:border-navy-light flex justify-between">
            <div className="h-4 w-20 rounded bg-ice dark:bg-navy-light" />
            <div className="h-4 w-16 rounded bg-ice dark:bg-navy-light" />
          </div>
        </div>
      ))}
    </div>
  );
}
