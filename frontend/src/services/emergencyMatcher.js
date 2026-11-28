import { EMERGENCY_CATEGORY_MAP } from '../data/emergencyCategories';
import { EMERGENCY_KEYWORD_RULES } from '../data/emergencyKeywords';

function normalizeAmharicText(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }
  return text.trim().replace(/\s+/g, ' ');
}

function getConfidenceLevel(score, matchedCount) {
  if (score >= 4 || matchedCount >= 2) {
    return 'high';
  }
  if (score >= 2) {
    return 'medium';
  }
  if (score >= 1) {
    return 'low';
  }
  return 'none';
}

export const CONFIDENCE_LABELS_AM = {
  high: 'ከፍተኛ የቃላት መመሳሰል',
  medium: 'መካከለኛ የቃላት መመሳሰል',
  low: 'ዝቅተኛ የቃላት መመሳሰል',
  none: 'ተዛማጅ አልተገኘም',
};

/**
 * Transparent keyword/rule-based emergency category matcher.
 * Never treats output as a medical diagnosis; user confirmation is always required.
 */
export function matchEmergencyCategory(transcript) {
  const normalized = normalizeAmharicText(transcript);

  if (!normalized) {
    return {
      matched: false,
      isUnknown: true,
      suggestedCategoryId: null,
      confidence: 'none',
      confidenceLabelAm: CONFIDENCE_LABELS_AM.none,
      matchedKeywords: [],
      candidates: [],
      explanationAm:
        'የተጻፈ ወይም የተተረጎመ መግለጫ ስላልተገኘ ምድብ መጠቆም አልተቻለም። እባክዎ ሁኔታውን በጽሑፍ ይግለጹ ወይም ከታች በእጅ ይምረጡ።',
    };
  }

  const candidates = Object.entries(EMERGENCY_KEYWORD_RULES)
    .map(([categoryId, rules]) => {
      const matchedKeywords = [];
      let score = 0;

      for (const phrase of rules.phrases || []) {
        if (normalized.includes(phrase)) {
          matchedKeywords.push(phrase);
          score += 3;
        }
      }

      for (const keyword of rules.keywords || []) {
        if (normalized.includes(keyword) && !matchedKeywords.includes(keyword)) {
          matchedKeywords.push(keyword);
          score += 1;
        }
      }

      return {
        categoryId,
        score,
        matchedKeywords,
      };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (candidates.length === 0) {
    return {
      matched: false,
      isUnknown: true,
      suggestedCategoryId: null,
      confidence: 'none',
      confidenceLabelAm: CONFIDENCE_LABELS_AM.none,
      matchedKeywords: [],
      candidates: [],
      explanationAm:
        'በገለጹት ጽሑፍ ውስጥ ከአራቱ የአደጋ ምድቦች ጋር የሚዛመድ ቁልፍ ቃል አልተገኘም። ጽሑፉን ማስተካከል ወይም ከታች ያሉትን መመሪያዎች በእጅ መምረጥ ይችላሉ።',
    };
  }

  const bestMatch = candidates[0];
  const category = EMERGENCY_CATEGORY_MAP[bestMatch.categoryId];
  const confidence = getConfidenceLevel(
    bestMatch.score,
    bestMatch.matchedKeywords.length
  );

  return {
    matched: true,
    isUnknown: false,
    suggestedCategoryId: bestMatch.categoryId,
    confidence,
    confidenceLabelAm: CONFIDENCE_LABELS_AM[confidence],
    matchedKeywords: bestMatch.matchedKeywords,
    candidates,
    explanationAm: `በጽሑፉ ውስጥ በተገኙት ቁልፍ ቃላት (${bestMatch.matchedKeywords.join('፣ ')}) መሠረት «${category?.titleAm || bestMatch.categoryId}» ተጠቁሟል። ይህ የህክምና ምርመራ ሳይሆን የቃላት መመሳሰል ጥቆማ ብቻ ነው፤ እባክዎ መመሪያውን ከመክፈትዎ በፊት ያረጋግጡ።`,
  };
}
