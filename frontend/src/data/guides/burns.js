import { L } from '../../utils/localeText';

const step = (titleEn, titleAm, actionEn, actionAm, howEn, howAm) => ({
  title: L(titleEn, titleAm),
  action: L(actionEn, actionAm),
  how: L(howEn, howAm),
});

export const burnsGuide = {
  categoryId: 'burns',
  reviewStatus: 'pending_professional_review',
  summary: L(
    'Cool the burn with cool running water, protect the skin, and get emergency help for deep, large, chemical, or electrical burns.',
    'ቃጠሎውን በቀዝቃዛ የሚፈስ ውሃ ያቀዝቅዙ፣ ቆዳውን ይጠብቁ፣ ለጥልቅ፣ ለሰፊ፣ ለኬሚካል ወይም ለኤሌክትሪክ ቃጠሎ ደግሞ የድንገተኛ እርዳታ ያግኙ።'
  ),
  immediateWarning: L(
    'Call emergency services for a burn that is deep, very large, on the face, hands, feet, genitals, or joints, or caused by chemicals or electricity. Also call if the person has trouble breathing or was in smoke. In Ethiopia, ambulance services are often reached at 907.',
    'ጥልቅ፣ በጣም ሰፊ፣ በፊት፣ በእጅ፣ በእግር፣ በጾታዊ አካል ወይም በመገጣጠሚያ ላይ ላለ ቃጠሎ፣ ወይም በኬሚካል ወይም በኤሌክትሪክ ለደረሰ ቃጠሎ የድንገተኛ አገልግሎት ይደውሉ። ሰውየው መተንፈስ ካቃተው ወይም በጢስ ውስጥ ከነበረም ይደውሉ። በኢትዮጵያ የአምቡላንስ አገልግሎት ብዙ ጊዜ በ907 ይደረሳል።'
  ),
  overview: {
    what: L(
      'A burn injures the skin, and sometimes the tissue underneath, by heat, hot liquid, steam, flame, electricity, or chemicals. How dangerous it is depends on depth, size, location, and the person’s age. This guide does not grade a burn the way a hospital would.',
      'ቃጠሎ ቆዳን፣ አንዳንድ ጊዜም ከሥሩ ያለውን ሕብረ ሕዋስ፣ በሙቀት፣ በሞቀ ፈሳሽ፣ በእንፋሎት፣ በነበልባል፣ በኤሌክትሪክ ወይም በኬሚካል ይጎዳል። አደጋው በጥልቀት፣ በስፋት፣ በቦታ እና በሰውየው እድሜ ይወሰናል። ይህ መመሪያ ቃጠሎን ሆስፒታል እንደሚመዝነው አይመዝንም።'
    ),
    causes: L(
      'At home, burns often come from hot drinks, boiling water, cooking oil, flames, hot metal, electricity, or cleaning chemicals.',
      'በቤት ውስጥ ቃጠሎ ብዙ ጊዜ ከሞቀ መጠጥ፣ ከፈላ ውሃ፣ ከዘይት፣ ከነበልባል፣ ከሞቀ ብረት፣ ከኤሌክትሪክ ወይም ከማጽጃ ኬሚካሎች ይመጣል።'
    ),
    whyDangerous: L(
      'Deep or large burns can cause severe pain, fluid loss, infection, and scarring. Burns to the airway can block breathing. Electrical burns can injure tissues you cannot see. A large cooled area can also make a baby, child, or older adult too cold.',
      'ጥልቅ ወይም ሰፊ ቃጠሎ ከባድ ህመም፣ ፈሳሽ መጥፋት፣ ኢንፌክሽን እና ጠባሳ ሊያመጣ ይችላል። የአየር መንገድ ቃጠሎ መተንፈስን ሊዘጋ ይችላል። የኤሌክትሪክ ቃጠሎ የማይታይ ሕብረ ሕዋስ ሊጎዳ ይችላል። ሰፊ ቦታን ማቀዝቀዝ ሕፃን፣ ልጅ ወይም አረጋዊ በጣም እንዲበርድ ሊያደርግ ይችላል።'
    ),
    whyImmediate: L(
      'Cooling soon after the injury limits how far the heat travels in the skin. Covering the burn after cooling protects it from dirt. Delay is more harmful for deep, chemical, and electrical burns.',
      'ከጉዳቱ በኋላ ቶሎ ማቀዝቀዝ ሙቀቱ በቆዳው ውስጥ ምን ያህል እንደሚሄድ ይገድባል። ከቀዘቀዘ በኋላ መሸፈን ከቆሻሻ ይጠብቀዋል። መዘግየት ለጥልቅ፣ ለኬሚካል እና ለኤሌክትሪክ ቃጠሎ የበለጠ ጎጂ ነው።'
    ),
  },
  recognition: {
    intro: L(
      'These descriptions are used in public first-aid advice to help you decide how urgently to get help. They are not a medical grading of the burn.',
      'እነዚህ መግለጫዎች ምን ያህል በፍጥነት እርዳታ ማግኘት እንዳለብዎ ለመወሰን በይፋ የመጀመሪያ እርዳታ ምክር ውስጥ ይጠቀማሉ። የቃጠሎው የህክምና ደረጃ አይደሉም።'
    ),
    signs: [
      L(
        'A smaller, superficial burn is often red and painful, like sunburn, without deep damage.',
        'ትንሽ እና ላይ ያለ ቃጠሎ ብዙ ጊዜ ቀይ እና ህመም ያለው ነው፣ እንደ የፀሐይ ሙቀት፣ ጥልቅ ጉዳት ሳይኖር።'
      ),
      L(
        'Blisters and very painful, moist skin suggest a deeper injury that should be assessed by a clinician.',
        'አረፋ እና በጣም ህመም ያለው፣ እርጥብ ቆዳ ጥልቅ ጉዳትን ይጠቁማል፤ በጤና ባለሙያ ሊታይ ይገባል።'
      ),
      L(
        'White, brown, black, dry, or leathery skin, or a burn that is numb, can mean a deep burn. Treat this as an emergency.',
        'ነጭ፣ ቡናማ፣ ጥቁር፣ ደረቅ ወይም እንደ ቆዳ የጠነከረ ቆዳ፣ ወይም ስሜት የሌለው ቃጠሎ ጥልቅ ቃጠሎ ሊሆን ይችላል። ይህንን እንደ ድንገተኛ አደጋ ይያዙ።'
      ),
      L(
        'Soot around the nose or mouth, a hoarse voice, cough, or difficulty breathing can mean the airway was burned by heat or smoke.',
        'በአፍንጫ ወይም በአፍ ዙሪያ ጥቀርሻ፣ ድምጽ መደበዝዝ፣ ሳል ወይም የመተንፈስ ችግር የአየር መንገዱ በሙቀት ወይም በጢስ መቃጠሉን ሊያመለክት ይችላል።'
      ),
    ],
    distinguish: L(
      'A small red burn from brief contact may be cared for with cooling and a clean cover, then checked if you are unsure. Any deep, large, circular, chemical, electrical, or airway burn, and any serious burn in a baby or older adult, needs emergency care. If you are unsure, call for help.',
      'ከአጭር ንክኪ የመጣ ትንሽ ቀይ ቃጠሎ በማቀዝቀዝ እና በንጹህ ሽፋን ሊታከም ይችላል፤ እርግጠኛ ካልሆኑ ይመርመር። ማንኛውም ጥልቅ፣ ሰፊ፣ ክብ፣ ኬሚካል፣ ኤሌክትሪክ ወይም የአየር መንገድ ቃጠሎ፣ እና በሕፃን ወይም በአረጋዊ ላይ ከባድ ቃጠሎ የድንገተኛ እንክብካቤ ይፈልጋል። እርግጠኛ ካልሆኑ እርዳታ ይጥሩ።'
    ),
  },
  procedures: [
    {
      id: 'heat-burn',
      title: L('Heat burns and scalds', 'የሙቀት ቃጠሎ እና የፈላ ፈሳሽ'),
      intro: L(
        'Public sources do not use one cooling time. The NHS advises cool running water for 20 minutes. Mayo Clinic advises about 10 minutes of cool — not cold — water for a minor burn. Use cool water, never ice. This difference is one reason the guide is pending professional review.',
        'የህዝብ ምንጮች አንድ ዓይነት የማቀዝቀዣ ጊዜ አይጠቀሙም። NHS ለ20 ደቂቃ ቀዝቃዛ የሚፈስ ውሃ ይመክራል። ማዮ ክሊኒክ ለትንሽ ቃጠሎ ወደ 10 ደቂቃ ቀዝቃዛ — ቀዝቃዛ ግን በረዶ ያልሆነ — ውሃ ይመክራል። ቀዝቃዛ ውሃ ይጠቀሙ፣ በረዶ በጭራሽ አይጠቀሙ። ይህ ልዩነት መመሪያው የባለሙያ ግምገማ ከሚጠብቅባቸው ምክንያቶች አንዱ ነው።'
      ),
      steps: [
        step(
          'Stop the burning',
          'ማቃጠሉን ያቁሙ',
          'Get the person away from the heat if it is safe for you to do so.',
          'ለእርስዎ ደህንነቱ የተጠበቀ ከሆነ ሰውየውን ከሙቀቱ ያርቁ።',
          'If clothing is on fire, help them stop, drop, and roll, then smother the flames with a heavy cloth that is not synthetic if one is nearby. Switch off the heat source. Do not pull off clothing stuck to the skin.',
          'ልብስ ከተነደደ እንዲቆሙ፣ እንዲወድቁ እና እንዲሽከረከሩ ይርዱ፤ ከዚያ ነበልባሉን በአቅራቢያ ባለ ሰው ሠራሽ ያልሆነ ከባድ ጨርቅ ያፍኑ። የሙቀት ምንጩን ያጥፉ። ከቆዳው ጋር የተጣበቀ ልብስ አይጎትቱ።'
        ),
        step(
          'Cool with running water',
          'በሚፈስ ውሃ ያቀዝቅዙ',
          'Hold the burn under cool running water as soon as you can.',
          'ቃጠሎውን በተቻለ ፍጥነት በቀዝቃዛ የሚፈስ ውሃ ሥር ይያዙ።',
          'The NHS says to do this for 20 minutes, ideally within 3 hours. Mayo Clinic says about 10 minutes of cool, not cold, water for a minor burn. Do not use ice, iced water, or very cold water. If there is no tap, use cool bottled water or a wet towel. Keep cooling a burn on the face with a cool wet cloth rather than pouring water over the airway.',
          'NHS ይህን ለ20 ደቂቃ፣ በተለይ በ3 ሰዓት ውስጥ፣ እንዲደረግ ይላል። ማዮ ክሊኒክ ለትንሽ ቃጠሎ ወደ 10 ደቂቃ ቀዝቃዛ፣ በጣም ቀዝቃዛ ያልሆነ ውሃ ይላል። በረዶ፣ የበረዶ ውሃ ወይም በጣም ቀዝቃዛ ውሃ አይጠቀሙ። ቧንቧ ከሌለ ቀዝቃዛ የጠርሙስ ውሃ ወይም እርጥብ ፎጣ ይጠቀሙ። በፊት ላይ ያለ ቃጠሎ ውሃ ወደ አየር መንገድ ከማፍሰስ ይልቅ በቀዝቃዛ እርጥብ ጨርቅ ያቀዝቅዙ።'
        ),
        step(
          'Remove tight items that are not stuck',
          'ያልተጣበቁ ጠባብ ነገሮችን ያውጡ',
          'Take off jewelry, watches, and clothing near the burn before the area swells.',
          'ቦታው ከማበጥ በፊት በቃጠሎው አጠገብ ያሉ ጌጣጌጦችን፣ ሰዓቶችን እና ልብሶችን ያውጡ።',
          'Do this while the burn is cooling if you can. Leave anything that is stuck to the skin. Do not peel away tar or melted material.',
          'ከቻሉ ቃጠሎው እየቀዘቀዘ ሳለ ይህን ያድርጉ። ከቆዳው ጋር የተጣበቀን ነገር ይተዉት። ሬንጅ ወይም የቀለጠ ነገር አይልጡ።'
        ),
        step(
          'Cover loosely after cooling',
          'ከቀዘቀዘ በኋላ በላላ ይሸፍኑ',
          'Cover the burn with cling film, a clean non-fluffy cloth, or sterile gauze.',
          'ቃጠሎውን በክሊንግ ፊልም፣ በንጹህ የማይበጠብጥ ጨርቅ ወይም በንጹህ ጋውዝ ይሸፍኑ።',
          'Lay the cover over the burn. Do not wrap cling film tightly around an arm, leg, finger, or chest, because swelling can cut off circulation. Do not use sticky plasters on the burn itself.',
          'ሽፋኑን በቃጠሎው ላይ ያኑሩ። ክሊንግ ፊልምን በእጅ፣ በእግር፣ በጣት ወይም በደረት ዙሪያ በጠባብ አታሽጉ፤ ማበጥ የደም ዝውውርን ሊዘጋ ይችላል። በቃጠሎው ላይ የሚጣበቅ ፕላስተር አይጠቀሙ።'
        ),
        step(
          'Keep the rest of the body warm',
          'የቀረውን ሰውነት ሞቅ ያድርጉ',
          'Cool the burn, but cover unburned areas with a blanket.',
          'ቃጠሎውን ያቀዝቅዙ፣ ነገር ግን ያልተቃጠሉ ቦታዎችን በብርድ ልብስ ይሸፍኑ።',
          'This matters most for a large burn and for a baby, child, or older adult. If the person starts shivering badly, stop cooling and get emergency help.',
          'ይህ ለሰፊ ቃጠሎ እና ለሕፃን፣ ለልጅ ወይም ለአረጋዊ በጣም አስፈላጊ ነው። ሰውየው በከፍተኛ ሁኔታ መንቀጥቀጥ ከጀመረ ማቀዝቀዝ ያቁሙ እና የድንገተኛ እርዳታ ያግኙ።'
        ),
      ],
    },
    {
      id: 'special-burns',
      title: L('Chemical and electrical burns', 'የኬሚካል እና የኤሌክትሪክ ቃጠሎ'),
      intro: L(
        'These burns need emergency services even when the skin mark looks small.',
        'እነዚህ ቃጠሎዎች የቆዳው ምልክት ትንሽ ቢመስልም የድንገተኛ አገልግሎት ይፈልጋሉ።'
      ),
      steps: [
        step(
          'Chemical burn: rinse, do not neutralize',
          'የኬሚካል ቃጠሎ፡ ያጥቡ፣ አያስተካክሉ',
          'Protect your own skin, brush off dry powder if you can do it safely, then rinse with lots of cool running water.',
          'የራስዎን ቆዳ ይጠብቁ፣ ደረቅ ዱቄትን በደህና ማንሳት ከቻሉ ያብሩ፣ ከዚያ በብዙ ቀዝቃዛ የሚፈስ ውሃ ያጥቡ።',
          'NHS inform advises rinsing a chemical burn for at least 20 minutes. Remove contaminated clothing while rinsing if it is not stuck. Do not put another chemical on it to “cancel” the first one. Call emergency services.',
          'NHS inform የኬሚካል ቃጠሎ ቢያንስ ለ20 ደቂቃ እንዲታጠብ ይመክራል። ካልተጣበቀ የተበከለ ልብስ እያጠቡ ያውጡ። የመጀመሪያውን ለማጥፋት ሌላ ኬሚካል አያድርጉ። የድንገተኛ አገልግሎት ይደውሉ።'
        ),
        step(
          'Electrical burn: switch off the power first',
          'የኤሌክትሪክ ቃጠሎ፡ መጀመሪያ ኃይሉን ያጥፉ',
          'Do not touch the person while they are still in contact with electricity.',
          'ሰውየው ከኤሌክትሪክ ጋር እያለ አይንኩ።',
          'Turn the power off at the source if you can do it safely. Once contact is broken, call emergency services. Start CPR only if you are trained and the person is unresponsive and not breathing normally. A small skin mark can hide a deep injury.',
          'በደህና ማድረግ ከቻሉ ኃይሉን ከምንጩ ያጥፉ። ንክኪው ከተቋረጠ በኋላ የድንገተኛ አገልግሎት ይደውሉ። CPR የሚጀምሩት የሰለጠኑ ከሆኑ እና ሰውየው ምላሽ የማይሰጥና በመደበኛነት የማይተነፍስ ከሆነ ብቻ ነው። ትንሽ የቆዳ ምልክት ጥልቅ ጉዳትን ሊደብቅ ይችላል።'
        ),
      ],
    },
  ],
  doNot: [
    L(
      'Do not put ice, butter, oil, toothpaste, egg, honey, herbs, flour, or ointment on a fresh burn.',
      'በአዲስ ቃጠሎ ላይ በረዶ፣ ቅቤ፣ ዘይት፣ የጥርስ ሳሙና፣ እንቁላል፣ ማር፣ ቅጠላ ቅጠል፣ ዱቄት ወይም ቅባት አያድርጉ።'
    ),
    L(
      'Do not burst blisters. They protect the skin underneath.',
      'አረፋዎችን አትበጥሱ። ከሥራቸው ያለውን ቆዳ ይጠብቃሉ።'
    ),
    L(
      'Do not peel off clothing, plastic, or tar that is stuck to the burn.',
      'ከቃጠሎው ጋር የተጣበቀ ልብስ፣ ፕላስቲክ ወይም ሬንጅ አይልጡ።'
    ),
    L(
      'Do not wrap the burn tightly, and do not use fluffy cotton that leaves fibers in the wound.',
      'ቃጠሎውን በጠባብ አታሽጉ፣ እና በቁስሉ ውስጥ ፋይበር የሚተው ለስላሳ ጥጥ አይጠቀሙ።'
    ),
    L(
      'Do not try to neutralize a chemical burn with another chemical.',
      'የኬሚካል ቃጠሎን በሌላ ኬሚካል ለማስተካከል አይሞክሩ።'
    ),
  ],
  whenToSeekHelp: [
    L(
      'The burn is deep, leathery, white, brown, black, or larger than about 8 centimetres (about 3 inches) across. Mayo Clinic lists this size as a reason for emergency care.',
      'ቃጠሎው ጥልቅ፣ እንደ ቆዳ የጠነከረ፣ ነጭ፣ ቡናማ፣ ጥቁር ወይም ከ8 ሴንቲ ሜትር (ወደ 3 ኢንች) በላይ ሰፊ ከሆነ። ማዮ ክሊኒክ ይህን ስፋት የድንገተኛ እንክብካቤ ምክንያት አድርጎ ይዘረዝራል።'
    ),
    L(
      'The burn is on the face, hands, feet, genitals, buttocks, or a major joint, or it wraps around an arm, leg, neck, or chest.',
      'ቃጠሎው በፊት፣ በእጅ፣ በእግር፣ በጾታዊ አካል፣ በታችኛው ክፍል ወይም በትልቅ መገጣጠሚያ ላይ ከሆነ፣ ወይም እጅን፣ እግርን፣ አንገትን ወይም ደረትን ከከበበ።'
    ),
    L(
      'The burn was caused by chemicals, electricity, or lightning, or the person inhaled smoke.',
      'ቃጠሎው በኬሚካል፣ በኤሌክትሪክ ወይም በመብረቅ ከደረሰ፣ ወይም ሰውየው ጢስ ከተነፈሰ።'
    ),
    L(
      'The person is a baby, an older adult, or is pregnant, or the burn is swelling very fast.',
      'ሰውየው ሕፃን፣ አረጋዊ ወይም ነፍሰ ጡር ከሆነ፣ ወይም ቃጠሎው በጣም በፍጥነት እያበጠ ከሆነ።'
    ),
    L(
      'You are not sure what to do. A small burn can still need a clinician, especially in a young child.',
      'ምን ማድረግ እንዳለብዎ እርግጠኛ ካልሆኑ። ትንሽ ቃጠሎም የጤና ባለሙያ ሊፈልግ ይችላል፤ በተለይ በትንሽ ልጅ ላይ።'
    ),
  ],
  aftercare: [
    L(
      'While you wait, keep the cover clean, keep the person warm, and watch breathing. Do not start creams unless a clinician tells you to.',
      'እየጠበቁ ሳለ ሽፋኑን ንጹህ ያድርጉ፣ ሰውየውን ሞቅ ያድርጉ እና ትንፋሽን ይከታተሉ። የጤና ባለሙያ ካልነገሮት ቅባት አይጀምሩ።'
    ),
    L(
      'A minor burn that was cooled may still need checking if pain is severe, blisters are large, or you are unsure. Ask a clinician or pharmacist before giving pain medicine, especially to a child.',
      'የቀዘቀዘ ትንሽ ቃጠሎ ህመሙ ከባድ ከሆነ፣ አረፋዎቹ ትልቅ ከሆኑ ወይም እርግጠኛ ካልሆኑ አሁንም ምርመራ ሊፈልግ ይችላል። የህመም ማስታገሻ ከመስጠትዎ በፊት፣ በተለይ ለልጅ፣ የጤና ባለሙያ ወይም ፋርማሲስት ይጠይቁ።'
    ),
    L(
      'Afterward, get care if pain increases, redness spreads, pus appears, or the person develops a fever. Those can be signs of infection.',
      'በኋላ ህመም ከጨመረ፣ መቅላት ከተስፋፋ፣ ቢጫ ፈሳሽ ከታየ ወይም ሰውየው ትኩሳት ካለበት እንክብካቤ ያግኙ። እነዚህ የኢንፌክሽን ምልክቶች ሊሆኑ ይችላሉ።'
    ),
  ],
  safetyWarnings: [
    L(
      'Do not cool a large burn for so long that a baby, child, or older adult becomes dangerously cold. Warm the rest of the body and get emergency help.',
      'ሕፃን፣ ልጅ ወይም አረጋዊ አደገኛ በሆነ ሁኔታ እስኪበርድ ድረስ ሰፊ ቃጠሎን አያቀዝቅዙ። የቀረውን ሰውነት ያሞቁ እና የድንገተኛ እርዳታ ያግኙ።'
    ),
    L(
      'Cooling times differ between the NHS (about 20 minutes) and Mayo Clinic (about 10 minutes for a minor burn). Follow emergency dispatchers if you are on the phone with them.',
      'የማቀዝቀዣ ጊዜ በNHS (ወደ 20 ደቂቃ) እና በማዮ ክሊኒክ (ለትንሽ ቃጠሎ ወደ 10 ደቂቃ) ይለያያል። ከድንገተኛ ላኪዎች ጋር በስልክ ከሆኑ የእነሱን መመሪያ ይከተሉ።'
    ),
  ],
  sources: [
    {
      name: 'NHS',
      title: 'Burns and scalds',
      url: 'https://www.nhs.uk/conditions/burns-and-scalds/',
    },
    {
      name: 'Mayo Clinic',
      title: 'Burns: First aid',
      url: 'https://www.mayoclinic.org/first-aid/first-aid-burns/basics/art-20056649',
    },
    {
      name: 'NHS inform',
      title: 'First aid — burns, chemical burns, and electric shock',
      url: 'https://www.nhsinform.scot/tests-and-treatments/emergencies/first-aid/',
    },
  ],
};
