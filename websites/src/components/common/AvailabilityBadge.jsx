import { CheckCircle2, Clock, HelpCircle, XCircle } from 'lucide-react';

const STATUS_CONFIG = {
  available: {
    label: 'Available',
    icon: CheckCircle2,
    classes: 'bg-emerald-50 text-brand-forest border-emerald-200',
  },
  seasonal: {
    label: 'Seasonal Availability',
    icon: Clock,
    classes: 'bg-brand-gold-soft text-brand-forest border-brand-gold',
  },
  upon_enquiry: {
    label: 'Available Upon Enquiry',
    icon: HelpCircle,
    classes: 'bg-brand-subtle text-brand-forest border-brand-border',
  },
  unavailable: {
    label: 'Currently Unavailable',
    icon: XCircle,
    classes: 'bg-red-50 text-red-700 border-red-200',
  },
};

export default function AvailabilityBadge({ status = 'upon_enquiry', text = '' }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.upon_enquiry;
  const Icon = cfg.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cfg.classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{text || cfg.label}</span>
    </span>
  );
}
