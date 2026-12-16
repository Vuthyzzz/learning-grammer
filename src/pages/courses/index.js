import { createElement } from 'react'
import FutureContinuous from './Continuous Tenses/FutureContinuous.jsx'
import PastContinuous from './Continuous Tenses/PastContinuous.jsx'
import PresentContinuous from './Continuous Tenses/PresentContinuous.jsx'
import FuturePerfectContinuous from './Perfect Continuous Tenses/FuturePerfectContinuous.jsx'
import PastPerfectContinuous from './Perfect Continuous Tenses/PastPerfectContinuous.jsx'
import PresentPerfectContinuous from './Perfect Continuous Tenses/PresentPerfectContinuous.jsx'
import FuturePerfect from './Perfect Tenses/FuturePerfect.jsx'
import PastPerfect from './Perfect Tenses/PastPerfect.jsx'
import PresentPerfect from './Perfect Tenses/PresentPerfect.jsx'
import FutureSimple from './Simple Tenses/FutureSimple.jsx'
import PastSimple from './Simple Tenses/PastSimple.jsx'
import PresentSimple from './Simple Tenses/PresentSimple.jsx'
import NotFound from '../NotFound.jsx'

/**
 * Route registry for the 12 standalone tense lessons: #/lesson/<slug>.
 * Slug order must stay in sync with steps.js (step-by-step order).
 */
export const lessonPages = {
  'present-simple': PresentSimple,
  'present-continuous': PresentContinuous,
  'present-perfect': PresentPerfect,
  'present-perfect-continuous': PresentPerfectContinuous,
  'past-simple': PastSimple,
  'past-continuous': PastContinuous,
  'past-perfect': PastPerfect,
  'past-perfect-continuous': PastPerfectContinuous,
  'future-simple': FutureSimple,
  'future-continuous': FutureContinuous,
  'future-perfect': FuturePerfect,
  'future-perfect-continuous': FuturePerfectContinuous,
}

/**
 * The page element for a route slug (or a 404) — called from App's router.
 * Uses createElement (not JSX) so the react/static-components lint rule
 * doesn't flag the dynamic component lookup as "created during render".
 */
export function renderLessonPage(slug, user) {
  const LessonPage = lessonPages[slug]
  return LessonPage ? createElement(LessonPage, { user }) : createElement(NotFound)
}
