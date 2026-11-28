import { L } from '../../utils/localeText';

const step = (titleEn, titleAm, actionEn, actionAm, howEn, howAm) => ({
  title: L(titleEn, titleAm),
  action: L(actionEn, actionAm),
  how: L(howEn, howAm),
});

export const seizuresGuide = {
  categoryId: 'seizures',
  reviewStatus: 'pending_professional_review',
  summary: L(
    'Most seizures stop on their own within a few minutes. Your job is to protect the person from injury, time the seizure, and call for emergency help when CDC or first-aid guidelines say it is needed.',
    'አብዛኛዎቹ መንቀጥቀጦች በጥቂት ደቂቃዎች ውስጥ በራሳቸው ይቆማሉ። ሥራዎ ሰውየውን ከጉዳት መጠበቅ፣ የመንቀጥቀጡን ጊዜ መቁጠር እና CDC ወይም የመጀመሪያ እርዳታ መመሪያዎች ሲሉ የድንገተኛ እርዳታ መጥራት ነው።'
  ),
  immediateWarning: L(
    'Call emergency services if a seizure lasts longer than 5 minutes, if another seizure starts before the person recovers, if breathing does not return, if they are injured, pregnant, in water, or if this is their first seizure. In Ethiopia, ambulance services are often reached at 907.',
    'መንቀጥቀጥ ከ5 ደቂቃ በላይ ከቆየ፣ ሰውየው ሳያገግም ሌላ መንቀጥቀጥ ከጀመረ፣ ትንፋሽ ካልተመለሰ፣ ከተጎዱ፣ ነፍሰ ጡር ከሆኑ፣ በውሃ ውስጥ ከሆኑ ወይም ይህ የመጀመሪያ መንቀጥቀጣቸው ከሆነ የድንገተኛ አገልግሎት ይደውሉ። በኢትዮጵያ የአምቡላንስ አገልግሎት ብዙ ጊዜ በ907 ይደረሳል።'
  ),
  overview: {
    what: L(
      'A seizure is a sudden surge of electrical activity in the brain. It can look like staring, confusion, a fall, or full-body shaking. Not every seizure looks like a convulsion. This page cannot tell you the cause.',
      'መንቀጥቀጥ በአንጎል ውስጥ ድንገተኛ የኤሌክትሪክ እንቅስቃሴ መጨመር ነው። እንደ መመልከት፣ ግራ መጋባት፣ መውደቅ ወይም መላ ሰውነት መንቀጥቀጥ ሊመስል ይችላል። እያንዳንዱ መንቀጥቀጥ እንደ ሙሉ መንቀጥቀጥ አይመስልም። ይህ ገጽ ምክንያቱን ሊነግርዎት አይችልም።'
    ),
    causes: L(
      'Seizures can happen with epilepsy. They can also happen with fever in young children, low blood sugar, head injury, infection, stroke, pregnancy-related illness, or poisoning. The helper often will not know the cause at the time.',
      'መንቀጥቀጥ ከሚጥል በሽታ ጋር ሊከሰት ይችላል። በትናንሽ ልጆች ትኩሳት፣ ዝቅተኛ የደም ስኳር፣ የራስ ጉዳት፣ ኢንፌክሽን፣ ስትሮክ፣ ከእርግዝና ጋር የተያያዘ ሕመም ወይም መርዝ ጋርም ሊከሰት ይችላል። ረዳቱ በወቅቱ ምክንያቱን ብዙ ጊዜ አያውቅም።'
    ),
    whyDangerous: L(
      'The greatest immediate risks are injury from a fall or from nearby objects, breathing problems, a seizure that does not stop, and a second seizure before recovery. A seizure in water is especially dangerous.',
      'ቅርብ አደጋዎቹ ከመውደቅ ወይም ከአቅራቢያ ነገሮች ጉዳት፣ የመተንፈስ ችግር፣ የማይቆም መንቀጥቀጥ እና ከማገገም በፊት ሁለተኛ መንቀጥቀጥ ናቸው። በውሃ ውስጥ መንቀጥቀጥ በተለይ አደገኛ ነው።'
    ),
    whyImmediate: L(
      'You cannot stop the seizure by holding the person down. You can prevent many injuries by clearing the space, protecting the head, and staying until they are fully awake.',
      'ሰውየውን በመያዝ መንቀጥቀጡን ማቆም አይችሉም። ቦታውን በማጽዳት፣ ራሱን በመጠበቅ እና ሙሉ በሙሉ እስኪነቁ ድረስ በመቆየት ብዙ ጉዳቶችን መከላከል ይችላሉ።'
    ),
  },
  recognition: {
    intro: L(
      'CDC notes that seizures do not all look the same. Use what you see to keep the person safe. Do not decide the seizure type yourself.',
      'CDC መንቀጥቀጦች ሁሉም አንድ ዓይነት እንደማይመስሉ ይገልጻል። ሰውየውን ደህንነቱ የተጠበቀ ለማድረግ ያዩትን ይጠቀሙ። የመንቀጥቀጡን ዓይነት እርስዎ አይወስኑ።'
    ),
    signs: [
      L(
        'A sudden fall, stiffening, or rhythmic jerking of the body or a limb.',
        'ድንገተኛ መውደቅ፣ መጠንከር፣ ወይም የሰውነት ወይም የአካል ክፍል ምት ያለው መንቀጥቀጥ።'
      ),
      L(
        'Staring, confusion, not responding, or repeated small movements such as lip smacking.',
        'መመልከት፣ ግራ መጋባት፣ ምላሽ አለመስጠት፣ ወይም ከንፈር መምታት ያሉ ተደጋጋሚ ትናንሽ እንቅስቃሴዎች።'
      ),
      L(
        'The person may bite the inside of the mouth, lose bladder control, or have pale or bluish skin during a convulsive seizure. Breathing often sounds noisy and then settles.',
        'ሰውየው በሚጥል መንቀጥቀጥ ጊዜ የአፍ ውስጡን ሊነክስ፣ የፊኛ ቁጥጥር ሊያጣ ወይም ገርጦ ወይም ሰማያዊ ቆዳ ሊኖረው ይችላል። ትንፋሽ ብዙ ጊዜ ጫጫታ ያለው ሆኖ ከዚያ ይረጋጋል።'
      ),
      L(
        'Afterward, many people are sleepy, confused, or sore. CDC calls the time to stay with them until they are alert.',
        'በኋላ ብዙ ሰዎች ይተኛሉ፣ ይደናገራሉ ወይም ይታመማሉ። CDC ነቅተው እስኪሆኑ ድረስ ከእነሱ ጋር የሚቆዩበት ጊዜ ብሎ ይጠራዋል።'
      ),
    ],
    distinguish: L(
      'A faint is usually a brief loss of consciousness without prolonged rhythmic jerking. A seizure may include confusion afterward that lasts longer. You do not need to be sure of the difference before you protect the person. If there is jerking, unresponsiveness, or you are unsure, use seizure first aid and call for help when any emergency sign below is present.',
      'ራስን መሳት ብዙ ጊዜ ረጅም ምት ያለው መንቀጥቀጥ ሳይኖር አጭር የንቃት ማጣት ነው። መንቀጥቀጥ በኋላ ረዘም ላለ ጊዜ የሚቆይ ግራ መጋባት ሊኖረው ይችላል። ሰውየውን ከመጠበቅዎ በፊት ልዩነቱን እርግጠኛ መሆን አያስፈልግዎትም። መንቀጥቀጥ፣ ምላሽ አለመስጠት ካለ ወይም እርግጠኛ ካልሆኑ የመንቀጥቀጥ የመጀመሪያ እርዳታ ይጠቀሙ እና ከታች ያለ ማንኛውም የድንገተኛ ምልክት ሲኖር እርዳታ ይጥሩ።'
    ),
  },
  procedures: [
    {
      id: 'during',
      title: L('During the seizure', 'በመንቀጥቀጡ ጊዜ'),
      intro: L(
        'These steps follow CDC seizure first aid and the American Heart Association and American Red Cross first-aid guidance: stay, protect, time, and do not restrain.',
        'እነዚህ ደረጃዎች የCDC የመንቀጥቀጥ የመጀመሪያ እርዳታን እና የአሜሪካ የልብ ማኅበር እና የአሜሪካ ቀይ መስቀል የመጀመሪያ እርዳታ መመሪያን ይከተላሉ፡ ይቆዩ፣ ይጠብቁ፣ ጊዜ ይቁጠሩ እና አይያዙ።'
      ),
      steps: [
        step(
          'Stay calm and stay there',
          'ረጋ ይበሉ እና እዚያው ይቆዩ',
          'Do not leave the person alone. Ask someone nearby to keep others back and to call for help if it is needed.',
          'ሰውየውን ብቻውን አይተዉት። በአቅራቢያ ያለ ሰው ሌሎችን እንዲያርቅ እና አስፈላጊ ከሆነ እርዳታ እንዲጠራ ይጠይቁ።',
          'Note the time the seizure starts. A phone timer is enough. Most seizures last under 2 to 5 minutes, but you should not wait to see if a long one stops on its own.',
          'መንቀጥቀጡ የጀመረበትን ሰዓት ይመዝግቡ። የስልክ ቆጣሪ በቂ ነው። አብዛኛዎቹ መንቀጥቀጦች ከ2 እስከ 5 ደቂቃ በታች ይቆያሉ፣ ነገር ግን ረጅም መንቀጥቀጥ በራሱ ይቆማል ብለው መጠበቅ የለብዎትም።'
        ),
        step(
          'Ease them to the ground',
          'ወደ መሬት ቀስ ብለው ያውርዷቸው',
          'If they are falling or already on the floor, guide them down gently.',
          'እየወደቁ ወይም አስቀድመው መሬት ላይ ከሆኑ ቀስ ብለው ወደ ታች ይምሯቸው።',
          'Do not hold them upright. Turn them gently onto one side, with the mouth pointing toward the ground, so fluid can drain. CDC and the American Heart Association both describe this side position.',
          'ቀጥ ብለው አይያዟቸው። ፈሳሽ እንዲወጣ አፋቸው ወደ መሬት እንዲመለከት ቀስ ብለው ወደ አንድ ጎን ያዙሯቸው። CDC እና የአሜሪካ የልብ ማኅበር ሁለቱም ይህን የጎን አቀማመጥ ይገልጻሉ።'
        ),
        step(
          'Clear the space and protect the head',
          'ቦታውን ያጽዱ እና ራሱን ይጠብቁ',
          'Move hard or sharp objects away. Put something soft and flat, such as a folded jacket, under the head.',
          'ጠንካራ ወይም ስለታም ነገሮችን ያርቁ። እንደ የታጠፈ ጃኬት ያለ ለስላሳ እና ጠፍጣፋ ነገር ከራስ ሥር ያድርጉ።',
          'Take off eyeglasses if you can do it safely. Loosen a tight tie or scarf around the neck. Do not force the jaw open to do this.',
          'በደህና ማድረግ ከቻሉ መነጽር ያውጡ። በአንገት ዙሪያ ያለ ጠባብ ክራቫት ወይም ስካርፍ ያላላቁ። ይህን ለማድረግ መንገጭሉን በኃይል አይክፈቱ።'
        ),
        step(
          'Time it and look for a medical bracelet',
          'ጊዜውን ይቁጠሩ እና የህክምና አምባር ይፈልጉ',
          'Keep timing. If you see a medical bracelet, read it for emergency information.',
          'ጊዜ መቁጠርዎን ይቀጥሉ። የህክምና አምባር ካዩ የድንገተኛ መረጃውን ያንብቡ።',
          'Call emergency services as soon as the seizure passes 5 minutes, or sooner if any other emergency sign in the next section is present. Do not wait a full 5 minutes if the person was injured in the fall, is in water, is pregnant, or has never had a seizure before.',
          'መንቀጥቀጡ 5 ደቂቃ ሲያልፍ፣ ወይም በሚቀጥለው ክፍል ያለ ሌላ የድንገተኛ ምልክት ካለ ቀደም ብሎ የድንገተኛ አገልግሎት ይደውሉ። ሰውየው በመውደቅ ከተጎዳ፣ በውሃ ውስጥ ከሆነ፣ ነፍሰ ጡር ከሆነ ወይም ከዚህ በፊት መንቀጥቀጥ ካላጋጠመው ሙሉ 5 ደቂቃ አይጠብቁ።'
        ),
      ],
    },
    {
      id: 'after',
      title: L('After the shaking stops', 'መንቀጥቀጡ ከቆመ በኋላ'),
      intro: L(
        'Stay until the person is fully awake. Confusion afterward is common and is not, by itself, a reason to give food or drink.',
        'ሰውየው ሙሉ በሙሉ እስኪነቃ ይቆዩ። በኋላ ግራ መጋባት የተለመደ ነው እና በራሱ ምግብ ወይም መጠጥ የመስጠት ምክንያት አይደለም።'
      ),
      steps: [
        step(
          'Check breathing',
          'ትንፋሽን ያረጋግጡ',
          'Once the jerking stops, make sure the person is breathing.',
          'መንቀጥቀጡ ሲቆም ሰውየው መተንፈሱን ያረጋግጡ።',
          'Keep them on their side if fluid is in the mouth. If they are unresponsive and not breathing normally, call emergency services and start CPR only if you are trained. Otherwise follow the dispatcher. CDC says not to give rescue breaths during the seizure itself, because breathing usually returns afterward.',
          'በአፍ ውስጥ ፈሳሽ ካለ በጎናቸው ይቆዩ። ምላሽ አልባ እና በመደበኛነት የማይተነፍሱ ከሆነ የድንገተኛ አገልግሎት ይደውሉ እና CPR የሚጀምሩት የሰለጠኑ ከሆኑ ብቻ ነው። ካልሆነ ላኪውን ይከተሉ። CDC በመንቀጥቀጡ ወቅት ራሱ የአዳኝ ትንፋሽ እንዳይሰጡ ይላል፤ ምክንያቱም ትንፋሽ ብዙ ጊዜ በኋላ ይመለሳል።'
        ),
        step(
          'Let them recover',
          'እንዲያገግሙ ይተዉ',
          'Help them sit in a safe place when they can. Speak calmly and tell them what happened.',
          'ሲችሉ በደህንነቱ በተጠበቀ ቦታ እንዲቀመጡ ይርዱ። በረጋ ብለው ይናገሩ እና ምን እንደሆነ ይንገሯቸው።',
          'Offer to call a family member or friend. Do not offer water, food, or pills until they are fully alert and can swallow safely. CDC lists this as something not to do.',
          'የቤተሰብ አባል ወይም ጓደኛ ለመጥራት ያቅርቡ። ሙሉ በሙሉ ነቅተው በደህና መዋጥ እስኪችሉ ድረስ ውሃ፣ ምግብ ወይም ክኒን አይስጡ። CDC ይህን መደረግ የሌለበት ነገር አድርጎ ይዘረዝራል።'
        ),
        step(
          'Tell clinicians what you saw',
          'ላዩትን ለጤና ባለሙያዎች ይንገሩ',
          'If help is coming, be ready to say how long the seizure lasted, what the movements looked like, and whether the person was injured.',
          'እርዳታ እየመጣ ከሆነ መንቀጥቀጡ ምን ያህል እንደቆየ፣ እንቅስቃሴው ምን እንደሚመስል እና ሰውየው መጎዳቱን ለመናገር ይዘጋጁ።',
          'Do not try to diagnose epilepsy from one event. First seizures, seizures in pregnancy, and seizures with diabetes and loss of consciousness need emergency assessment.',
          'ከአንድ ክስተት የሚጥል በሽታ ለመመርመር አይሞክሩ። የመጀመሪያ መንቀጥቀጥ፣ በእርግዝና ወቅት መንቀጥቀጥ እና ከስኳር በሽታ እና ከንቃት ማጣት ጋር ያለ መንቀጥቀጥ የድንገተኛ ግምገማ ይፈልጋሉ።'
        ),
      ],
    },
  ],
  doNot: [
    L(
      'Do not put a spoon, cloth, finger, or any object in the mouth. CDC says this can injure the teeth or jaw. A person cannot swallow their tongue during a seizure.',
      'ማንኪያ፣ ጨርቅ፣ ጣት ወይም ማንኛውንም ነገር በአፍ ውስጥ አያስገቡ። CDC ይህ ጥርስን ወይም መንገጭልን ሊጎዳ እንደሚችል ይላል። ሰውየው በመንቀጥቀጥ ጊዜ ምላሱን ሊውጥ አይችልም።'
    ),
    L(
      'Do not hold the person down or try to stop the movements. Restraint can injure both of you and does not stop the seizure.',
      'ሰውየውን አይያዙ ወይም እንቅስቃሴውን ለማቆም አይሞክሩ። መያዝ ሁለታችሁንም ሊጎዳ ይችላል እና መንቀጥቀጡን አያቆምም።'
    ),
    L(
      'Do not give food, drink, or oral medicine until the person is fully alert.',
      'ሰውየው ሙሉ በሙሉ ነቅቶ እስኪሆን ድረስ ምግብ፣ መጠጥ ወይም በአፍ የሚወሰድ መድኃኒት አይስጡ።'
    ),
    L(
      'Do not splash water on them, burn them, or use other practices meant to “wake” them. These do not stop a seizure and can cause harm.',
      'ውሃ አያረጩባቸው፣ አያቃጥሏቸው ወይም ለማንቃት የታሰቡ ሌሎች ልምዶችን አይጠቀሙ። እነዚህ መንቀጥቀጥን አያቆሙም እና ጉዳት ሊያደርሱ ይችላሉ።'
    ),
    L(
      'Do not give fever medicine to try to stop a seizure in a child. The American Heart Association and Red Cross say antipyretics such as acetaminophen or ibuprofen do not stop a febrile seizure or prevent the next one.',
      'በልጅ ላይ መንቀጥቀጥን ለማቆም የትኩሳት መድኃኒት አይስጡ። የአሜሪካ የልብ ማኅበር እና ቀይ መስቀል አሲታሚኖፌን ወይም አይቡፕሮፌን ያሉ የትኩሳት መድኃኒቶች የትኩሳት መንቀጥቀጥን አያቆሙም ወይም ቀጣዩን አይከላከሉም ይላሉ።'
    ),
  ],
  whenToSeekHelp: [
    L(
      'The seizure lasts longer than 5 minutes. CDC and the American Heart Association both use this cutoff for emergency help.',
      'መንቀጥቀጡ ከ5 ደቂቃ በላይ ይቆያል። CDC እና የአሜሪካ የልብ ማኅበር ሁለቱም ይህን ወሰን ለድንገተኛ እርዳታ ይጠቀማሉ።'
    ),
    L(
      'A second seizure starts before the person has returned to their usual state.',
      'ሰውየው ወደ ተለመደው ሁኔታው ከመመለሱ በፊት ሁለተኛ መንቀጥቀጥ ይጀምራል።'
    ),
    L(
      'They have trouble breathing or do not wake after the seizure.',
      'መተንፈስ ያቅታቸዋል ወይም ከመንቀጥቀጡ በኋላ አይነቁም።'
    ),
    L(
      'They are injured, the seizure happened in water, they are pregnant, they have diabetes and lose consciousness, or this is their first seizure.',
      'ተጎድተዋል፣ መንቀጥቀጡ በውሃ ውስጥ ሆኗል፣ ነፍሰ ጡር ናቸው፣ የስኳር በሽታ አለባቸው እና ንቃታቸውን አጥተዋል፣ ወይም ይህ የመጀመሪያ መንቀጥቀጣቸው ነው።'
    ),
    L(
      'The person is an infant younger than 6 months. The American Heart Association and Red Cross list this as a reason to call emergency services.',
      'ሰውየው ከ6 ወር በታች የሆነ ሕፃን ነው። የአሜሪካ የልብ ማኅበር እና ቀይ መስቀል ይህን የድንገተኛ አገልግሎት የመጥራት ምክንያት አድርገው ይዘረዝራሉ።'
    ),
    L(
      'They do not return to their usual alertness within about 5 to 10 minutes after the shaking stops.',
      'መንቀጥቀጡ ከቆመ በኋላ በ5 እስከ 10 ደቂቃ ውስጥ ወደ ተለመደው ንቃታቸው አይመለሱም።'
    ),
  ],
  aftercare: [
    L(
      'If emergency signs are absent and the person has a known seizure condition with a care plan, follow that plan and stay until they are safe to rest or travel with help.',
      'የድንገተኛ ምልክቶች ከሌሉ እና ሰውየው የታወቀ የመንቀጥቀጥ ሁኔታ እና የእንክብካቤ እቅድ ካለው፣ ያንን እቅድ ይከተሉ እና በእርዳታ ለማረፍ ወይም ለመጓዝ ደህንነታቸው እስኪጠበቅ ይቆዩ።'
    ),
    L(
      'A child with a fever who has a seizure still needs medical assessment, especially if it is the first time, it lasts more than 5 minutes, or breathing is difficult. Do not put the child in a cold bath.',
      'ትኩሳት ያለበት እና የተንቀጠቀጠ ልጅ አሁንም የህክምና ግምገማ ይፈልጋል፤ በተለይ ለመጀመሪያ ጊዜ ከሆነ፣ ከ5 ደቂቃ በላይ ከቆየ ወይም መተንፈስ ከባድ ከሆነ። ልጁን በቀዝቃዛ መታጠቢያ ውስጥ አያስገቡ።'
    ),
    L(
      'Write down the time and what you saw. That record helps the clinician more than a guessed diagnosis.',
      'ሰዓቱን እና ያዩትን ይጻፉ። ያ መዝገብ ከተገመተ ምርመራ ይልቅ ለጤና ባለሙያው ይረዳል።'
    ),
  ],
  safetyWarnings: [
    L(
      'Not every seizure needs an ambulance, but the situations listed under emergency help do. When you are unsure, call.',
      'እያንዳንዱ መንቀጥቀጥ አምቡላንስ አይፈልግም፣ ነገር ግን በድንገተኛ እርዳታ ሥር የተዘረዘሩት ሁኔታዎች ይፈልጋሉ። እርግጠኛ ካልሆኑ ይደውሉ።'
    ),
    L(
      'Do not drive the person yourself if they are still confused, injured, pregnant, or had a first seizure. Use emergency services.',
      'አሁንም የተደናገጡ፣ የተጎዱ፣ ነፍሰ ጡር ወይም የመጀመሪያ መንቀጥቀጥ ካጋጠማቸው እርስዎ አያሽከረክሩ። የድንገተኛ አገልግሎት ይጠቀሙ።'
    ),
  ],
  sources: [
    {
      name: 'CDC',
      title: 'First aid for seizures',
      url: 'https://www.cdc.gov/epilepsy/first-aid-for-seizures/',
    },
    {
      name: 'American Heart Association and American Red Cross',
      title: '2024 Guidelines for First Aid — seizures',
      url: 'https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines',
    },
    {
      name: 'Mayo Clinic',
      title: 'Seizure first aid',
      url: 'https://www.mayoclinic.org/diseases-conditions/seizure/diagnosis-treatment/drc-20365730',
    },
  ],
};
