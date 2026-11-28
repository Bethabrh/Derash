/**
 * Centralized UI text dictionary structured so English or other languages
 * can be supported cleanly alongside the primary Amharic experience.
 */
export const TRANSLATIONS = {
  am: {
    brandName: 'ደራሽ',
    brandLatin: 'DERASH',
    tagline: 'ድምጽዎ። ቋንቋዎ። በሚያስፈልግበት ጊዜ የመጀመሪያ እርዳታ መመሪያ።',
    nav: {
      home: 'መነሻ',
      guides: 'የመጀመሪያ እርዳታ መመሪያዎች',
      about: 'ስለ ደራሽ',
      emergencyHelp: 'የድንገተኛ ጊዜ እርዳታ',
    },
    safetyBanner: {
      title: 'ጠቃሚ የህክምና ማሳሰቢያ',
      body: 'ደራሽ የመጀመሪያ እርዳታ መረጃ መመሪያ እንጂ የባለሙያ የህክምና ምርመራ ወይም ሕክምና አይደለም። ለሕይወት አስጊ በሆኑ ድንገተኛ አደጋዎች ወዲያውኑ ወደ ድንገተኛ የህክምና አገልግሎት (ለምሳሌ በኢትዮጵያ 907 ወይም የአካባቢዎን የአምቡላንስ ቁጥር) ይደውሉ።',
    },
    footer: {
      description:
        'ደራሽ ለአማርኛ ተናጋሪዎች በድንገተኛ ጊዜ ተደራሽ የሆነ የመጀመሪያ እርዳታ መመሪያ ለመስጠት በተማሪዎች ቡድን የተገነባ መተግበሪያ ነው።',
      linksTitle: 'ፈጣን አገናኞች',
      feedbackTitle: 'አስተያየት እና ግንኙነት',
      feedbackPlaceholder:
        'ለአስተያየት ወይም ለመመሪያ ማሻሻያ፡ contact@derash-project.example (የሙከራ አድራሻ)',
      acknowledgement:
        'ይህ ፕሮጀክት በአራት ተማሪዎች ቡድን ለሃካቶን የቀረበ እና ለክፍት የአማርኛ የድምጽ ቴክኖሎጂ ተደራሽነት የተዘጋጀ ነው።',
      copyright: '© 2026 ደራሽ (DERASH)። መብቱ በApache 2.0 ፈቃድ የተጠበቀ።',
    },
  },
  en: {
    brandName: 'Derash',
    brandLatin: 'DERASH',
    tagline: 'Your voice. Your language. First-aid guidance when it matters.',
    nav: {
      home: 'Home',
      guides: 'First Aid Guides',
      about: 'About',
      emergencyHelp: 'Emergency Help',
    },
  },
};

export const DEFAULT_LOCALE = 'am';

export function getTranslations(locale = DEFAULT_LOCALE) {
  return TRANSLATIONS[locale] || TRANSLATIONS.am;
}
