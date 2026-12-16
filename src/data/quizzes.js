/**
 * Quiz catalogue for the header "Quiz" menu and course final tests.
 * Each question: q (text), options (4 choices), answer (index of the correct
 * option), why (short explanation shown in the answer review).
 * `courseId` links a quiz to a course (used for the "Back to course" link);
 * `courseFinal: true` marks it as the course's FINAL exam — only passing it
 * sets the course's Completed flag (see src/pages/QuizPage.jsx).
 */
export const quizzes = [
  {
    id: 'twelve-tenses',
    code: '12 Tenses',
    title: 'The Twelve Tenses Quiz',
    blurb: 'Five questions across the present, past and future tense families.',
    pass: 70,
    courseId: 'twelve-tenses',
    questions: [
      {
        q: 'She ___ for three hours, so her eyes hurt.',
        options: ['studied', 'studies', 'has been studying', 'is studying'],
        answer: 2,
        why: 'Present perfect continuous: an action that started in the past, lasted for a duration (for three hours) and has a visible result now.',
      },
      {
        q: 'By the time we reached the station, the train ___.',
        options: ['left', 'has left', 'had left', 'was leaving'],
        answer: 2,
        why: 'Past perfect: the train left before another past action (we reached the station) — the earlier of two past events.',
      },
      {
        q: 'I ___ dinner when the lights suddenly went out.',
        options: ['cooked', 'was cooking', 'had cooked', 'have cooked'],
        answer: 1,
        why: 'Past continuous for the longer background action, interrupted by a short past simple action (the lights went out).',
      },
      {
        q: 'This time next week, we ___ on the beach.',
        options: ['will lie', 'will be lying', 'are lying', 'would lie'],
        answer: 1,
        why: 'Future continuous for an action that will be in progress at a specific moment in the future.',
      },
      {
        q: 'By next June, he ___ his engineering degree.',
        options: ['completes', 'will complete', 'will have completed', 'would complete'],
        answer: 2,
        why: 'Future perfect: an action completed before a deadline in the future (by next June).',
      },
    ],
  },
  {
    id: 'exam-bacc',
    code: 'Bacc',
    title: 'Exam Bacc — Question Test',
    blurb: 'Five baccalaureate-style grammar questions: conditionals, voice, reported speech, tags.',
    pass: 70,
    questions: [
      {
        q: 'If I had known about the sale, I ___ the laptop.',
        options: ['would buy', 'will have bought', 'would have bought', 'bought'],
        answer: 2,
        why: 'Third conditional (unreal past): if + past perfect, would have + past participle.',
      },
      {
        q: 'The cake ___ by my mother for the party.',
        options: ['was baked', 'baked', 'is baking', 'has baked'],
        answer: 0,
        why: 'Passive voice: subject + be (in the right tense) + past participle + by + agent.',
      },
      {
        q: '“I am studying for my exam,” she said. → She said she ___ for her exam.',
        options: ['is studying', 'was studying', 'has studied', 'studies'],
        answer: 1,
        why: 'Reported speech: present continuous (am studying) shifts back to past continuous (was studying).',
      },
      {
        q: 'Let’s start the exam now, ___?',
        options: ['don’t we', 'shall we', 'will we', 'do we'],
        answer: 1,
        why: 'Question tags: “Let’s …” takes the tag “shall we?”.',
      },
      {
        q: 'He spoke ___ quickly that nobody understood him.',
        options: ['such', 'so', 'very', 'too'],
        answer: 1,
        why: '“So + adverb/adjective + that …”; “such” needs a noun phrase (such a quick speaker).',
      },
    ],
  },
  {
    id: 'final-test-twelve-tenses',
    code: '12 Tenses Final',
    title: 'The Twelve Tenses Final Exam',
    blurb: '20 questions covering all twelve English tenses. Pass mark: 70% (14/20).',
    pass: 70,
    courseId: 'twelve-tenses',
    // Only a `courseFinal` quiz may mark its course Completed (on a pass).
    courseFinal: true,
    questions: [
      {
        q: 'Present Simple: She ___ English at a high school every day.',
        options: ['teaches', 'teach', 'is teaching', 'has taught'],
        answer: 0,
        why: 'Present Simple with a singular subject (she) takes -es: teaches.',
      },
      {
        q: 'Present Continuous: Look! The children ___ in the garden.',
        options: ['play', 'are playing', 'played', 'have played'],
        answer: 1,
        why: 'Actions happening right now (Look!) use Present Continuous: am/is/are + verb-ing.',
      },
      {
        q: 'Present Perfect: I ___ my homework already.',
        options: ['finished', 'am finishing', 'have finished', 'has finished'],
        answer: 2,
        why: 'With "already", use Present Perfect: have/has + past participle (V3).',
      },
      {
        q: 'Present Perfect Continuous: They ___ for three hours without a break.',
        options: ['has been studying', 'are studying', 'were studying', 'have been studying'],
        answer: 3,
        why: 'Emphasizing duration up to now (for three hours) takes have/has been + verb-ing.',
      },
      {
        q: 'Past Simple: We ___ to Siem Reap last month.',
        options: ['travel', 'traveled', 'have traveled', 'were traveling'],
        answer: 1,
        why: 'Specific past time (last month) requires the Past Simple (V2: traveled).',
      },
      {
        q: 'Past Continuous: I ___ dinner when the power suddenly cut off.',
        options: ['was cooking', 'cooked', 'have cooked', 'am cooking'],
        answer: 0,
        why: 'A longer past action in progress (was cooking) was interrupted by a short event (cut off).',
      },
      {
        q: 'Past Perfect: By the time we reached the station, the train ___.',
        options: ['has left', 'left', 'had left', 'was leaving'],
        answer: 2,
        why: 'The earlier of two past events takes Past Perfect: had + past participle (V3).',
      },
      {
        q: 'Past Perfect Continuous: He was exhausted because he ___ all night.',
        options: ['drove', 'was driving', 'has been driving', 'had been driving'],
        answer: 3,
        why: 'Duration before another past moment takes had been + verb-ing.',
      },
      {
        q: 'Future Simple: It is getting dark. I ___ on the lights.',
        options: ['will turn', 'turn', 'will be turning', 'am turning'],
        answer: 0,
        why: 'An instant decision made at the moment of speaking uses will + base verb.',
      },
      {
        q: 'Future Continuous: This time tomorrow, we ___ on the beach.',
        options: ['will relax', 'will be relaxing', 'are relaxing', 'will have relaxed'],
        answer: 1,
        why: 'Action in progress at a specific future moment uses will be + verb-ing.',
      },
      {
        q: 'Future Perfect: By next December, she ___ her degree.',
        options: ['will complete', 'completes', 'will have completed', 'is completing'],
        answer: 2,
        why: 'An action completed before a future deadline (by next December) takes will have + past participle.',
      },
      {
        q: 'Future Perfect Continuous: By 2030, they ___ in this city for fifteen years.',
        options: ['will be living', 'will live', 'have been living', 'will have been living'],
        answer: 3,
        why: 'Duration up to a future point takes will have been + verb-ing.',
      },
      {
        q: 'Singular Subject Rule: Which sentence correctly applies the third-person singular rule?',
        options: ['He study every evening.', 'He studies every evening.', 'He doesn\'t studies.', 'He studys every evening.'],
        answer: 1,
        why: 'With third-person singular (he/she/it), study becomes studies (-y changes to -ies).',
      },
      {
        q: 'Present Simple Negative: He ___ to work on weekends.',
        options: ['don\'t go', 'doesn\'t goes', 'doesn\'t go', 'isn\'t go'],
        answer: 2,
        why: 'After doesn\'t, use the base form of the verb without -s: doesn\'t go.',
      },
      {
        q: 'Present Continuous Negative: I ___ watching TV right now.',
        options: ['am not', 'isn\'t', 'aren\'t', 'don\'t'],
        answer: 0,
        why: 'Subject "I" with continuous negative takes "am not + verb-ing".',
      },
      {
        q: 'Past Simple Negative: They ___ the meeting yesterday.',
        options: ['did not attended', 'were not attend', 'do not attended', 'did not attend'],
        answer: 3,
        why: 'Past Simple negative uses did not (didn\'t) + base form of the verb: did not attend.',
      },
      {
        q: 'Yes/No Question Form: ___ your father work at a hospital?',
        options: ['Do', 'Does', 'Is', 'Has'],
        answer: 1,
        why: 'In Present Simple, Yes/No questions for third-person singular (your father) begin with Does + subject + base verb.',
      },
      {
        q: 'WH-Question Form: Where ___ you go for lunch yesterday?',
        options: ['do', 'were', 'did', 'have'],
        answer: 2,
        why: 'Past Simple WH-question structure: WH-word + did + subject + base verb.',
      },
      {
        q: 'Signal Words: "Since 2018" and "for five years" are classic signal words for which tenses?',
        options: ['Perfect & Perfect Continuous tenses', 'Simple tenses only', 'Continuous tenses only', 'Future Simple only'],
        answer: 0,
        why: '"Since" and "for" indicate duration starting in the past, used with Perfect and Perfect Continuous tenses.',
      },
      {
        q: 'Future Simple Negative: We ___ forget this wonderful experience.',
        options: ['will not to', 'don\'t will', 'won\'t', 'won\'t not'],
        answer: 2,
        why: 'Future Simple negative uses will not (won\'t) + base verb.',
      },
    ],
  },
]

export function getQuiz(id) {
  return quizzes.find((quiz) => quiz.id === id) || null
}

