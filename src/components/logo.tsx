import { Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Shield className="h-8 w-8 text-primary" />
      <h1 className="font-headline text-2xl font-bold tracking-tight text-primary">
        Brother's Keeper
      </h1>
    </div>
  );
}
