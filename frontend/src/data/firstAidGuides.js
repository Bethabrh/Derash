import { burnsGuide } from './guides/burns';
import { chokingGuide } from './guides/choking';
import { seizuresGuide } from './guides/seizures';
import { severeBleedingGuide } from './guides/severeBleeding';

/**
 * Structured first-aid guides. Review status is pending: content is adapted
 * from the cited public sources and has not been signed off by a clinician
 * for Derash. Amharic wording is also pending professional translation review.
 */
export const FIRST_AID_GUIDES = {
  'severe-bleeding': severeBleedingGuide,
  burns: burnsGuide,
  choking: chokingGuide,
  seizures: seizuresGuide,
};

export const GUIDE_SECTION_IDS = [
  { id: 'actions', labelKey: 'actions' },
  { id: 'do-not', labelKey: 'doNot' },
  { id: 'seek-help', labelKey: 'seekHelp' },
  { id: 'overview', labelKey: 'overview' },
  { id: 'recognize', labelKey: 'recognize' },
  { id: 'aftercare', labelKey: 'aftercare' },
  { id: 'warnings', labelKey: 'warnings' },
  { id: 'sources', labelKey: 'sources' },
];
