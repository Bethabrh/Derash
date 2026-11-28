import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Globe,
  HeartHandshake,
  Lock,
  Mic,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SafetyNoticeBanner } from '../components/SafetyNoticeBanner';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ABOUT_CARDS = [
  {
    icon: HeartHandshake,
    titleAm: 'ደራሽ ምንድን ነው?',
    bodyAm:
      'ደራሽ (DERASH) ለአማርኛ ተናጋሪ ማህበረሰብ በድንገተኛ የጤና አደጋ ወቅት ግልጽ እና ተደራሽ የመጀመሪያ እርዳታ መመሪያ ለመስጠት የተገነባ የድር መተግበሪያ ነው። ተጠቃሚዎች ሁኔታውን በድምጻቸው በመግለጽ ወይም በእጅ በመምረጥ ተገቢውን መመሪያ በፍጥነት እንዲያገኙ ያግዛል።',
  },
  {
    icon: Users,
    titleAm: 'የሚፈታው ችግር',
    bodyAm:
      'በድንገተኛ አደጋ ጊዜ ሰዎች በጭንቀት ውስጥ ስለሚሆኑ ረጃጅም የእንግሊዝኛ ጽሑፎችን ማንበብ ወይም መፈለግ ይከብዳቸዋል። በቋንቋ ልዩነት እና በመረጃ እጥረት ምክንያት የሚፈጠረውን ክፍተት ለመቀነስ በአማርኛ የተዘጋጀ ቀላል የድምጽ ተደራሽነት አስፈላጊ ነው።',
  },
  {
    icon: Globe,
    titleAm: 'የአማርኛ የድምጽ ተደራሽነት ለምን አስፈላጊ ሆነ?',
    bodyAm:
      'በድንገተኛ ጊዜ በአፍ መፍቻ ቋንቋ መናገር መረጃን በፍጥነት ለመግለጽ እና ለመረዳት ያስችላል። የቴክኖሎጂ ልምድ ውስን ለሆነባቸው ወይም በፍጥነት መጻፍ ለማይችሉ ሰዎች የድምጽ ግብዓት ትልቅ እፎይታ ይሰጣል።',
  },
  {
    icon: Mic,
    titleAm: 'የድምጽ መለያ ቴክኖሎጂ እንዴት ይሠራል?',
    bodyAm:
      'ደራሽ የተቀዳውን የአማርኛ ድምጽ በተለዋዋጭ የድምጽ አገልግሎት (Modular Speech Service) በኩል ወደ ጽሑፍ ይቀይራል። በአሁኑ የልማት ደረጃ የሙከራ ማስመሰያ (Mock Mode) ጥቅም ላይ ውሏል፤ በቀጣይ ከFastAPI የጀርባ አገልጋይ ጋር የሚገናኝ ክፍት የአማርኛ የድምጽ መለያ API ይተካል።',
  },
  {
    icon: Lock,
    titleAm: 'ግላዊነት እና ኃላፊነት የተሞላ ቴክኖሎጂ',
    bodyAm:
      'ማይክሮፎን የሚከፈተው ተጠቃሚው ሲጫን ብቻ ነው፤ ከበስተጀርባ አይቀዳም እና የድምጽ ቅጂዎች በቋሚነት አይቀመጡም። የAPI ሚስጥራዊ ቁልፎች በአሳሽ ውስጥ አይቀመጡም። እንዲሁም የጽሑፍ ትንተናው የህክምና ምርመራ ስላልሆነ ሁልጊዜ የተጠቃሚውን ማረጋገጫ ይጠይቃል።',
  },
  {
    icon: ShieldCheck,
    titleAm: 'የህክምና ይዘት ደህንነት',
    bodyAm:
      'በዚህ የመጀመሪያ ፕሮቶታይፕ ውስጥ ያሉ የመጀመሪያ እርዳታ እርምጃዎች የህክምና ማረጋገጫ የሚጠብቁ ናሙናዎች ናቸው። ደራሽ መድኃኒት አያዝም፣ ምርመራ አያደርግም፣ እና በታመኑ የጤና ምንጮች የተረጋገጠ መመሪያ ብቻ ለማተም ቁርጠኛ ነው።',
  },
];

export function AboutPage() {
  useDocumentTitle('ስለ ደራሽ');

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <header className="space-y-4 rounded-3xl border border-derash-border bg-white p-6 shadow-card sm:p-10">
        <span className="inline-flex items-center rounded-full bg-derash-green-soft px-3.5 py-1 text-xs font-semibold text-derash-green">
          ስለ ፕሮጀክቱ
        </span>
        <h1 className="text-2xl font-extrabold text-derash-ink sm:text-4xl">
          ስለ ደራሽ (DERASH)
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-derash-muted sm:text-base">
          «ድምጽዎ። ቋንቋዎ። በሚያስፈልግበት ጊዜ የመጀመሪያ እርዳታ መመሪያ።» — ደራሽ በአራት ተማሪዎች
          ቡድን ለሃካቶን የተገነባ እና ለአማርኛ ተናጋሪዎች ተደራሽ የድንገተኛ መረጃ አቅርቦትን ለማሻሻል ያለመ
          ፕሮጀክት ነው።
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/voice"
            className="inline-flex items-center gap-2 rounded-2xl bg-derash-green px-5 py-3 text-sm font-bold text-white hover:bg-derash-green-dark"
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            <span>የድምጽ ረዳቱን ይሞክሩ</span>
          </Link>
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 rounded-2xl border border-derash-border bg-derash-bg px-5 py-3 text-sm font-semibold text-derash-ink hover:bg-derash-green-soft/50"
          >
            <BookOpen className="h-4 w-4 text-derash-green" aria-hidden="true" />
            <span>መመሪያዎችን ይመልከቱ</span>
          </Link>
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {ABOUT_CARDS.map((card) => {
          const IconComponent = card.icon;
          return (
            <article
              key={card.titleAm}
              className="rounded-3xl border border-derash-border bg-white p-6 shadow-card"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-derash-green-soft text-derash-green">
                <IconComponent className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mb-2 text-lg font-bold text-derash-ink">
                {card.titleAm}
              </h2>
              <p className="text-sm leading-relaxed text-derash-muted">
                {card.bodyAm}
              </p>
            </article>
          );
        })}
      </div>

      <SafetyNoticeBanner />
    </div>
  );
}
