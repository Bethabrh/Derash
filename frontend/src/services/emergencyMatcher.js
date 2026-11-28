import { EMERGENCY_KEYWORD_RULES } from '../data/emergencyKeywords';

function normalizeText(text) {
  if (!text || typeof text !== 'string') {
    return '';
  }
  return text.trim().replace(/\s+/g, ' ');
}

function includesTerm(text, term) {
  if (/[a-z]/i.test(term)) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i').test(text);
  }
  return text.includes(term);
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

/**
 * Keyword matcher only. The screen explains the result and always asks the
 * person to confirm the category. It does not diagnose.
 */
export function matchEmergencyCategory(transcript) {
  const normalized = normalizeText(transcript);

  if (!normalized) {
    return {
      matched: false,
      isUnknown: true,
      suggestedCategoryId: null,
      confidence: 'none',
      matchedKeywords: [],
      candidates: [],
      reason: 'empty',
    };
  }

  const candidates = Object.entries(EMERGENCY_KEYWORD_RULES)
    .map(([categoryId, rules]) => {
      const matchedKeywords = [];
      let score = 0;

      for (const phrase of rules.phrases || []) {
        if (includesTerm(normalized, phrase)) {
          matchedKeywords.push(phrase);
          score += 3;
        }
      }

      for (const keyword of rules.keywords || []) {
        if (includesTerm(normalized, keyword) && !matchedKeywords.some((item) => item.includes(keyword))) {
          matchedKeywords.push(keyword);
          score += 1;
        }
      }

      return { categoryId, score, matchedKeywords };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (candidates.length === 0) {
    return {
      matched: false,
      isUnknown: true,
      suggestedCategoryId: null,
      confidence: 'none',
      matchedKeywords: [],
      candidates: [],
      reason: 'no-match',
    };
  }

  const bestMatch = candidates[0];
  return {
    matched: true,
    isUnknown: false,
    suggestedCategoryId: bestMatch.categoryId,
    confidence: getConfidenceLevel(bestMatch.score, bestMatch.matchedKeywords.length),
    matchedKeywords: bestMatch.matchedKeywords,
    candidates,
    reason: 'matched',
  };
}
