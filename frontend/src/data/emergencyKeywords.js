/**
 * Configurable Amharic keyword and phrase rules for transparent category matching.
 * This is NOT a clinical classifier or AI diagnosis engine.
 * The team can expand and refine these keyword lists independently of UI code.
 */
export const EMERGENCY_KEYWORD_RULES = {
  'severe-bleeding': {
    phrases: [
      'ከባድ ደም መፍሰስ',
      'ደም መፍሰስ',
      'ደም እየፈሰሰ',
      'ብዙ ደም',
      'የማያቋርጥ ደም',
    ],
    keywords: [
      'ደም',
      'መድማት',
      'ይደማል',
      'ቁስል',
      'ተቆርጧል',
      'ቆረጠ',
      'መቁሰል',
    ],
  },
  burns: {
    phrases: [
      'የፈላ ውሃ',
      'ሙቅ ውሃ',
      'በእሳት ተቃጠለ',
      'እሳት አቃጠለው',
      'ቆዳ ተቃጥሏል',
    ],
    keywords: [
      'ቃጠሎ',
      'ተቃጠለ',
      'ተቃጥሏል',
      'ተቃጥላለች',
      'መቃጠል',
      'እሳት',
      'ተለበለበ',
      'አቃጠለ',
    ],
  },
  choking: {
    phrases: [
      'መተንፈስ አልቻለም',
      'መተንፈስ አቅቶታል',
      'ምግብ ቆመ',
      'ጉሮሮ ላይ ቆመ',
      'አየር አጥሯል',
    ],
    keywords: [
      'መታነቅ',
      'ታንቋል',
      'ታነቀ',
      'ታነቀች',
      'ተናንቋል',
      'ጉሮሮ',
      'መተንፈስ',
      'አነቀው',
    ],
  },
  seizures: {
    phrases: [
      'የሚጥል ህመም',
      'ራሱን ሳተ',
      'ራሷን ሳተች',
      'ድንገተኛ መንቀጥቀጥ',
      'አፍ አረፋ',
    ],
    keywords: [
      'መንቀጥቀጥ',
      'ይንቀጠቀጣል',
      'እየተንቀጠቀጠ',
      'ተንቀጠቀጠ',
      'ያንቀጠቅጠዋል',
      'የሚጥል',
      'ይጥላል',
      'ጥሎታል',
      'መንፈራገጥ',
      'አረፋ',
    ],
  },
};
