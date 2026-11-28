/**
 * Initial emergency categories supported by Derash.
 * Icons map to Lucide React icon components in UI helpers.
 */
export const EMERGENCY_CATEGORIES = [
  {
    id: 'severe-bleeding',
    titleAm: 'ከባድ ደም መፍሰስ',
    titleEn: 'Severe Bleeding',
    shortDescriptionAm:
      'ከፍተኛ ወይም የማያቋርጥ የደም መፍሰስ ሲያጋጥም ለመከታተል እና የመጀመሪያ እርዳታ መመሪያ ለማግኘት።',
    urgencyLevel: 'critical',
    urgencyLabelAm: 'እጅግ አስቸኳይ',
    iconName: 'Droplets',
    samplePromptAm: 'ከባድ ደም መፍሰስ አለ',
  },
  {
    id: 'burns',
    titleAm: 'ቃጠሎ',
    titleEn: 'Burns',
    shortDescriptionAm:
      'በእሳት፣ በፈላ ውሃ ወይም በሙቅ ነገር ምክንያት የደረሰ ቃጠሎ ሲያጋጥም መመሪያ ለማግኘት።',
    urgencyLevel: 'urgent',
    urgencyLabelAm: 'አስቸኳይ',
    iconName: 'Flame',
    samplePromptAm: 'እጁ በእሳት ተቃጥሏል',
  },
  {
    id: 'choking',
    titleAm: 'መታነቅ',
    titleEn: 'Choking',
    shortDescriptionAm:
      'የአየር ቧንቧ በምግብ ወይም በባዕድ ነገር ተዘግቶ መተንፈስ ሲያቅት መመሪያ ለማግኘት።',
    urgencyLevel: 'critical',
    urgencyLabelAm: 'እጅግ አስቸኳይ',
    iconName: 'Wind',
    samplePromptAm: 'ምግብ ጉሮሮው ላይ ቆሞ ታንቋል',
  },
  {
    id: 'seizures',
    titleAm: 'የሚጥል ህመም / መንቀጥቀጥ',
    titleEn: 'Seizures',
    shortDescriptionAm:
      'ድንገተኛ የሰውነት መንቀጥቀጥ ወይም ራስን መሳት ሲያጋጥም ደህንነቱ የተጠበቀ እርዳታ ለማግኘት።',
    urgencyLevel: 'urgent',
    urgencyLabelAm: 'አስቸኳይ',
    iconName: 'Activity',
    samplePromptAm: 'ሰውነቱ በድንገት እየተንቀጠቀጠ ነው',
  },
];

export const EMERGENCY_CATEGORY_MAP = Object.fromEntries(
  EMERGENCY_CATEGORIES.map((category) => [category.id, category])
);
