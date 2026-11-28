import { L } from '../../utils/localeText';

const step = (titleEn, titleAm, actionEn, actionAm, howEn, howAm) => ({
  title: L(titleEn, titleAm),
  action: L(actionEn, actionAm),
  how: L(howEn, howAm),
});

export const severeBleedingGuide = {
  categoryId: 'severe-bleeding',
  reviewStatus: 'pending_professional_review',
  summary: L(
    'Severe bleeding can become dangerous within minutes. Firm direct pressure and a call to emergency services are the first priorities.',
    'ከባድ ደም መፍሰስ በጥቂት ደቂቃዎች ውስጥ አደገኛ ሊሆን ይችላል። ጠንካራ ቀጥተኛ ግፊት እና ወደ ድንገተኛ አገልግሎት መደወል የመጀመሪያ ቅድሚያዎች ናቸው።'
  ),
  immediateWarning: L(
    'If blood is pouring or spurting, or the person is pale, confused, or faint, call your local emergency number now. In Ethiopia, ambulance services are often reached at 907. Keep pressing on the wound while you call.',
    'ደም እየፈሰሰ ወይም እየተረጨ ከሆነ፣ ወይም ሰውየው ገርጥቶ፣ ተደናግሮ ወይም ሊሳት ከሆነ አሁን የአካባቢዎን የድንገተኛ ቁጥር ይደውሉ። በኢትዮጵያ የአምቡላንስ አገልግሎት ብዙ ጊዜ በ907 ይደረሳል። እየደወሉ ቁስሉ ላይ መጫንዎን ይቀጥሉ።'
  ),
  overview: {
    what: L(
      'Severe bleeding means blood loss that is heavy, soaks through cloth, or does not slow with firm pressure. This page is first-aid guidance. It is not a diagnosis of which blood vessel is injured.',
      'ከባድ ደም መፍሰስ ማለት ደሙ ብዙ የሆነ፣ ጨርቅ የሚያልፍ ወይም በጠንካራ ግፊት የማይቀንስ የደም መጥፋት ነው። ይህ ገጽ የመጀመሪያ እርዳታ መመሪያ ነው። የትኛው የደም ሥር እንደተጎዳ ምርመራ አይደለም።'
    ),
    causes: L(
      'Common causes include deep cuts, broken glass, road injuries, and other wounds that damage a blood vessel. Sometimes an object is still stuck in the wound.',
      'የተለመዱ ምክንያቶች ጥልቅ ቁርጥ፣ የተሰበረ መስታወት፣ የመንገድ ጉዳት እና የደም ሥርን የሚጎዱ ሌሎች ቁስሎች ናቸው። አንዳንድ ጊዜ አንድ ነገር በቁስሉ ውስጥ ተተክሎ ይቆያል።'
    ),
    whyDangerous: L(
      'A person can lose enough blood to go into shock. The brain and other organs may not get enough oxygen. A child can become seriously ill from a smaller amount of blood than an adult.',
      'ሰውየው ወደ ድንጋጤ የሚያደርስ ያህል ደም ሊያጣ ይችላል። አንጎል እና ሌሎች አካላት በቂ ኦክስጅን ላያገኙ ይችላሉ። ልጅ ከአዋቂ ያነሰ ደም ቢያጣም ከባድ ሊሆን ይችላል።'
    ),
    whyImmediate: L(
      'Direct pressure slows blood loss while help is coming. Waiting to see whether heavy bleeding stops on its own can be dangerous.',
      'ቀጥተኛ ግፊት እርዳታ እስኪደርስ የደም መጥፋትን ይቀንሳል። ከባድ ደም በራሱ ይቆማል ብሎ መጠበቅ አደገኛ ሊሆን ይችላል።'
    ),
  },
  recognition: {
    intro: L(
      'Look for bleeding that is more than a small cut, and for signs that the person is losing too much blood. These signs do not by themselves prove how deep the injury is.',
      'ከትንሽ ቁርጥ በላይ የሆነ ደም መፍሰስ እና ሰውየው ብዙ ደም እያጣ መሆኑን የሚጠቁሙ ምልክቶችን ይመልከቱ። እነዚህ ምልክቶች ብቻቸውን ጉዳቱ ምን ያህል ጥልቅ እንደሆነ አያረጋግጡም።'
    ),
    signs: [
      L(
        'Blood flowing heavily, pooling, or soaking through cloth or bandages.',
        'ደም በብዛት መፍሰስ፣ መከማቸት ወይም ጨርቅን ወይም ፋሻን ማለፍ።'
      ),
      L(
        'Blood that spurts or pulses from the wound.',
        'ከቁስሉ የሚረጭ ወይም ከልብ ምት ጋር የሚወጣ ደም።'
      ),
      L(
        'Bleeding that continues after several minutes of firm, direct pressure.',
        'ለበርካታ ደቂቃዎች ጠንካራ ቀጥተኛ ግፊት ከተደረገ በኋላም የሚቀጥል ደም።'
      ),
      L(
        'Pale, cold, or sweaty skin; fast breathing; confusion; extreme thirst; or fainting.',
        'ገር ያለ፣ ቀዝቃዛ ወይም ላብ ያለ ቆዳ፤ ፈጣን ትንፋሽ፤ ግራ መጋባት፤ ከፍተኛ ጥም፤ ወይም ራስን መሳት።'
      ),
      L(
        'In a child: any heavy bleeding, or a child who becomes unusually sleepy or pale.',
        'በልጅ ላይ፡ ማንኛውም ከባድ ደም መፍሰስ፣ ወይም ያልተለመደ እንቅልፍ ወይም ገርጥ የሚያሳይ ልጅ።'
      ),
    ],
    distinguish: L(
      'A small cut that slows with gentle pressure and does not soak through a bandage is usually less urgent, though it may still need wound care. Heavy, soaking, or spurting bleeding should be treated as an emergency. If you are unsure, call emergency services.',
      'በቀላል ግፊት የሚቀንስ እና ፋሻ የማያልፍ ትንሽ ቁርጥ ብዙ ጊዜ ያነሰ አስቸኳይ ነው፤ ነገር ግን የቁስል እንክብካቤ ሊያስፈልገው ይችላል። ከባድ፣ የሚያልፍ ወይም የሚረጭ ደም እንደ ድንገተኛ አደጋ ይያዝ። እርግጠኛ ካልሆኑ የድንገተኛ አገልግሎት ይደውሉ።'
    ),
  },
  procedures: [
    {
      id: 'control-bleeding',
      title: L('Control the bleeding', 'ደሙን ይቆጣጠሩ'),
      intro: L(
        'Follow these steps in order. Do not delay the emergency call in order to finish every step.',
        'እነዚህን ደረጃዎች በቅደም ተከተል ይከተሉ። ሁሉንም ደረጃ ለመጨረስ ሲሉ የድንገተኛ ጥሪውን አያዘገዩ።'
      ),
      steps: [
        step(
          'Make the scene safe',
          'ቦታው ደህንነቱ የተጠበቀ ይሁን',
          'Check that you can help without being injured yourself.',
          'እርስዎ ሳይጎዱ መርዳት እንደሚችሉ ያረጋግጡ።',
          'If the area has traffic, fire, electricity, or violence, do not enter. Move the person only if staying there is more dangerous, and only if you can do it without making a neck or back injury worse.',
          'ቦታው ትራፊክ፣ እሳት፣ ኤሌክትሪክ ወይም ጥቃት ካለው አይግቡ። መቆየት የበለጠ አደገኛ ከሆነ ብቻ ሰውየውን ያንቀሳቅሱ፤ የአንገት ወይም የጀርባ ጉዳትን ሳያባብሱ።'
        ),
        step(
          'Call for emergency help',
          'የድንገተኛ እርዳታ ይጥሩ',
          'Call your local emergency number for severe bleeding. Ask someone else to call if you need both hands for pressure.',
          'ለከባድ ደም መፍሰስ የአካባቢዎን የድንገተኛ ቁጥር ይደውሉ። ለግፊት ሁለቱም እጆች ካስፈለጉ ሌላ ሰው እንዲደውል ይጠይቁ።',
          'Tell them where you are, that there is severe bleeding, and whether the person is awake. Use speakerphone if you are alone so you can keep pressure on the wound.',
          'የት እንዳሉ፣ ከባድ ደም መፍሰስ እንዳለ እና ሰውየው ነቅቶ እንደሆነ ይንገሯቸው። ብቻዎን ከሆኑ ቁስሉ ላይ ግፊት ለመቀጠል ስልኩን በስፒከር ይጠቀሙ።'
        ),
        step(
          'Protect yourself, then see the wound',
          'እራስዎን ይጠብቁ፣ ከዚያ ቁስሉን ይመልከቱ',
          'Use gloves or a clean plastic bag over your hands if you have them. Expose the wound so you can press on the bleeding point.',
          'ካለዎት ጓንት ወይም ንጹህ ፕላስቲክ ከረጢት በእጅዎ ላይ ይጠቀሙ። በሚደማው ቦታ ላይ ለመጫን ቁስሉን ይግለጡ።',
          'Move clothing aside. Do not pull out a large object that is stuck in the wound, and do not try to clean a heavily bleeding wound before pressure is in place.',
          'ልብሱን ወደ ጎን ያንቀሳቅሱ። በቁስሉ ውስጥ የተተከለ ትልቅ ነገር አያውጡ። ግፊት ከመደረጉ በፊት በብዛት የሚደማ ቁስል ለማጽዳት አይሞክሩ።'
        ),
        step(
          'Press firmly on the bleeding',
          'በሚደማው ቦታ ላይ በጠንካራ ይጫኑ',
          'Put a clean cloth, gauze, or piece of clothing on the wound and press with the palm of your hand.',
          'ንጹህ ጨርቅ፣ ጋውዝ ወይም የልብስ ቁራጭ በቁስሉ ላይ አድርገው በመዳፍዎ ይጫኑ።',
          'Press directly on the bleeding spot and keep pressing. Do not press on an object stuck in the wound, on an injured eye, or on a head wound if you suspect the skull is broken. For a stuck object, press on the cloth around it.',
          'በሚደማው ቦታ ላይ በቀጥታ ይጫኑ እና መጫንዎን ይቀጥሉ። በቁስሉ ውስጥ በተተከለ ነገር ላይ፣ በተጎዳ ዓይን ላይ ወይም የራስ ቅሉ ተሰብሯል ብለው ከጠረጠሩ በራስ ቁስል ላይ አይጫኑ። የተተከለ ነገር ካለ በዙሪያው ባለው ጨርቅ ላይ ይጫኑ።'
        ),
        step(
          'Add cloth if blood soaks through',
          'ደም ካለፈ ሌላ ጨርቅ ይጨምሩ',
          'If the first cloth becomes soaked, put another cloth on top and keep pressing.',
          'የመጀመሪያው ጨርቅ በደም ከረጠበ በላዩ ላይ ሌላ ጨርቅ አድርገው መጫንዎን ይቀጥሉ።',
          'Do not lift the first cloth to look. Lifting it can pull away the clot that is starting to form. Keep firm pressure until bleeding slows or emergency responders take over.',
          'ለማየት የመጀመሪያውን ጨርቅ አያንሱ። ማንሳት መፈጠር የጀመረውን መርጋት ሊነቅል ይችላል። ደሙ እስኪቀንስ ወይም የድንገተኛ ቡድን እስኪረከብ ጠንካራ ግፊት ይያዙ።'
        ),
        step(
          'Help the person lie down',
          'ሰውየው እንዲተኛ ይርዱ',
          'If it is safe to move them, help them lie down and keep them as still as you can.',
          'ማንቀሳቀስ ደህንነቱ የተጠበቀ ከሆነ እንዲተኙ ይርዱ እና በተቻለ መጠን እንዳይንቀሳቀሱ ያድርጉ።',
          'If raising the injured arm or leg does not cause more pain and you do not suspect a broken bone, you can raise it above the level of the heart while you keep pressure on the wound. Do not raise the legs if you suspect an injury to the legs, pelvis, neck, or back. Cover the person with a coat or blanket so they do not get cold.',
          'የተጎዳውን እጅ ወይም እግር ማንሳት ተጨማሪ ህመም ካላመጣ እና አጥንት ተሰብሯል ብለው ካልጠረጠሩ፣ በቁስሉ ላይ ግፊት እየያዙ ከልብ ደረጃ በላይ ሊያነሱት ይችላሉ። እግር፣ ዳሌ፣ አንገት ወይም ጀርባ ተጎድቷል ብለው ከጠረጠሩ እግሮቹን አያንሱ። እንዳይበርዱ በቀሚስ ወይም በብርድ ልብስ ይሸፍኗቸው።'
        ),
      ],
    },
  ],
  doNot: [
    L(
      'Do not remove a large or deeply stuck object. Press around it.',
      'ትልቅ ወይም በጥልቀት የተተከለ ነገር አያውጡ። በዙሪያው ይጫኑ።'
    ),
    L(
      'Do not lift the first bandage to check if bleeding has stopped. Add another layer on top.',
      'ደሙ ቆሟል ብለው ለማየት የመጀመሪያውን ፋሻ አያንሱ። በላዩ ላይ ሌላ ሽፋን ይጨምሩ።'
    ),
    L(
      'Do not use a scarf, belt, rope, or wire as a homemade tourniquet. Mayo Clinic advises a commercial tourniquet only when a trained person uses it for life-threatening bleeding from an arm or leg.',
      'ስካርፍ፣ ቀበቶ፣ ገመድ ወይም ሽቦን እንደ የቤት ውስጥ ደም ማቆሚያ አይጠቀሙ። ማዮ ክሊኒክ የንግድ ደም ማቆሚያ የሚመክረው የሰለጠነ ሰው ከእጅ ወይም ከእግር ለሕይወት አስጊ ደም ሲጠቀምበት ብቻ ነው።'
    ),
    L(
      'Do not put soil, coffee, ashes, herbs, or other substances into the wound.',
      'አፈር፣ ቡና፣ አመድ፣ ቅጠላ ቅጠል ወይም ሌላ ነገር ወደ ቁስሉ አያስገቡ።'
    ),
    L(
      'Do not give food, drink, or medicine such as aspirin while waiting for emergency care.',
      'የድንገተኛ እንክብካቤ እስኪደርስ ምግብ፣ መጠጥ ወይም አስፕሪን ያለ መድኃኒት አይስጡ።'
    ),
  ],
  whenToSeekHelp: [
    L(
      'Bleeding that does not slow with firm direct pressure.',
      'በጠንካራ ቀጥተኛ ግፊት የማይቀንስ ደም መፍሰስ።'
    ),
    L(
      'Blood that spurts, or that soaks through bandages.',
      'የሚረጭ ደም፣ ወይም ፋሻዎችን የሚያልፍ ደም።'
    ),
    L(
      'A large or deep wound, an amputation, or a wound from a major accident.',
      'ትልቅ ወይም ጥልቅ ቁስል፣ የአካል ክፍል መቆረጥ፣ ወይም ከትልቅ አደጋ የመጣ ቁስል።'
    ),
    L(
      'An object stuck in the wound, or bleeding from the chest, abdomen, neck, or a serious head injury.',
      'በቁስሉ ውስጥ የተተከለ ነገር፣ ወይም ከደረት፣ ከሆድ፣ ከአንገት ወይም ከከባድ የራስ ጉዳት ደም።'
    ),
    L(
      'Signs of shock: pale or sweaty skin, fast breathing, confusion, extreme thirst, or fainting.',
      'የድንጋጤ ምልክቶች፡ ገር ወይም ላብ ያለ ቆዳ፣ ፈጣን ትንፋሽ፣ ግራ መጋባት፣ ከፍተኛ ጥም ወይም ራስን መሳት።'
    ),
    L(
      'Any heavy bleeding in a child, or bleeding in someone who takes blood-thinning medicine.',
      'በልጅ ላይ ማንኛውም ከባድ ደም፣ ወይም ደም የሚያሳጥር መድኃኒት በሚወስድ ሰው ላይ ደም መፍሰስ።'
    ),
  ],
  aftercare: [
    L(
      'Keep pressing and stay with the person. Reassure them and watch whether they stay awake and keep breathing.',
      'መጫንዎን ይቀጥሉ እና ከሰውየው ጋር ይቆዩ። ያረጋጓቸው እና ነቅተው መተንፈሳቸውን ይከታተሉ።'
    ),
    L(
      'If a trained person applies a commercial tourniquet because direct pressure cannot control life-threatening bleeding from a limb, note the time it was applied and tell the responders. Do not loosen it.',
      'ቀጥተኛ ግፊት ከእጅ ወይም ከእግር ለሕይወት አስጊ ደም መቆጣጠር ካልቻለ የሰለጠነ ሰው የንግድ ደም ማቆሚያ ከተጠቀመ፣ የተጫነበትን ሰዓት ይመዝግቡ እና ለመድረሻዎቹ ይንገሩ። አያላላቱት።'
    ),
    L(
      'Even if the bleeding slows, a severe wound still needs medical care. Wash your hands after helping, even if you wore gloves.',
      'ደሙ ቢቀንስም ከባድ ቁስል የህክምና እንክብካቤ ይፈልጋል። ጓንት ቢለብሱም ከረዱ በኋላ እጅዎን ይታጠቡ።'
    ),
  ],
  safetyWarnings: [
    L(
      'A child can show signs of serious blood loss sooner than an adult. Treat heavy bleeding in a child as an emergency.',
      'ልጅ ከአዋቂ በበለጠ ፍጥነት የከባድ የደም መጥፋት ምልክት ሊያሳይ ይችላል። በልጅ ላይ ከባድ ደም መፍሰስን እንደ ድንገተኛ አደጋ ይያዙ።'
    ),
    L(
      'Do not move someone you think has a neck, back, or pelvic injury except to get them away from immediate danger.',
      'አንገት፣ ጀርባ ወይም ዳሌ ተጎድቷል ብለው የሚያስቡትን ሰው ከቅርብ አደጋ ለማራቅ ካልሆነ በስተቀር አያንቀሳቅሱ።'
    ),
  ],
  sources: [
    {
      name: 'Mayo Clinic',
      title: 'Severe bleeding: First aid',
      url: 'https://www.mayoclinic.org/first-aid/first-aid-severe-bleeding/basics/art-20056661',
    },
    {
      name: 'IFRC',
      title: 'International First Aid, Resuscitation and Education Guidelines 2025',
      url: 'https://www.ifrc.org/sites/default/files/2026-03/IFRC%20International%20First%20Aid%2C%20Resuscitation%20and%20Education%20Guidelines%202025.pdf',
    },
    {
      name: 'American Red Cross',
      title: 'First aid steps',
      url: 'https://www.redcross.org/take-a-class/first-aid/performing-first-aid/first-aid-steps.html',
    },
  ],
};
