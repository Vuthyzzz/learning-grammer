/**
 * Reading content for the Twelve Tenses Masterclass (src/data/courses.js).
 *
 * lessonContent[courseId][lessonN] is an array of "tense blocks":
 *   name    — tense title
 *   form    — { positive, negative, question: { yesNo, wh } }
 *             each part has rule (structure) + examples[] + note (pos/neg only)
 *   uses    — [{ rule, example }] numbered definitions, each with an example
 *   signals — typical signal words / time expressions (optional)
 *   tip     — extra "Remember" note (optional)
 *
 * Rendered by CoursePage.jsx inside expandable lesson notes.
 */
export const lessonContent = {
  'twelve-tenses': {
    1: [
      {
        name: 'Present Simple',
        form: {
          positive: {
            rule: 'Subject + base verb  (add -s / -es for he, she, it)',
            examples: [
              'I teach English every day.',
              'They teach English every day.',
              'She teaches English every day.',
            ],
            note: 'A singular subject (he, she, it — or one person/thing) takes -s / -es on the verb: He plays football. / My brother studies medicine. / She goes to work by bus. Spelling: go → goes, do → does, have → has, study → studies, watch → watches.',
          },
          negative: {
            rule: 'Subject + do / does + not + base verb',
            examples: [
              'I do not (don’t) work on Fridays.',
              'He does not (doesn’t) work on Fridays.',
            ],
            note: 'After does not / doesn’t the verb goes back to its base form — the -s moves onto does: ✗ He doesn’t works. → ✓ He doesn’t work. Short forms: don’t, doesn’t.',
          },
          question: {
            yesNo: {
              rule: 'Do / Does + subject + base verb …?',
              examples: [
                'Do you speak English? — Yes, I do. / No, I don’t.',
                'Does she speak English? — Yes, she does. / No, she doesn’t.',
              ],
            },
            wh: {
              rule: 'WH-word (what, where, when, why, how …) + do / does + subject + base verb …?',
              examples: ['Where do you live?', 'What does your father do? — He is an engineer.'],
            },
          },
        },
        uses: [
          { rule: 'Habits and repeated actions', example: 'She walks to school every morning.' },
          { rule: 'Permanent situations and facts about people', example: 'I live with my two sisters.' },
          { rule: 'General and scientific truths', example: 'Water boils at 100 °C.' },
          { rule: 'Timetables and schedules (fixed future events)', example: 'The train leaves at 7:30 tomorrow morning.' },
          { rule: 'Permanent states, feelings and opinions (know, like, believe …)', example: 'I like cold weather, and I believe every word you say.' },
          { rule: 'Short narrated actions in stories or commentaries', example: 'He enters the room, looks around and switches off the light.' },
        ],
        signals: ['always', 'usually', 'often', 'sometimes', 'rarely', 'never', 'every day', 'on Mondays', 'twice a week'],
      },
    ],
    2: [
      {
        name: 'Present Continuous',
        form: {
          positive: {
            rule: 'Subject + am / is / are + verb-ing',
            examples: [
              'I am reading a great novel now.',
              'You / We / They are reading a great novel now.',
              'He / She is reading a great novel now.',
            ],
            note: 'Match the subject: I → am; he, she, it (singular subjects) → is; you, we, they → are. Spelling of -ing: write → writing, sit → sitting, run → running, make → making.',
          },
          negative: {
            rule: 'Subject + am / is / are + not + verb-ing',
            examples: [
              'I am not (I’m not) sleeping — I’m watching a film.',
              'He is not (isn’t) sleeping.',
              'They are not (aren’t) sleeping.',
            ],
            note: 'There is no “I amn’t”: say “I’m not”. Short forms: isn’t / he’s not, aren’t / they’re not. The verb keeps its -ing: ✗ He isn’t sleep → ✓ He isn’t sleeping.',
          },
          question: {
            yesNo: {
              rule: 'Am / Is / Are + subject + verb-ing …?',
              examples: ['Are you listening to me?', 'Is she waiting outside? — Yes, she is.'],
            },
            wh: {
              rule: 'WH-word + am / is / are + subject + verb-ing …?',
              examples: ['What are you doing?', 'Where is he going at this hour?'],
            },
          },
        },
        uses: [
          { rule: 'Actions happening right now / at this moment', example: 'Look! It is raining, and the children are playing in the garden.' },
          { rule: 'Temporary situations around the present', example: 'I am staying with my aunt this week.' },
          { rule: 'Changing or developing situations', example: 'The weather is getting colder, and prices are rising.' },
          { rule: 'Fixed arrangements for the near future', example: 'We are meeting the teacher at 5 o’clock this afternoon.' },
          { rule: 'Repeated actions with “always” to show annoyance', example: 'He is always losing his keys!' },
        ],
        signals: ['now', 'right now', 'at the moment', 'currently', 'today', 'this week', 'Look!', 'Listen!'],
        tip: 'Stative verbs (know, understand, like, love, want, need, believe …) are not normally used in the continuous: ✗ I am knowing the answer. → ✓ I know the answer.',
      },
    ],
    3: [
      {
        name: 'Present Perfect',
        form: {
          positive: {
            rule: 'Subject + have / has + past participle (V3)',
            examples: [
              'I have finished my homework.',
              'We have finished our homework.',
              'She has finished her homework.',
            ],
            note: 'Singular subjects take has: He has gone home. / My friend has arrived. (✗ He have) — I, you, we, they → have; he, she, it → has. The participle never changes: I have gone, She has gone.',
          },
          negative: {
            rule: 'Subject + have / has + not + past participle (V3)',
            examples: [
              'I have not (haven’t) seen the news today.',
              'She has not (hasn’t) seen the news today.',
            ],
            note: 'Short forms: haven’t / hasn’t. Never use the base verb after have/has: ✗ She hasn’t went. → ✓ She hasn’t gone.',
          },
          question: {
            yesNo: {
              rule: 'Have / Has + subject + past participle (V3) …?',
              examples: ['Have you ever been to Paris?', 'Has she arrived yet? — Yes, she has.'],
            },
            wh: {
              rule: 'WH-word + have / has + subject + past participle (V3) …?',
              examples: ['Where have you been?', 'What has she bought this week?'],
            },
          },
        },
        uses: [
          { rule: 'Life experiences up to now (ever / never)', example: 'I have visited London twice.' },
          { rule: 'A past action with a result visible now', example: 'I have lost my key, so I can’t open the door.' },
          { rule: 'Actions in an unfinished time period (today, this week …)', example: 'We have written three emails today — and the day is not over.' },
          { rule: 'Just / already / yet', example: 'She has just left. / I have already eaten. / Has he come yet?' },
          { rule: 'Actions that started in the past and continue (since / for)', example: 'I have lived here for ten years (since 2015).' },
        ],
        signals: ['already', 'just', 'yet', 'ever', 'never', 'since', 'for', 'so far', 'recently', 'this week'],
        tip: 'Finished past time → past simple: ✗ I have seen him yesterday. → ✓ I saw him yesterday.',
      },
    ],
    4: [
      {
        name: 'Present Perfect Continuous',
        form: {
          positive: {
            rule: 'Subject + have / has + been + verb-ing',
            examples: [
              'I have been studying for two hours.',
              'You / We / They have been studying for two hours.',
              'He / She has been studying for two hours.',
            ],
            note: 'been is the same for every subject; only have/has changes: He has been waiting for an hour. (✗ He have been) — and there is no extra -s after has: ✗ has beens.',
          },
          negative: {
            rule: 'Subject + have / has + not + been + verb-ing',
            examples: [
              'I have not (haven’t) been sleeping well lately.',
              'She has not (hasn’t) been sleeping well lately.',
            ],
            note: 'Short forms: haven’t / hasn’t. The order never changes: have/has + not + been + -ing.',
          },
          question: {
            yesNo: {
              rule: 'Have / Has + subject + been + verb-ing …?',
              examples: ['Have you been waiting long?', 'Has he been working here since May?'],
            },
            wh: {
              rule: 'How long + have / has + subject + been + verb-ing …?',
              examples: ['How long have you been learning English?', 'Where has she been staying this month?'],
            },
          },
        },
        uses: [
          { rule: 'An action continuing up to now, stressing duration', example: 'I have been learning Arabic for six months.' },
          { rule: 'A recently finished action with visible evidence now', example: 'You are wet — you have been walking in the rain.' },
          { rule: 'Temporary or repeated actions over a recent period', example: 'He has been calling me all morning.' },
        ],
        signals: ['for', 'since', 'all day', 'lately', 'recently', 'how long'],
        tip: 'The continuous emphasizes HOW LONG, not HOW MUCH: I have written ten emails (count) vs I have been writing emails all morning (duration).',
      },
    ],
    5: [
      {
        name: 'Past Simple',
        form: {
          positive: {
            rule: 'Subject + past form of the verb (V2)',
            examples: [
              'I finished school in 2020.',
              'They finished school in 2020.',
              'She finished school in 2020.',
            ],
            note: 'No -s for singular subjects in the past: He played, She watched (✗ He playsed is wrong; plays is present only). Regular verbs + -ed (played, studied, watched); irregular verbs change fully: go → went, write → wrote, buy → bought. Spelling: study → studied, stop → stopped, make → made.',
          },
          negative: {
            rule: 'Subject + did not (didn’t) + base verb',
            examples: [
              'I did not (didn’t) finish the race.',
              'She did not (didn’t) finish the race.',
            ],
            note: 'After did, use the base verb — no -ed, no -s: ✗ She didn’t went → ✓ She didn’t go; ✗ He didn’t called → ✓ He didn’t call.',
          },
          question: {
            yesNo: {
              rule: 'Did + subject + base verb …?',
              examples: ['Did you finish your homework?', 'Did she call you back? — No, she didn’t.'],
            },
            wh: {
              rule: 'WH-word + did + subject + base verb …?',
              examples: ['Where did you go last night?', 'What did he say to you?'],
            },
          },
        },
        uses: [
          { rule: 'A completed action at a specific past time', example: 'I saw him last week.' },
          { rule: 'A sequence of past events (narration)', example: 'She stood up, opened the door and left the room.' },
          { rule: 'Past habits (often with used to / would)', example: 'When I was young, I played outside every day.' },
          { rule: 'A past situation that is finished now', example: 'I lived in Paris for five years — now I live in Rome.' },
        ],
        signals: ['yesterday', 'last week', 'two days ago', 'in 2019', 'when I was a child', 'the other day'],
        tip: '“Ago” counts back from now and always takes the past simple: I arrived two years ago.',
      },
    ],
    6: [
      {
        name: 'Past Continuous',
        form: {
          positive: {
            rule: 'Subject + was / were + verb-ing',
            examples: [
              'I was reading at 8 o’clock last night.',
              'You / We / They were reading at 8 o’clock last night.',
              'He / She was reading at 8 o’clock last night.',
            ],
            note: 'was for I, he, she, it (singular subjects); were for you, we, they: ✗ He were waiting → ✓ He was waiting. (Same -ing spelling rules as the present continuous.)',
          },
          negative: {
            rule: 'Subject + was / were + not + verb-ing',
            examples: [
              'I was not (wasn’t) sleeping at midnight.',
              'We were not (weren’t) sleeping at midnight.',
            ],
            note: 'Short forms: wasn’t (singular subjects: I, he, she, it) / weren’t (you, we, they). ✗ He wasn’t? ✓ He was sleeping vs ✗ He weren’t → ✓ He wasn’t.',
          },
          question: {
            yesNo: {
              rule: 'Was / Were + subject + verb-ing …?',
              examples: ['Were you sleeping when I called?', 'Was he waiting outside the office?'],
            },
            wh: {
              rule: 'WH-word + was / were + subject + verb-ing …?',
              examples: ['What were you doing at 7 o’clock?', 'Where was she going in such a hurry?'],
            },
          },
        },
        uses: [
          { rule: 'An action in progress at a past moment', example: 'At 7 o’clock I was cooking dinner.' },
          { rule: 'A longer action interrupted by a shorter past action', example: 'I was studying when the phone rang.' },
          { rule: 'Two actions happening at the same time in the past', example: 'While I was cooking, my brother was doing his homework.' },
          { rule: 'Setting the scene in a story', example: 'It was raining, and the wind was blowing hard.' },
          { rule: 'A temporary situation in the past', example: 'I was staying with friends that month.' },
        ],
        signals: ['while', 'as', 'at 7 o’clock', 'all morning', 'the whole night', 'when'],
        tip: 'when + past simple (the short action), while + past continuous (the long action): The phone rang while I was cooking.',
      },
    ],
    7: [
      {
        name: 'Past Perfect',
        form: {
          positive: {
            rule: 'Subject + had + past participle (V3)',
            examples: [
              'I had finished before he arrived.',
              'They had finished before he arrived.',
              'She had finished before he arrived.',
            ],
            note: 'had is used for every subject (I, you, he, she, it, we, they) — there is no has in the past perfect: ✗ She has finished before I came (wrong time reference) → ✓ She had finished. Only one had, before the V3.',
          },
          negative: {
            rule: 'Subject + had not (hadn’t) + past participle (V3)',
            examples: [
              'I had not (hadn’t) eaten before the meeting started.',
              'They had not (hadn’t) arrived when we left.',
            ],
            note: 'Short form: hadn’t. Never the base verb after had: ✗ hadn’t went → ✓ hadn’t gone.',
          },
          question: {
            yesNo: {
              rule: 'Had + subject + past participle (V3) …?',
              examples: ['Had you left before me?', 'Had she arrived when you called? — No, she hadn’t.'],
            },
            wh: {
              rule: 'WH-word + had + subject + past participle (V3) …?',
              examples: ['Where had you gone before that?', 'What had he done before the police arrived?'],
            },
          },
        },
        uses: [
          { rule: 'The earlier of two past actions (before / after / by the time)', example: 'The train had left before we arrived.' },
          { rule: 'A past experience before a certain past point', example: 'She had never flown before 2020.' },
          { rule: 'Reported speech and after past verbs (said, realized, forgot …)', example: 'He said he had forgotten his wallet.' },
          { rule: 'A duration finished before another past moment', example: 'They had worked there for ten years before the company closed.' },
        ],
        signals: ['before', 'after', 'by the time', 'already', 'just', 'never … before', 'when'],
        tip: 'In a clear past sequence the past simple is enough: He opened the door and walked in. Use the past perfect only when the order needs clarifying.',
      },
    ],
    8: [
      {
        name: 'Past Perfect Continuous',
        form: {
          positive: {
            rule: 'Subject + had + been + verb-ing',
            examples: [
              'I had been waiting for an hour when the bus finally came.',
              'You / We / They had been waiting for an hour …',
              'She had been waiting for an hour when the bus finally came.',
            ],
            note: 'had works for every subject (no has); been + -ing is fixed: ✗ had been waited → ✓ had been waiting. No -s anywhere: ✗ She had beens → ✓ She had been.',
          },
          negative: {
            rule: 'Subject + had not (hadn’t) + been + verb-ing',
            examples: [
              'She had not (hadn’t) been sleeping well before the exam.',
              'We had not (hadn’t) been waiting long when the doors opened.',
            ],
            note: 'Short form: hadn’t. Order: had + not + been + -ing.',
          },
          question: {
            yesNo: {
              rule: 'Had + subject + been + verb-ing …?',
              examples: ['Had you been working long before you finally stopped?', 'Had they been travelling for hours?'],
            },
            wh: {
              rule: 'How long + had + subject + been + verb-ing …?',
              examples: ['How long had you been waiting before they opened the gate?', 'What had they been doing before that?'],
            },
          },
        },
        uses: [
          { rule: 'The duration of a past action before another past event', example: 'It had been raining for two hours before the sun came out.' },
          { rule: 'The cause or reason of a past situation', example: 'She was exhausted because she had been travelling all night.' },
          { rule: 'Repeated past actions leading up to a past point', example: 'He had been calling me for days before I finally answered.' },
        ],
        signals: ['for', 'since', 'how long', 'before + past event', 'all night', 'for days'],
        tip: 'Like the past perfect, but focused on HOW LONG the action lasted before a past moment — duration, not quantity.',
      },
    ],
    9: [
      {
        name: 'Future Simple (will)',
        form: {
          positive: {
            rule: 'Subject + will + base verb',
            examples: [
              'I will help you with your homework.',
              'They will help you with your homework.',
              'She will help you with your homework.',
            ],
            note: 'will is identical for every subject — no -s and never “wills”: ✗ He wills come → ✓ He will come. Short forms: I’ll, you’ll, he’ll, she’ll, we’ll, they’ll.',
          },
          negative: {
            rule: 'Subject + will not (won’t) + base verb',
            examples: [
              'I will not (won’t) forget your birthday.',
              'She will not (won’t) be late again.',
            ],
            note: 'won’t = will not is the short form; the base verb stays unchanged (✗ lateD → ✓ late). There is no “wont”.',
          },
          question: {
            yesNo: {
              rule: 'Will + subject + base verb …?',
              examples: ['Will you help me, please?', 'Will she come to the party? — Yes, she will.'],
            },
            wh: {
              rule: 'WH-word + will + subject + base verb …?',
              examples: ['What will you do next summer?', 'Where will they live after graduation?'],
            },
          },
        },
        uses: [
          { rule: 'Predictions without present evidence (I think, probably …)', example: 'I think it will rain tomorrow.' },
          { rule: 'Instant decisions made while speaking', example: 'The phone is ringing — I’ll answer it.' },
          { rule: 'Promises, offers, threats and warnings', example: 'I will always stand by you.' },
          { rule: 'Facts and results in conditionals / time clauses', example: 'If you heat ice, it will melt.' },
          { rule: 'Requests, invitations and willingness', example: 'Will you pass the salt? / Will you join us for dinner?' },
        ],
        signals: ['tomorrow', 'next week', 'in 2030', 'probably', 'I think', 'I’m sure', 'one day'],
        tip: 'will vs be going to: evidence now → be going to (Look at those clouds — it’s going to rain); decision at this moment, promise or offer → will (I’ll call you back).',
      },
    ],
    10: [
      {
        name: 'Future Continuous',
        form: {
          positive: {
            rule: 'Subject + will be + verb-ing',
            examples: [
              'This time tomorrow, I will be flying to Rome.',
              'They will be flying to Rome this time tomorrow.',
              'At 9 o’clock she will be waiting at the gate.',
            ],
            note: 'will be + -ing for every subject — no -s and no extra -ing on be: ✗ will being → ✓ will be. Short form: I’ll be waiting, she’ll be waiting.',
          },
          negative: {
            rule: 'Subject + will not (won’t) be + verb-ing',
            examples: [
              'I will not (won’t) be sleeping at 6 a.m.',
              'They will not (won’t) be using the hall tomorrow.',
            ],
            note: 'Order: will (not) + be + -ing. After won’t the -ing stays: ✗ won’t be work → ✓ won’t be working.',
          },
          question: {
            yesNo: {
              rule: 'Will + subject + be + verb-ing …?',
              examples: ['Will you be waiting here after class?', 'Will they be travelling next week?'],
            },
            wh: {
              rule: 'WH-word + will + be + verb-ing …?',
              examples: ['What will you be doing at 8 tonight?', 'Where will she be staying in June?'],
            },
          },
        },
        uses: [
          { rule: 'An action in progress at a specific future time', example: 'This time next week, I’ll be lying on the beach.' },
          { rule: 'A future event seen from a fixed timetable', example: 'The president will be arriving at 10 o’clock sharp.' },
          { rule: 'A polite enquiry about someone’s plans', example: 'Will you be using the car tonight?' },
          { rule: 'Parallel future actions (one long, one interrupting)', example: 'I’ll be cooking while you are setting the table.' },
        ],
        signals: ['this time tomorrow', 'at 8 tomorrow', 'all day tomorrow', 'tonight at 6'],
        tip: 'Not for decisions: ✗ The phone is ringing — I will be answering it → ✓ I’ll answer it (instant decision = future simple).',
      },
    ],
    11: [
      {
        name: 'Future Perfect',
        form: {
          positive: {
            rule: 'Subject + will have + past participle (V3)',
            examples: [
              'By Friday, I will have finished the report.',
              'They will have finished the report by Friday.',
              'She will have arrived by then.',
            ],
            note: 'will have is fixed for every subject — has never follows will: ✗ She will has left → ✓ She will have left. Short form: I’ll have finished, she’ll have finished.',
          },
          negative: {
            rule: 'Subject + will not (won’t) have + past participle (V3)',
            examples: [
              'By noon, I will not (won’t) have completed the work.',
              'They will not (won’t) have left before we arrive.',
            ],
            note: 'Order: will + not + have + V3. The participle stays the same for all subjects: ✗ won’t had left → ✓ won’t have left.',
          },
          question: {
            yesNo: {
              rule: 'Will + subject + have + past participle (V3) …?',
              examples: ['Will you have finished by 6 o’clock?', 'Will they have left before we arrive?'],
            },
            wh: {
              rule: 'WH-word + will + subject + have + past participle (V3) …?',
              examples: ['How much will you have saved by December?', 'What will she have written by Monday?'],
            },
          },
        },
        uses: [
          { rule: 'An action completed before a future deadline (by + time)', example: 'By 2030, they will have built the new bridge.' },
          { rule: 'A duration completed at a future point', example: 'By June, she will have worked here for ten years.' },
          { rule: 'An assumption about the present or near future (often with “by now”)', example: 'Don’t worry — they will have landed safely by now.' },
        ],
        signals: ['by Friday', 'by next year', 'by the time', 'before + future event', 'by now'],
        tip: 'by = not later than (deadline), until = up to that moment (duration): I will have finished by 6, but I will wait until 6.',
      },
    ],
    12: [
      {
        name: 'Future Perfect Continuous',
        form: {
          positive: {
            rule: 'Subject + will have been + verb-ing',
            examples: [
              'In June, I will have been studying here for four years.',
              'They will have been studying here for four years.',
              'Next month, she will have been working here for a decade.',
            ],
            note: 'The same form for every subject: will + have + been + -ing — no changes, no -s: ✗ she will has been working → ✓ she will have been working.',
          },
          negative: {
            rule: 'Subject + will not (won’t) have been + verb-ing',
            examples: [
              'By next month, she will not (won’t) have been working here for long.',
              'By December, they won’t have been living here for six months yet.',
            ],
            note: 'Order: will + not + have + been + -ing. Nothing is dropped after won’t: ✗ won’t been → ✓ won’t have been.',
          },
          question: {
            yesNo: {
              rule: 'Will + subject + have been + verb-ing …?',
              examples: ['By 6, will you have been working for eight hours?', 'Will they have been driving for ten hours by then?'],
            },
            wh: {
              rule: 'How long + will + subject + have been + verb-ing …?',
              examples: ['How long will you have been learning English next July?', 'How long will they have been waiting when we arrive?'],
            },
          },
        },
        uses: [
          { rule: 'The duration of an action up to a future point', example: 'Next year, I will have been teaching for twenty years.' },
          { rule: 'Emphasizing how long before a future event happens', example: 'By the time the plane lands, we will have been flying for nine hours.' },
          { rule: 'A temporary situation continuing until a future moment', example: 'In May, they will have been staying here for six months.' },
        ],
        signals: ['for', 'since', 'how long', 'by next …', 'in June', 'next July'],
        tip: 'Future Perfect = how much / completed count (I will have written five books); Future Perfect Continuous = how long (I will have been writing for three years).',
      },
    ],
    13: [],
  },
}

export function getLessonContent(courseId, lessonN) {
  return (lessonContent[courseId] && lessonContent[courseId][lessonN]) || []
}
