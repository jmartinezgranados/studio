import { Mountain } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)} aria-label='Summit Cloud Home Page'>
      <Mountain className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl font-semibold">Summit Cloud</span>
    </Link>
  );
}
