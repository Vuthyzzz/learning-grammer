/**
 * Course catalogue for the GrammarHub study site.
 * Add / edit courses here — header submenu, home page and course pages
 * all read from this file.
 */
export const courses = [
  {
    id: 'twelve-tenses',
    code: 'The 12 Tenses',
    title: 'Step-by-Step Masterclass',
    level: 'All levels',
    duration: '4 weeks · 12 lessons + Final Exam',
    summary:
      'All twelve English tenses, one lesson per tense — form, uses and signal words taught step by step — ending with a 20-question final exam.',
    description:
      'The 12 Tenses course teaches one tense per lesson, step by step: the four present tenses first, then the four past tenses, then the four future tenses. Every lesson gives the form (positive, negative and question), the main uses with examples, and the signal words. After completing all 12 lessons, take the 20-question final exam to test your knowledge.',
    outcomes: [
      'Recognise and name all twelve English tenses',
      'Choose between simple, continuous, perfect and perfect continuous forms',
      'Use signal words (since, by, when, this time next…) to pick the right tense',
      'Score 70% or more on the 20-question final exam',
    ],
    finalTest: {
      questions: 20,
      passMark: 70,
      title: 'The Twelve Tenses — Final Exam',
      description: '20 questions covering all twelve English tenses. Pass mark: 70% (14/20).',
    },
    lessons: [
      {
        n: 1,
        title: 'Present Simple',
        blurb: 'Habits, routines and permanent facts — the tense you use every day.',
        duration: '25 min',
        topics: ['Forms: do / does', 'Third-person -s rules', 'Uses & signal words'],
      },
      {
        n: 2,
        title: 'Present Continuous',
        blurb: 'What is happening right now, and temporary situations around you.',
        duration: '25 min',
        topics: ['am / is / are + -ing', 'Now vs always', 'Stative verbs'],
      },
      {
        n: 3,
        title: 'Present Perfect',
        blurb: 'Past actions linked to now: experience, results and unfinished time.',
        duration: '30 min',
        topics: ['have / has + past participle', 'Just, already, yet, ever, never', 'since vs for'],
      },
      {
        n: 4,
        title: 'Present Perfect Continuous',
        blurb: 'How long something has been going on, up to now.',
        duration: '25 min',
        topics: ['have / has been + -ing', 'How long … ?', 'Duration up to now'],
      },
      {
        n: 5,
        title: 'Past Simple',
        blurb: 'Finished actions and events at a definite time in the past.',
        duration: '25 min',
        topics: ['Regular & irregular past forms', 'did not / Did …?', 'used to for past habits'],
      },
      {
        n: 6,
        title: 'Past Continuous',
        blurb: 'Actions in progress in the past, often interrupted by another event.',
        duration: '25 min',
        topics: ['was / were + -ing', 'while vs when', 'Interrupted actions'],
      },
      {
        n: 7,
        title: 'Past Perfect',
        blurb: 'The earlier of two past events — what happened first.',
        duration: '30 min',
        topics: ['had + past participle', 'The earlier of two past events', 'Reported speech'],
      },
      {
        n: 8,
        title: 'Past Perfect Continuous',
        blurb: 'How long an action had been running before another past moment.',
        duration: '25 min',
        topics: ['had been + -ing', 'Duration before a past event', 'Cause & effect in the past'],
      },
      {
        n: 9,
        title: 'Future Simple (will)',
        blurb: 'Plans, promises, predictions and decisions made right now.',
        duration: '25 min',
        topics: ['will + base verb', 'Predictions, decisions, promises', "won't for negatives"],
      },
      {
        n: 10,
        title: 'Future Continuous',
        blurb: 'What will be in progress at a certain moment in the future.',
        duration: '25 min',
        topics: ['will be + -ing', 'In progress at a future time', 'Polite enquiries'],
      },
      {
        n: 11,
        title: 'Future Perfect',
        blurb: 'Something finished before a future deadline — by + time.',
        duration: '30 min',
        topics: ['will have + past participle', 'Deadlines: by + time', 'by vs until'],
      },
      {
        n: 12,
        title: 'Future Perfect Continuous',
        blurb: 'How long something will have been going on by then.',
        duration: '25 min',
        topics: ['will have been + -ing', 'Duration up to a future point', 'How long will you have …?'],
      },
      {
        n: 13,
        title: 'Final Exam: 20 Questions',
        blurb: '20 questions covering all twelve tenses, with instant feedback. Pass mark: 70%.',
        duration: '20 min',
        topics: ['20 multiple-choice questions', 'Instant score + explanations', 'Pass mark: 70% (14/20)'],
        quizId: 'final-test-twelve-tenses',
      },
    ],
  },
]

export const videoCourse = {
  id: 'course-video',
  title: 'Course Video',
  tagline: 'Full video walkthroughs of The 12 Tenses',
  comingSoon: true,
}

export function getCourse(id) {
  return courses.find((course) => course.id === id) || null
}

export const stats = (() => {
  const lessons = courses.reduce((sum, course) => sum + course.lessons.length, 0)
  const topics = courses.reduce(
    (sum, course) => sum + course.lessons.reduce((s, lesson) => s + lesson.topics.length, 0),
    0,
  )
  return { courses: courses.length, lessons, topics }
})()
