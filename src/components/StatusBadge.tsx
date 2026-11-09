import { ProductStatus } from '@/lib/types';

const STYLE: Record<ProductStatus, string> = {
  Draft: 'bg-stone-200 text-stone-700',
  'In Review': 'bg-amber-100 text-amber-800',
  Published: 'bg-emerald-100 text-emerald-800',
  Rejected: 'bg-red-100 text-red-700',
};

export default function StatusBadge({ status }: { status: ProductStatus }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${STYLE[status]}`}>{status}</span>;
}
