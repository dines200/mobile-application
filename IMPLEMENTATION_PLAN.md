# Aidquiz — Implementation Plan (React)

## 1. Goal & Outcome
- **App Name:** Aidquiz
- **Target Audience:** School and college learners (students, campus clubs, hostel residents, and student volunteers)
- **Stack:** React + TypeScript + Vite (mobile-first responsive web app / offline-first PWA)
- **Statement:** During campus, classroom, lab, or sports emergencies, school and college learners often lack quick access to organized first-aid guidance and practical readiness training. Aidquiz brings campus-relevant preparedness guidance, safety actions, and response information into an easy-to-use app with interactive quizzes that teach why first aid matters.
- **Outcome:** Opening Aidquiz presents an immediate Student Emergency Quick-Action Hub, searchable step-by-step First Aid Guides (covering sports injuries, lab burns, fainting, choking, bleeding, and heat exhaustion), interactive First Aid Quizzes with instant explanations and learner progress tracking, and a Dorm/Backpack Preparedness Kit & Campus Emergency Contacts manager—all working offline via bundled data and `localStorage`, with Material 3-inspired Light and Dark themes.

---

## 2. Screens & Bottom Navigation

### Bottom Navigation Items (4 Tabs)
1. **Home** — Emergency Hub with quick-action category tiles (CPR, Choking, Burns, Bleeding, Fractures, Heatstroke), urgent emergency callout banner, and quick quiz launcher.
2. **Guides** — Searchable, category-filtered First Aid Library with bookmarking and step-by-step "Do / Don't" action detail view.
3. **Quiz** — Interactive First Aid Quiz with category selection, timed/untimed mode, instant clinical feedback, and score history.
4. **Preparedness** — Offline First-Aid Kit checklist, custom emergency contacts vault, and saved/bookmarked guides.

### Additional Views
- **Guide Detail View** — Step-by-step numbered response actions, warning signs, and "What NOT to do" callouts.
- **Quiz Results View** — Score breakdown, category accuracy, and review of missed questions.
- **Theme Toggle (Top Bar)** — Instant Light / Dark mode switch persisted locally.

---

## 3. Data Model & Offline-First Persistence

All emergency guides, quiz questions, and default kit items are bundled statically in `Source-Code/src/data/` so the app works with zero network connectivity. User state is persisted in `localStorage`:

- `FirstAidGuide`: `{ id, title, category, severity, summary, steps[], dos[], donts[], callEmergencyWhen }`
- `QuizQuestion`: `{ id, category, question, options[], correctIndex, explanation, difficulty }`
- `QuizAttempt`: `{ id, category, score, total, dateIso }` -> stored in `aidquiz_quiz_history`
- `KitItem`: `{ id, name, category, checked, custom? }` -> stored in `aidquiz_kit_checklist`
- `EmergencyContact`: `{ id, name, relation, phone }` -> stored in `aidquiz_contacts`
- `aidquiz_bookmarks`: `string[]` (saved guide IDs)
- `aidquiz_theme`: `'light' | 'dark'`

---

## 4. Theme & Folder Structure (`Source-Code/src/`)

- **Theme:** Material 3-inspired Light & Dark color tokens via CSS custom properties (`--md-primary`, `--md-surface`, `--md-error`, etc.) with high-contrast emergency red (`#C62828` light / `#FF8A80` dark) and calm clinical teal accents. Mobile-first app shell (`max-width: 480px` centered on desktop, full-bleed on mobile).

```text
Source-Code/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types/
    │   └── index.ts
    ├── data/
    │   ├── guides.ts
    │   ├── quizzes.ts
    │   └── kitItems.ts
    ├── utils/
    │   └── storage.ts
    ├── context/
    │   └── AppContext.tsx
    ├── components/
    │   ├── TopBar.tsx
    │   ├── BottomNav.tsx
    │   ├── EmergencyBanner.tsx
    │   ├── GuideCard.tsx
    │   └── QuizOption.tsx
    └── pages/
        ├── HomePage.tsx
        ├── GuidesPage.tsx
        ├── GuideDetailPage.tsx
        ├── QuizPage.tsx
        └── PreparednessPage.tsx
```

---

## 5. Milestones (M1 – M6)

| Milestone | Scope | Screenshot | Verification |
|---|---|---|---|
| **M1** | Scaffold React + Vite + TS in `Source-Code/`, Material 3 light/dark tokens, mobile shell, `TopBar`, `BottomNav`, and `HomePage` Emergency Hub | `assets/screenshots/01-home-dashboard.png` | `npm run build` + `npm run lint` |
| **M2** | First Aid Guides dataset + `GuidesPage` (search, category chips, bookmarks) + `GuideDetailPage` (step-by-step actions, Dos/Don'ts) | `assets/screenshots/02-first-aid-guides.png` | `npm run build` + `npm run lint` |
| **M3** | Interactive `QuizPage` with category picker, multiple-choice questions, instant explanation feedback, and progress bar | `assets/screenshots/03-quiz-active.png` | `npm run build` + `npm run lint` |
| **M4** | Quiz Results summary, score history, accuracy breakdown, and streak tracking in `localStorage` | `assets/screenshots/04-quiz-results.png` | `npm run build` + `npm run lint` |
| **M5** | `PreparednessPage` with First-Aid Kit checklist, custom items, emergency contacts CRUD, and bookmarked guides | `assets/screenshots/05-preparedness-kit.png` | `npm run build` + `npm run lint` |
| **M6** | Dark mode polish, offline PWA manifest, automated tests (`vitest`), and final production build | `assets/screenshots/06-dark-mode.png` | `npm run build` + `npm test` |

---

## 6. Risks & Open Questions
- **Python / Keylogger script:** `python.exe` is currently a Windows Store alias on this machine; changelog updates can be written directly to `CHANGELOG.md` if `python` is unavailable.
- **APK/AAB artifacts:** Since the stack was switched from Flutter to React, `Source-Code/` produces a web/PWA production bundle (`dist/`) rather than native `.apk`/`.aab` binaries unless Capacitor/Android SDK is added later.
- **Git safe.directory:** `git` requires `safe.directory` for `C:/mobile-application` due to directory ownership.
