<<<<<<< HEAD
# GrammarHub — Grammar Study Website

A responsive grammar study site built with **React 19 + Vite** (no other runtime
dependencies — routing is a small custom hash router).

## Features

- **Header**: brand name/logo, nav (Home, About, **Course ▾ dropdown**, Contact) and
  Login / Register buttons (replaced by the logged-in user chip + Logout).
- **Course dropdown**: *The 12 Tenses — Step-by-Step Masterclass* (13 lessons: one tense
  per lesson + a final test) and *Course Video (Coming soon)*.
- **Quiz dropdown**: **The Twelve Tenses Quiz** (5 questions, tied to the final lesson of
  the Twelve Tenses course) and **Exam Bacc — Question Test** (5 baccalaureate-style
  questions). Both quizzes give an instant score, pass/fail verdict (70%), a per-question
  review with explanations, and save your best score.
- **Home**: general introduction to studying grammar — what grammar is, why it matters,
  core topics, course previews, how it works, CTA.
- **About / Contact**: site story and mission; contact form with validation.
- **Course pages**: lean single-column learner view — course info (description, outcomes,
  level/duration chips) and the lesson list only, with free enroll (saved locally),
  a slim progress line, and lesson completion tracking that feeds your
  progress stats. A course is only labelled **Completed** after you complete every
  lesson **and pass the locked 20-question final exam** (70%) — completing lessons
  alone never completes a course, and if a learner fails the final exam (< 70%), they must
  **go back to learn again** (only passing the final exam sets the Completed flag).
  The *12 Tenses* course lessons have **expandable lesson notes** covering all
  12 tenses: **I. Form** (positive, negative and question forms — Yes/No and WH — each
  with esxamples and a Note about singular subjects) and **II. Definitions & Uses**
  (numbered uses with examples) plus signal words and "Remember" tips.
- **Login / Register**: demo auth stored in `localStorage` (front-end only — not for
  production use). After signing in you land on your profile.
- **Profile & dashboard** (`#/profile`, requires login):
  - upload / remove a **profile photo** (auto-resized to 256×256 in the browser);
  - update **display name** and **change password** (current password required);
  - dashboard stats: enrolled course, in progress, completed, overall %;
  - per-course progress bars with status pills and continue/review links;
  - account info (email, member since, lessons done) and reset-progress control.
- **Course Video page**: coming-soon screen with a "notify me" form.
- Light/dark theme (follows system), mobile hamburger menu, 404 page.

## Commands

```bash
npm install   # install dependencies
npm run dev   # start dev server (HMR)
npm run build # production build into dist/
npm run preview  # serve the production build
npm run lint   # oxlint
```

## Project structure

```
src/
├── App.jsx              # layout + hash-route switch
├── router.js            # tiny hash-based router (useRoute / navigate / isActive)
├── data/courses.js      # course catalogue (edit this to change the Course menu)
├── data/quizzes.js      # quiz catalogue (header Quiz menu + course final tests)
├── data/tenseContent.js # lesson notes for the Twelve Tenses course (Form + Uses)
├── lib/auth.js          # demo register/login, profile (name/password/avatar),
│                        # enrollment + per-user lesson progress (localStorage)
├── components/          # Header, Footer
├── pages/               # Home, About, Contact, Login, Register, Profile,
│                        # QuizPage, CoursePage, VideoCourse, NotFound
│   └── courses/         # the 12 standalone tense lessons (#/lesson/<slug>):
│                        # index.js (route registry), steps.js (step order),
│                        # TenseLessonPage.jsx (shared lesson view) and the
│                        # 12 wrappers grouped by family (Simple / Continuous /
│                        # Perfect / Perfect Continuous Tenses)
├── index.css            # design tokens, base styles, buttons/forms/cards
└── App.css              # header, footer and page layouts
```

## Notes

- Routes look like `#/`, `#/about`, `#/contact`, `#/login`, `#/register`,
  `#/profile`, `#/course/twelve-tenses`, `#/quiz/twelve-tenses`, `#/videos`.
- Each of the 12 tense lessons also has its own step-by-step page:
  `#/lesson/present-simple` … `#/lesson/future-perfect-continuous`. CoursePage
  and those pages read the same `src/data/tenseContent.js` notes, so the two
  views never drift apart.
- To rename the site, search for `GrammarHub` (Header, Footer, index.html).
- Auth is a **demo**: passwords are stored in plain text in the browser. Replace
  `src/lib/auth.js` with a real backend before deploying.

=======
# learning-grammer
>>>>>>> b4fb431d139f3af3aa3fa1a6e163bfcbab95dc00
