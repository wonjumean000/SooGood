import { BadgeCheck } from 'lucide-react';

export default function VerifiedBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 px-2 py-0.5 text-[11px] font-extrabold text-amber-950 shadow ${className}`}>
      <BadgeCheck className="h-3.5 w-3.5" /> Verified by Soo
    </span>
  );
}
