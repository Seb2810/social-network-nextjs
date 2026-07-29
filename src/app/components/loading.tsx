//import { Typography } from "@material-tailwind/react";

export default async function Loading() {
  // await new Promise((resolve) => setTimeout(resolve, 5000));
  await new Promise((resolve) => setTimeout(resolve, 3000));
  console.log('...loading');

  return (
    <div className="space-y-6">
      <h1>Loading...</h1>
      <div className="space-y-2">
        <Skeleton className="w-[30ch] h-[1.25rem]" />
        <Skeleton className="w-[45ch] h-[1rem]" />
      </div>
      <div className="space-y-2">
        <Skeleton className="w-[30ch] h-[1.25rem]" />
        <Skeleton className="w-[45ch] h-[1rem]" />
      </div>
      <div className="space-y-2">
        <Skeleton className="w-[30ch] h-[1.25rem]" />
        <Skeleton className="w-[45ch] h-[1rem]" />
      </div>
    </div>
  );
}

export function Skeleton({ className }: { className: string }) {
  return (
    <div
      className={`bg-slate-400 motion-safe:animate-pulse rounded ${className}`}
    />
  );
}
