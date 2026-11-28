/**
 * Emergency categories shown in navigation, cards, and voice confirmation.
 * Icons map to Lucide components in CategoryIcon.
 */
export const EMERGENCY_CATEGORIES = [
  {
    id: 'severe-bleeding',
    title: { en: 'Severe Bleeding', am: 'ከባድ ደም መፍሰስ' },
    shortDescription: {
      en: 'Heavy or nonstop bleeding. Direct pressure and an emergency call come first.',
      am: 'ከባድ ወይም የማያቋርጥ ደም መፍሰስ። መጀመሪያ ቀጥተኛ ግፊት እና የድንገተኛ ጥሪ።',
    },
    urgencyLevel: 'critical',
    urgencyLabel: { en: 'Critical', am: 'እጅግ አስቸኳይ' },
    iconName: 'Droplets',
    searchText: 'bleeding blood wound hemorrhage cut severe ደም መፍሰስ ቁስል መድማት',
  },
  {
    id: 'burns',
    title: { en: 'Burns', am: 'ቃጠሎ' },
    shortDescription: {
      en: 'Heat, scald, chemical, or electrical injury to the skin. Cool, cover, and know when to call.',
      am: 'በሙቀት፣ በፈላ ፈሳሽ፣ በኬሚካል ወይም በኤሌክትሪክ የቆዳ ጉዳት። ያቀዝቅዙ፣ ይሸፍኑ፣ መቼ መጥራት እንዳለብዎ ይወቁ።',
    },
    urgencyLevel: 'urgent',
    urgencyLabel: { en: 'Urgent', am: 'አስቸኳይ' },
    iconName: 'Flame',
    searchText: 'burn burns scald fire boiling chemical electrical ቃጠሎ እሳት ፈላ ውሃ ተቃጠለ',
  },
  {
    id: 'choking',
    title: { en: 'Choking', am: 'መታነቅ' },
    shortDescription: {
      en: 'A blocked airway. The response depends on whether the person can cough, and on their age.',
      am: 'የአየር መንገድ መዘጋት። ምላሹ ሰውየው ማሳል ይችል እንደሆነ እና በእድሜው ይወሰናል።',
    },
    urgencyLevel: 'critical',
    urgencyLabel: { en: 'Critical', am: 'እጅግ አስቸኳይ' },
    iconName: 'Wind',
    searchText: 'choking choke airway cough heimlich infant baby መታነቅ ታነቀ ጉሮሮ መተንፈስ',
  },
  {
    id: 'seizures',
    title: { en: 'Seizures', am: 'መንቀጥቀጥ' },
    shortDescription: {
      en: 'Protect the person, time the seizure, and call for help when warning signs are present.',
      am: 'ሰውየውን ይጠብቁ፣ ጊዜውን ይቁጠሩ፣ ማስጠንቀቂያ ምልክት ሲኖር እርዳታ ይጥሩ።',
    },
    urgencyLevel: 'urgent',
    urgencyLabel: { en: 'Urgent', am: 'አስቸኳይ' },
    iconName: 'Activity',
    searchText: 'seizure epilepsy convulsion shaking fit የሚጥል መንቀጥቀጥ ራስን መሳት',
  },
];

export const EMERGENCY_CATEGORY_MAP = Object.fromEntries(
  EMERGENCY_CATEGORIES.map((category) => [category.id, category])
);
