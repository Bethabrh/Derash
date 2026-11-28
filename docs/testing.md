# DERASH – Testing & Verification Checklist

## 1. Local Setup (Frontend)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## 2. Functional Test Cases

### A. Navigation & Layout
- [ ] Verify navbar links (`መነሻ`, `የመጀመሪያ እርዳታ መመሪያዎች`, `ስለ ደራሽ`) and emergency help modal button.
- [ ] Verify responsive mobile menu drawer on small viewports (`< 768px`).
- [ ] Verify Amharic `Noto Sans Ethiopic` font rendering across headings, cards, and buttons.

### B. Voice Recording Flow (`/voice`)
- [ ] Click microphone button and verify browser prompts for microphone permission only on click.
- [ ] Deny microphone permission in browser settings and confirm friendly Amharic error + manual fallback appear.
- [ ] Record 3–5 seconds of audio, verify elapsed timer updates and recording animation runs.
- [ ] Stop recording, play back audio in the embedded audio player, and test **Retake** (`እንደገና ይቅዱ`).
- [ ] Submit recording and verify loading state, mock notice banner, and editable Amharic transcript.

### C. Category Matching & Confirmation
- [ ] Test mock presets and manual transcript edits for each category:
  - `severe-bleeding` (e.g., `ከባድ ደም መፍሰስ አለ`)
  - `burns` (e.g., `እጁ በእሳት ተቃጥሏል`)
  - `choking` (e.g., `ምግብ ጉሮሮው ላይ ቆሞ ታንቋል`)
  - `seizures` (e.g., `ሰውነቱ እየተንቀጠቀጠ ነው`)
- [ ] Test an unmatched phrase (e.g., `እግሬ ትንሽ ታሟል`) and verify unknown-category fallback and manual category picker appear.
- [ ] Confirm that opening a guide requires explicit user confirmation or manual selection.

### D. Manual Guides & Safety Notices (`/guides` & `/guides/:categoryId`)
- [ ] Browse all four categories on `/guides`.
- [ ] Open each detail page and verify:
  - Placeholder verification banner is visible
  - Emergency call warning is visible
  - Return-to-guides button works
- [ ] Visit an invalid route such as `/guides/unknown-id` and verify safe fallback UI.

## 3. Production Build Check
```bash
cd frontend
npm run build
npm run preview
```
