import { L } from '../../utils/localeText';

const step = (titleEn, titleAm, actionEn, actionAm, howEn, howAm) => ({
  title: L(titleEn, titleAm),
  action: L(actionEn, actionAm),
  how: L(howEn, howAm),
});

export const chokingGuide = {
  categoryId: 'choking',
  reviewStatus: 'pending_professional_review',
  summary: L(
    'Mild choking needs encouragement to cough. Severe choking needs back blows and, for people over 1 year, abdominal thrusts. Infants need back blows and chest thrusts, not abdominal thrusts.',
    'ቀላል መታነቅ ሰውየው እንዲሳል ማበረታታት ይፈልጋል። ከባድ መታነቅ የጀርባ መምታት እና፣ ከ1 ዓመት በላይ ለሆኑ ሰዎች፣ የሆድ ግፊት ይፈልጋል። ሕፃናት የጀርባ መምታት እና የደረት ግፊት ይፈልጋሉ፣ የሆድ ግፊት አይደለም።'
  ),
  immediateWarning: L(
    'Severe choking is life-threatening. If the person cannot cough, speak, cry, or breathe, act immediately and get emergency help. In Ethiopia, ambulance services are often reached at 907. If another person is with you, they should call while you start first aid.',
    'ከባድ መታነቅ ለሕይወት አስጊ ነው። ሰውየው ማሳል፣ መናገር፣ ማልቀስ ወይም መተንፈስ ካልቻለ ወዲያውኑ ይተግብሩ እና የድንገተኛ እርዳታ ያግኙ። በኢትዮጵያ የአምቡላንስ አገልግሎት ብዙ ጊዜ በ907 ይደረሳል። ሌላ ሰው ካለዎት እርስዎ የመጀመሪያ እርዳታ ሲጀምሩ እሱ ይደውል።'
  ),
  overview: {
    what: L(
      'Choking happens when food or an object blocks the airway so air cannot reach the lungs. It is an emergency when the blockage is severe. This page does not replace a certified first-aid course.',
      'መታነቅ ምግብ ወይም ነገር የአየር መንገዱን ሲዘጋው አየር ወደ ሳንባ መድረስ ሲያቅተው ይከሰታል። መዘጋቱ ከባድ ሲሆን ድንገተኛ አደጋ ነው። ይህ ገጽ የተረጋገጠ የመጀመሪያ እርዳታ ኮርስ አይተካም።'
    ),
    causes: L(
      'Adults most often choke on food. Babies and young children often choke on small objects, or on food that is not cut small enough. Talking or running while eating raises the chance of choking.',
      'አዋቂዎች ብዙ ጊዜ በምግብ ይታነቃሉ። ሕፃናት እና ትናንሽ ልጆች ብዙ ጊዜ በትናንሽ ነገሮች ወይም በበቂ ሁኔታ ባልተቆረጠ ምግብ ይታነቃሉ። እየበሉ መናገር ወይም መሮጥ የመታነቅ እድልን ይጨምራል።'
    ),
    whyDangerous: L(
      'A complete blockage stops oxygen from reaching the brain. A person can become unresponsive within minutes. Abdominal thrusts and chest thrusts can also cause internal injury, so anyone treated this way should be checked by a clinician afterward.',
      'ሙሉ መዘጋት ኦክስጅን ወደ አንጎል መድረስን ያቆማል። ሰውየው በጥቂት ደቂቃዎች ውስጥ ምላሽ አልባ ሊሆን ይችላል። የሆድ እና የደረት ግፊት የውስጥ ጉዳት ሊያደርሱ ይችላሉ፤ ስለዚህ በዚህ መንገድ የተረዳ ሰው በኋላ በጤና ባለሙያ ሊታይ ይገባል።'
    ),
    whyImmediate: L(
      'A forceful cough can clear a partial blockage. When the cough is weak or absent, back blows and thrusts are used to push the object out before the person becomes unresponsive.',
      'ጠንካራ ሳል ከፊል መዘጋትን ሊያወጣ ይችላል። ሳሉ ደካማ ወይም የሌለ ሲሆን፣ ሰውየው ምላሽ አልባ ከመሆኑ በፊት ነገሩን ለማውጣት የጀርባ መምታት እና ግፊት ጥቅም ላይ ይውላሉ።'
    ),
  },
  recognition: {
    intro: L(
      'Ask “Are you choking?” if the person can respond. The answer, and whether they can cough, tells you which steps to use.',
      'ሰውየው ምላሽ መስጠት ከቻለ «ታንቀዋል?» ብለው ይጠይቁ። መልሱ እና ማሳል መቻላቸው የትኞቹን ደረጃዎች መጠቀም እንዳለብዎ ይነግርዎታል።'
    ),
    signs: [
      L(
        'Mild choking: the person can still speak, cry, breathe, or cough forcefully. They may be able to clear it themselves.',
        'ቀላል መታነቅ፡ ሰውየው አሁንም መናገር፣ ማልቀስ፣ መተንፈስ ወይም በጠንካራ ማሳል ይችላል። እራሳቸው ሊያወጡት ይችሉ ይሆናል።'
      ),
      L(
        'Severe choking: they cannot speak, cry, or breathe. The cough is silent or weak. They may clutch the throat, look panicked, or make a high-pitched sound.',
        'ከባድ መታነቅ፡ መናገር፣ ማልቀስ ወይም መተንፈስ አይችሉም። ሳሉ ፀጥ ያለ ወይም ደካማ ነው። ጉሮሮአቸውን ሊይዙ፣ ሊደነግጡ ወይም ቀጭን ድምጽ ሊያሰሙ ይችላሉ።'
      ),
      L(
        'Blue, gray, or pale lips and skin mean oxygen is low. Treat this as severe choking.',
        'ሰማያዊ፣ ግራጫ ወይም ገርጦ የሆኑ ከንፈሮች እና ቆዳ ኦክስጅን ዝቅተኛ መሆኑን ያመለክታሉ። ይህንን እንደ ከባድ መታነቅ ይያዙ።'
      ),
      L(
        'An infant who cannot cry or cough, and who is struggling silently, needs infant choking first aid at once.',
        'ማልቀስ ወይም ማሳል የማይችል እና በፀጥታ የሚታገል ሕፃን ወዲያውኑ የሕፃን መታነቅ የመጀመሪያ እርዳታ ይፈልጋል።'
      ),
    ],
    distinguish: L(
      'A person who is coughing forcefully is usually still moving some air. Do not start thrusts while that cough is working. Start back blows and thrusts when the cough is ineffective or the person cannot breathe. If you are unsure and the person is getting worse, treat it as severe choking and call emergency services.',
      'በጠንካራ የሚሳል ሰው ብዙ ጊዜ አሁንም የተወሰነ አየር እያንቀሳቀሰ ነው። ያ ሳል እየሠራ ሳለ ግፊት አይጀምሩ። ሳሉ ውጤታማ በማይሆንበት ጊዜ ወይም ሰውየው መተንፈስ በማይችልበት ጊዜ የጀርባ መምታት እና ግፊት ይጀምሩ። እርግጠኛ ካልሆኑ እና ሰውየው እየባሰ ከሄደ እንደ ከባድ መታነቅ ይያዙ እና የድንገተኛ አገልግሎት ይደውሉ።'
    ),
  },
  procedures: [
    {
      id: 'mild',
      title: L('If the person can still cough forcefully', 'ሰውየው አሁንም በጠንካራ ማሳል ከቻለ'),
      intro: L(
        'This applies to adults and to children over 1 year. Do not interfere with an effective cough.',
        'ይህ ለአዋቂዎች እና ከ1 ዓመት በላይ ለሆኑ ልጆች ይሠራል። ውጤታማ ሳልን አይረብሹ።'
      ),
      steps: [
        step(
          'Encourage coughing',
          'ማሳልን ያበረታቱ',
          'Stay with the person and ask them to keep coughing.',
          'ከሰውየው ጋር ይቆዩ እና ማሳል እንዲቀጥሉ ይጠይቁ።',
          'Do not slap the back while a forceful cough is clearing the airway. Do not put your fingers in the mouth. A finger can push the object deeper, and the person may bite you.',
          'ጠንካራ ሳል የአየር መንገዱን እያጸዳ ሳለ ጀርባውን አትምቱ። ጣቶችዎን በአፍ ውስጥ አያስገቡ። ጣት ነገሩን ጠለቅ ሊገፋው ይችላል፣ ሰውየውም ሊነክስዎት ይችላል።'
        ),
        step(
          'Watch for severe choking',
          'ከባድ መታነቅን ይከታተሉ',
          'If the cough becomes weak, or they cannot speak or breathe, treat it as severe choking.',
          'ሳሉ ደካማ ከሆነ፣ ወይም መናገር ወይም መተንፈስ ካቃታቸው፣ እንደ ከባድ መታነቅ ይያዙ።',
          'Call emergency services if the blockage does not clear or the person is getting worse.',
          'መዘጋቱ ካልተወገደ ወይም ሰውየው እየባሰ ከሄደ የድንገተኛ አገልግሎት ይደውሉ።'
        ),
      ],
    },
    {
      id: 'severe-over-one',
      title: L(
        'Severe choking — adults and children over 1 year',
        'ከባድ መታነቅ — አዋቂዎች እና ከ1 ዓመት በላይ ልጆች'
      ),
      intro: L(
        'Mayo Clinic, citing American Red Cross teaching, uses up to five back blows and then up to five abdominal thrusts, repeated until the object comes out. Resuscitation Council UK also uses cough, then up to five back blows, then up to five abdominal thrusts. Learn this in a practical course if you can. The steps below are a reminder, not hands-on training.',
        'ማዮ ክሊኒክ፣ የአሜሪካ ቀይ መስቀል ትምህርትን ጠቅሶ፣ እስከ አምስት የጀርባ መምታት ከዚያ እስከ አምስት የሆድ ግፊት ይጠቀማል፤ ነገሩ እስኪወጣ ይደገማል። የዩኬ የማነቃቃት ምክር ቤትም ሳል፣ ከዚያ እስከ አምስት የጀርባ መምታት፣ ከዚያ እስከ አምስት የሆድ ግፊት ይጠቀማል። ከቻሉ ይህን በተግባር ኮርስ ይማሩ። ከታች ያሉት ደረጃዎች ማስታወሻ ናቸው፣ የእጅ ላይ ስልጠና አይደሉም።'
      ),
      steps: [
        step(
          'Get emergency help',
          'የድንገተኛ እርዳታ ያግኙ',
          'If someone else is present, they should call emergency services immediately. If you are alone, give the first back blows and thrusts, then call as soon as you can. Use speakerphone.',
          'ሌላ ሰው ካለ ወዲያውኑ የድንገተኛ አገልግሎት ይደውል። ብቻዎን ከሆኑ የመጀመሪያውን የጀርባ መምታት እና ግፊት ይስጡ፣ ከዚያ በተቻለ ፍጥነት ይደውሉ። ስፒከር ይጠቀሙ።',
          'Mayo Clinic says a lone helper should give back blows and abdominal thrusts before calling. Resuscitation Council UK says to call if choking continues after the first set of abdominal thrusts, then keep alternating. If you are already on the phone, follow the dispatcher.',
          'ማዮ ክሊኒክ ብቸኛ ረዳት ከመደወሉ በፊት የጀርባ መምታት እና የሆድ ግፊት እንዲሰጥ ይላል። የዩኬ የማነቃቃት ምክር ቤት ከመጀመሪያው የሆድ ግፊት በኋላ መታነቅ ከቀጠለ እንዲደውሉ፣ ከዚያ መቀያየር እንዲቀጥሉ ይላል። አስቀድመው በስልክ ላይ ከሆኑ የላኪውን ይከተሉ።'
        ),
        step(
          'Give up to five back blows',
          'እስከ አምስት የጀርባ መምታት ይስጡ',
          'Stand to the side and slightly behind an adult. Kneel behind a child. Support the chest with one arm and lean them forward.',
          'ከአዋቂ ጎን እና ትንሽ ከኋላ ይቁሙ። ከልጅ ኋላ ይንበረከኩ። ደረታቸውን በአንድ ክንድ ይደግፉ እና ወደ ፊት ያዘንብሏቸው።',
          'Strike up to five separate times between the shoulder blades with the heel of your hand. Check after each blow whether the object has come out. The forward lean helps the object fall out of the mouth instead of farther down.',
          'በእጅዎ ተረከዝ በትከሻ ምላጮች መካከል እስከ አምስት ለየብቻ ይምቱ። ከእያንዳንዱ መምታት በኋላ ነገሩ መውጣቱን ያረጋግጡ። ወደ ፊት ማዘንበል ነገሩ ወደ ታች ከመሄድ ይልቅ ከአፍ እንዲወድቅ ይረዳል።'
        ),
        step(
          'Give up to five abdominal thrusts',
          'እስከ አምስት የሆድ ግፊት ይስጡ',
          'If back blows do not clear the blockage, stand behind the person, or kneel behind a child. Put one foot slightly forward.',
          'የጀርባ መምታት መዘጋቱን ካላወጣ ከሰውየው ኋላ ይቁሙ፣ ወይም ከልጅ ኋላ ይንበረከኩ። አንድ እግርዎን ትንሽ ወደ ፊት ያድርጉ።',
          'Make a fist and place it just above the navel, thumb side in. Grasp the fist with your other hand. Pull sharply inward and upward, as if trying to lift them. Use gentler but still firm pressure for a child. Give up to five thrusts. Do not use abdominal thrusts on a baby under 1 year, on a pregnant person, or when you cannot get your arms around the waist.',
          'አጥብቀው ይያዙ እና አውራ ጣት ወደ ውስጥ አድርገው ከእምብርት በላይ ብቻ ያስቀምጡ። አጥቢያውን በሌላኛው እጅ ይያዙ። ወደ ውስጥ እና ወደ ላይ በስለት ይጎትቱ፣ ለማንሳት እንደሚሞክሩ። ለልጅ ለስላሳ ግን አሁንም ጠንካራ ግፊት ይጠቀሙ። እስከ አምስት ግፊት ይስጡ። ከ1 ዓመት በታች በሆነ ሕፃን፣ በነፍሰ ጡር፣ ወይም እጆችዎን በወገብ ዙሪያ ማድረግ በማይችሉበት ጊዜ የሆድ ግፊት አይጠቀሙ።'
        ),
        step(
          'Alternate until it clears',
          'እስኪወጣ ይቀያይሩ',
          'If the object is still stuck, repeat up to five back blows and up to five abdominal thrusts.',
          'ነገሩ አሁንም ከተጣበቀ እስከ አምስት የጀርባ መምታት እና እስከ አምስት የሆድ ግፊት ይድገሙ።',
          'Stop when the person can breathe, cough, or speak. If they become unresponsive, use the unconscious steps below.',
          'ሰውየው መተንፈስ፣ ማሳል ወይም መናገር ሲችል ያቁሙ። ምላሽ አልባ ከሆኑ ከታች ያሉትን የንቃተ ህሊና ማጣት ደረጃዎች ይጠቀሙ።'
        ),
        step(
          'Pregnant person, or you cannot reach around the waist',
          'ነፍሰ ጡር፣ ወይም በወገብ ዙሪያ መድረስ ካልቻሉ',
          'Give chest thrusts instead of abdominal thrusts.',
          'ከሆድ ግፊት ይልቅ የደረት ግፊት ይስጡ።',
          'Mayo Clinic describes placing your hands at the base of the breastbone, just above where the lowest ribs meet, and pressing inward with a quick thrust. Repeat until the blockage clears or the person becomes unresponsive. Still give back blows as described above.',
          'ማዮ ክሊኒክ እጆችዎን በደረት አጥንት ሥር፣ ዝቅተኛ የጎድን አጥንቶች ከሚገናኙበት በላይ ብቻ አድርገው በፈጣን ግፊት ወደ ውስጥ እንዲጫኑ ይገልጻል። መዘጋቱ እስኪወጣ ወይም ሰውየው ምላሽ አልባ እስኪሆን ይድገሙ። ከላይ እንደተገለጸው የጀርባ መምታትንም ይስጡ።'
        ),
      ],
    },
    {
      id: 'infant',
      title: L('Severe choking — infant under 1 year', 'ከባድ መታነቅ — ከ1 ዓመት በታች ሕፃን'),
      intro: L(
        'Do not use abdominal thrusts on an infant. Mayo Clinic describes back blows and chest thrusts.',
        'በሕፃን ላይ የሆድ ግፊት አይጠቀሙ። ማዮ ክሊኒክ የጀርባ መምታት እና የደረት ግፊት ይገልጻል።'
      ),
      steps: [
        step(
          'Support the infant face down',
          'ሕፃኑን ፊቱ ወደ ታች ይደግፉ',
          'Sit down. Hold the infant face down along your forearm, resting your forearm on your thigh.',
          'ይቀመጡ። ሕፃኑን ፊቱ ወደ ታች በክንድዎ ላይ ይያዙ፣ ክንድዎን በጭኑ ላይ አስቀምጠው።',
          'Support the head by holding the jaw. Keep the head lower than the chest. Do not cover the mouth and nose with your hand.',
          'መንገጭሉን በመያዝ ራሱን ይደግፉ። ራሱ ከደረት በታች ይሁን። አፍን እና አፍንጫን በእጅዎ አይሸፍኑ።'
        ),
        step(
          'Give up to five back blows',
          'እስከ አምስት የጀርባ መምታት ይስጡ',
          'With the heel of your free hand, give up to five firm blows between the shoulder blades.',
          'በነጻ እጅዎ ተረከዝ በትከሻ ምላጮች መካከል እስከ አምስት ጠንካራ መምታት ይስጡ።',
          'Mayo Clinic says to point your fingers upward so you do not hit the back of the head. Check whether the object has come out. The blows should be firm enough to be effective, and controlled enough not to injure the infant.',
          'ማዮ ክሊኒክ የራሱን ጀርባ እንዳትመቱ ጣቶችዎን ወደ ላይ እንዲያመለክቱ ይላል። ነገሩ መውጣቱን ያረጋግጡ። መምታቱ ውጤታማ የሚሆን ያህል ጠንካራ፣ ሕፃኑን የማይጎዳ ያህል ቁጥጥር ያለው ይሁን።'
        ),
        step(
          'Turn the infant and give chest thrusts',
          'ሕፃኑን ገልብጠው የደረት ግፊት ይስጡ',
          'If breathing has not started, turn the infant face up on your forearm, head still lower than the chest.',
          'መተንፈስ ካልጀመረ ሕፃኑን ፊቱ ወደ ላይ በክንድዎ ላይ ይገልብጡ፣ ራሱ አሁንም ከደረት በታች ይሁን።',
          'Place two fingers on the breastbone, just below the nipple line. Mayo Clinic says to press about 1.5 inches (about 4 centimetres), let the chest rise, and give five thrusts. Support the head and neck the whole time.',
          'ሁለት ጣቶች በደረት አጥንት ላይ፣ ከጡት ብትን መስመር በታች ብቻ ያስቀምጡ። ማዮ ክሊኒክ ወደ 1.5 ኢንች (ወደ 4 ሴንቲ ሜትር) እንዲጫኑ፣ ደረቱ እንዲነሳ እና አምስት ግፊት እንዲሰጡ ይላል። ጭንቅላቱን እና አንገቱን ሁልጊዜ ይደግፉ።'
        ),
        step(
          'Repeat and call for help',
          'ይድገሙ እና እርዳታ ይጥሩ',
          'Keep alternating five back blows and five chest thrusts until the object comes out or the infant becomes unresponsive.',
          'ነገሩ እስኪወጣ ወይም ሕፃኑ ምላሽ አልባ እስኪሆን አምስት የጀርባ መምታት እና አምስት የደረት ግፊት ይቀያይሩ።',
          'Call emergency services if you have not already. If the airway is clear but the infant is not breathing, begin infant CPR if you are trained. If you are not trained, follow the dispatcher.',
          'ገና ካልደወሉ የድንገተኛ አገልግሎት ይደውሉ። የአየር መንገዱ ንጹህ ከሆነ ነገር ግን ሕፃኑ ካልተነፈሰ፣ የሰለጠኑ ከሆኑ የሕፃን CPR ይጀምሩ። ካልሰለጠኑ የላኪውን ይከተሉ።'
        ),
      ],
    },
    {
      id: 'unresponsive',
      title: L('If the person becomes unresponsive', 'ሰውየው ምላሽ አልባ ከሆነ'),
      intro: L(
        'Full CPR should be learned in a course. These points are the safety limits from public guidance. They are not a complete CPR lesson.',
        'ሙሉ CPR በኮርስ መማር አለበት። እነዚህ ነጥቦች ከይፋ መመሪያ የመጡ የደህንነት ወሰኖች ናቸው። ሙሉ የCPR ትምህርት አይደሉም።'
      ),
      steps: [
        step(
          'Lower them and call',
          'አውርዷቸው እና ይደውሉ',
          'Lower the person onto their back on a firm surface. Make sure emergency services have been called.',
          'ሰውየውን በጠንካራ ወለል ላይ ጀርባቸው ላይ አውርዱ። የድንገተኛ አገልግሎት መደወሉን ያረጋግጡ።',
          'Use speakerphone so the dispatcher can guide you.',
          'ላኪው ሊመራዎት ስልኩን በስፒከር ይጠቀሙ።'
        ),
        step(
          'Remove only an object you can see',
          'የሚያዩትን ነገር ብቻ ያውጡ',
          'If you can see the object in the mouth, you may sweep it out with a finger.',
          'ነገሩን በአፍ ውስጥ ማየት ከቻሉ በጣት ሊያወጡት ይችላሉ።',
          'Mayo Clinic says never to finger-sweep if you cannot see the object. A blind sweep can push it deeper. This is especially risky in young children. Resuscitation Council UK also says not to use blind finger sweeps.',
          'ማዮ ክሊኒክ ነገሩን ማየት ካልቻሉ በጣት እንዳትፈልጉ ይላል። ዕውር ፍለጋ ጠለቅ ሊገፋው ይችላል። ይህ በትናንሽ ልጆች ላይ በተለይ አደገኛ ነው። የዩኬ የማነቃቃት ምክር ቤትም ዕውር የጣት ፍለጋ እንዳይጠቀሙ ይላል።'
        ),
        step(
          'Start CPR only if you are trained, or follow the dispatcher',
          'CPR የሚጀምሩት የሰለጠኑ ከሆነ ብቻ ነው፣ ወይም ላኪውን ይከተሉ',
          'If the person is unresponsive and not breathing normally, begin CPR if you have been trained.',
          'ሰውየው ምላሽ አልባ እና በመደበኛነት የማይተነፍስ ከሆነ፣ የሰለጠኑ ከሆኑ CPR ይጀምሩ።',
          'If you are not trained, follow the emergency dispatcher’s instructions. Do not give a full CPR sequence from memory if you have not practiced it. Recheck the mouth for a visible object when the dispatcher tells you to.',
          'ካልሰለጠኑ የድንገተኛ ላኪውን መመሪያ ይከተሉ። ካልተለማመዱት ሙሉ የCPR ቅደም ተከተል ከማስታወስ አይስጡ። ላኪው ሲነግሮት አፍን ለሚታይ ነገር እንደገና ይመልከቱ።'
        ),
      ],
    },
  ],
  doNot: [
    L(
      'Do not use abdominal thrusts on an infant under 1 year.',
      'ከ1 ዓመት በታች በሆነ ሕፃን ላይ የሆድ ግፊት አይጠቀሙ።'
    ),
    L(
      'Do not start thrusts while the person is still coughing forcefully.',
      'ሰውየው አሁንም በጠንካራ እያሳለ ሳለ ግፊት አይጀምሩ።'
    ),
    L(
      'Do not put your fingers in the mouth unless you can see the object.',
      'ነገሩን ካላዩ በስተቀር ጣቶችዎን በአፍ ውስጥ አያስገቡ።'
    ),
    L(
      'Do not hang a child upside down or shake them.',
      'ልጅን ራሱ ወደ ታች አይሰቅሉ ወይም አያናውጡ።'
    ),
    L(
      'Do not give food or drink to “wash it down” during severe choking.',
      'በከባድ መታነቅ ጊዜ ለማውረድ ምግብ ወይም መጠጥ አይስጡ።'
    ),
  ],
  whenToSeekHelp: [
    L(
      'The person cannot cough, speak, cry, or breathe, or the cough is weak.',
      'ሰውየው ማሳል፣ መናገር፣ ማልቀስ ወይም መተንፈስ አይችልም፣ ወይም ሳሉ ደካማ ነው።'
    ),
    L(
      'Back blows and thrusts do not clear the blockage quickly, or the person becomes unresponsive.',
      'የጀርባ መምታት እና ግፊት መዘጋቱን በፍጥነት አያወጡም፣ ወይም ሰውየው ምላሽ አልባ ይሆናል።'
    ),
    L(
      'The person is an infant, is pregnant, or you had to use chest thrusts.',
      'ሰውየው ሕፃን ወይም ነፍሰ ጡር ነው፣ ወይም የደረት ግፊት መጠቀም ነበረብዎት።'
    ),
    L(
      'The object came out after abdominal thrusts, chest thrusts, or back blows. Resuscitation Council UK says that person should still be checked by a clinician, because injury or a remaining fragment is possible.',
      'ነገሩ ከሆድ ግፊት፣ ከደረት ግፊት ወይም ከጀርባ መምታት በኋላ ወጥቷል። የዩኬ የማነቃቃት ምክር ቤት ያ ሰው አሁንም በጤና ባለሙያ ሊታይ እንዳለበት ይላል፤ ጉዳት ወይም የቀረ ቁራጭ ሊኖር ይችላል።'
    ),
    L(
      'You are choking and you are alone. Call emergency services, then give yourself abdominal thrusts if you can: fist just above the navel, other hand over the fist, bend over a chair or counter, and thrust inward and upward.',
      'እርስዎ ታንቀዋል እና ብቻዎን ነዎት። የድንገተኛ አገልግሎት ይደውሉ፣ ከዚያ ከቻሉ ለራስዎ የሆድ ግፊት ይስጡ፡ አጥብቀው ከእምብርት በላይ ብቻ፣ ሌላኛው እጅ በአጥቢያው ላይ፣ በወንበር ወይም በጠረጴዛ ላይ ጎንበስ ብለው ወደ ውስጥ እና ወደ ላይ ይግፉ።'
    ),
  ],
  aftercare: [
    L(
      'Stay until the person is breathing normally and emergency help arrives, or until a clinician has said what to do next.',
      'ሰውየው በመደበኛነት እስኪተነፍስ እና የድንገተኛ እርዳታ እስኪደርስ፣ ወይም የጤና ባለሙያ ቀጣዩን እርምጃ እስኪናገር ይቆዩ።'
    ),
    L(
      'Even after a successful rescue, abdominal and chest thrusts can bruise or injure the inside of the body. Getting checked is part of the care, not a sign that first aid failed.',
      'ማዳን ከተሳካ በኋላም የሆድ እና የደረት ግፊት የሰውነት ውስጡን ሊቦርቁ ወይም ሊጎዱ ይችላሉ። መመርመር የእንክብካቤው አካል ነው፣ የመጀመሪያ እርዳታው እንዳልተሳካ ምልክት አይደለም።'
    ),
    L(
      'For a child, a clinician should also look for any piece that may still be in the airway.',
      'ለልጅ፣ የጤና ባለሙያ አሁንም በአየር መንገድ ውስጥ ሊኖር የሚችል ቁራጭ ሊፈልግ ይገባል።'
    ),
  ],
  safetyWarnings: [
    L(
      'Back blows, abdominal thrusts, and chest thrusts can injure if they are done incorrectly. The descriptions here follow published first-aid steps and still need professional review for this app.',
      'የጀርባ መምታት፣ የሆድ ግፊት እና የደረት ግፊት በስህተት ከተደረጉ ሊጎዱ ይችላሉ። እዚህ ያሉት መግለጫዎች የታተሙ የመጀመሪያ እርዳታ ደረጃዎችን ይከተላሉ እና ለዚህ መተግበሪያ አሁንም የባለሙያ ግምገማ ይፈልጋሉ።'
    ),
    L(
      'If you have not practiced infant choking first aid, call emergency services immediately and follow their instructions while you do your best to support the infant’s head.',
      'የሕፃን መታነቅ የመጀመሪያ እርዳታ ካልተለማመዱ ወዲያውኑ የድንገተኛ አገልግሎት ይደውሉ እና የሕፃኑን ራስ ለመደገፍ እየሞከሩ መመሪያቸውን ይከተሉ።'
    ),
  ],
  sources: [
    {
      name: 'Mayo Clinic',
      title: 'Choking: First aid',
      url: 'https://www.mayoclinic.org/first-aid/first-aid-choking/basics/art-20056637',
    },
    {
      name: 'Resuscitation Council UK',
      title: 'First aid guidelines — choking in an adult',
      url: 'https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/first-aid-guidelines',
    },
    {
      name: 'NHS inform',
      title: 'First aid — choking in adults and children over 1 year',
      url: 'https://www.nhsinform.scot/tests-and-treatments/emergencies/first-aid/',
    },
  ],
};
