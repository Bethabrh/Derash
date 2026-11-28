# DERASH – Project Proposal & Architecture Summary

## 1. Overview
**Derash** (ደራሽ) is an Amharic voice-powered emergency first-aid web application developed by a student hackathon team. It helps Amharic speakers quickly locate structured first-aid guidance during emergencies either by describing the situation with their voice or by browsing emergency categories manually.

Derash is strictly an informational first-aid guide, **not** a medical diagnosis or treatment-prescribing system.

## 2. User Journey
`HOME` -> `VOICE RECORDING` -> `MOCK TRANSCRIPTION` -> `TRANSCRIPT REVIEW & EDIT` -> `CATEGORY CONFIRMATION` -> `FIRST-AID GUIDE`

Manual alternative: `HOME` -> `FIRST AID GUIDES` -> `FIRST-AID GUIDE`

## 3. Initial Emergency Categories
1. Severe Bleeding (`ከባድ ደም መፍሰስ`)
2. Burns (`ቃጠሎ`)
3. Choking (`መታነቅ`)
4. Seizures (`መንቀጥቀጥ / የሚጥል ህመም`)

## 4. Technical Architecture
- **Frontend (`frontend/`)**: React + Vite + JavaScript, Tailwind CSS, React Router, Lucide React, and `Noto Sans Ethiopic`.
- **Modular Speech Layer (`frontend/src/services/speech/`)**:
  - `audioRecorder.js` captures audio via browser `MediaRecorder` only on explicit user interaction and immediately releases microphone tracks after stopping.
  - `mockSpeechProvider.js` simulates Amharic transcription with clear mock indicators for development.
  - `speechService.js` exposes `transcribeAudio(audioBlob)` and routes between `mock` and future `backend` modes via `VITE_SPEECH_PROVIDER`.
- **Rule-Based Category Matching (`frontend/src/services/emergencyMatcher.js`)**:
  - Uses configurable Amharic keyword rules in `frontend/src/data/emergencyKeywords.js`.
  - Requires explicit user confirmation before opening any guide.
- **Backend Placeholder (`backend/`)**:
  - Prepared for Python FastAPI to proxy audio securely to whichever open-source Amharic speech recognition API the team selects, keeping credentials off the browser.

## 5. Medical Content & Safety Governance
- All clinical instructions in `frontend/src/data/firstAidGuides.js` are structured placeholders clearly marked as awaiting medical verification from trusted sources and Amharic linguistic review.
- No diagnoses, medication prescriptions, or unverified treatments are published.
