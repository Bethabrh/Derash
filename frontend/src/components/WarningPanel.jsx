import React from 'react';
import { AlertTriangle, Info, ShieldCheck } from 'lucide-react';

const TONES = {
  emergency: {
    panel: 'border-derash-emergency-border bg-derash-emergency-soft',
    iconWrap: 'bg-white text-derash-emergency',
    title: 'text-derash-emergency',
    Icon: AlertTriangle,
  },
  caution: {
    panel: 'border-derash-amber-border bg-derash-amber-soft',
    iconWrap: 'bg-white text-derash-amber',
    title: 'text-derash-amber',
    Icon: ShieldCheck,
  },
  info: {
    panel: 'border-derash-border bg-derash-navy-soft',
    iconWrap: 'bg-white text-derash-navy',
    title: 'text-derash-navy',
    Icon: Info,
  },
};

export function WarningPanel({
  tone = 'emergency',
  title,
  children,
  action = null,
  icon: IconOverride = null,
}) {
  const style = TONES[tone] || TONES.emergency;
  const Icon = IconOverride || style.Icon;

  return (
    <aside className={`rounded-2xl border p-4 sm:p-5 ${style.panel}`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.iconWrap}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          {title && <h2 className={`text-base font-bold ${style.title}`}>{title}</h2>}
          <div className="text-sm leading-relaxed text-derash-ink sm:text-base">{children}</div>
        </div>
        {action}
      </div>
    </aside>
  );
}
