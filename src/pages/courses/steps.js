/**
 * Step order of the 12 standalone lesson pages under src/pages/courses/.
 * Each step is one course lesson (n) reached at #/lesson/<slug>.
 * Ordered like the course: present (1–4), past (5–8), future (9–12).
 */
export const steps = [
  { n: 1, slug: 'present-simple', family: 'Simple Tenses' },
  { n: 2, slug: 'present-continuous', family: 'Continuous Tenses' },
  { n: 3, slug: 'present-perfect', family: 'Perfect Tenses' },
  { n: 4, slug: 'present-perfect-continuous', family: 'Perfect Continuous Tenses' },
  { n: 5, slug: 'past-simple', family: 'Simple Tenses' },
  { n: 6, slug: 'past-continuous', family: 'Continuous Tenses' },
  { n: 7, slug: 'past-perfect', family: 'Perfect Tenses' },
  { n: 8, slug: 'past-perfect-continuous', family: 'Perfect Continuous Tenses' },
  { n: 9, slug: 'future-simple', family: 'Simple Tenses' },
  { n: 10, slug: 'future-continuous', family: 'Continuous Tenses' },
  { n: 11, slug: 'future-perfect', family: 'Perfect Tenses' },
  { n: 12, slug: 'future-perfect-continuous', family: 'Perfect Continuous Tenses' },
]

/** The step for a lesson number, or null. */
export function getStepByN(n) {
  return steps.find((step) => step.n === n) || null
}

/** The step for a route slug, or null. */
export function getStepBySlug(slug) {
  return steps.find((step) => step.slug === slug) || null
}
