import React from 'react';
import { Activity, Droplets, Flame, HelpCircle, Wind } from 'lucide-react';

const ICON_MAP = {
  Droplets,
  Flame,
  Wind,
  Activity,
};

export function CategoryIcon({ iconName, className = 'h-6 w-6' }) {
  const IconComponent = ICON_MAP[iconName] || HelpCircle;
  return <IconComponent className={className} aria-hidden="true" />;
}
