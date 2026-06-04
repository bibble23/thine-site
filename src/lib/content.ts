export const hero = {
  title: ['The Open', 'Loops', 'Museum'],
  lines: [
    'Your week does not arrive as a clean list.',
    'It arrives all at once.',
    'Some things do not become tasks.',
    'They just keep coming back.',
    'Thine can return the part that matters.',
  ],
  tagline: 'Move through the noise.',
}

export const problem = {
  heading: ['The problem is not memory.', 'It is trust.'],
  subheading: 'Personal AI becomes useful when it gets close.\nBut closeness has to be earned.',
  left: 'Thine should not begin with "record everything."\nIt should begin with one useful reflection the user can understand, question, hide, or act on.',
  right: 'Recording creates doubt.\nNotes create comparison.\nReflection creates trust.',
}

export const openLoops = {
  title: 'Start with open loops.',
  body: 'An open loop is anything the week creates but does not resolve.\nA follow-up. A repeated idea. A decision still open. A pattern in energy.\nOne thing future-you may want to notice before it disappears.',
  centerLabel: {
    title: 'Open Loops',
    subtitle: 'The things the week creates but does not resolve.',
  },
  branches: [
    {
      id: 'people',
      label: 'People you owe',
      body: 'The follow-ups that carry social weight.',
      examples: ['send intro to Rhea', 'reply to Karan'],
      side: 'left' as const,
    },
    {
      id: 'ideas',
      label: 'Ideas that returned',
      body: 'The thoughts that appeared more than once.',
      examples: ['write again?', 'share one small thing'],
      side: 'right' as const,
    },
    {
      id: 'decisions',
      label: 'Decisions still open',
      body: 'The choices you kept circling.',
      examples: ['Option B felt lighter', 'what am I avoiding?'],
      side: 'left' as const,
    },
    {
      id: 'energy',
      label: 'Energy trace',
      body: 'What drained you. What gave energy.',
      examples: ['walking meetings helped', 'client check-ins drained me'],
      side: 'right' as const,
    },
    {
      id: 'future',
      label: 'Future-you note',
      body: 'One thing worth noticing before it gets buried.',
      examples: ['not ready to publish', 'why does this keep returning?'],
      side: 'left' as const,
    },
  ],
}

export const memos = [
  {
    id: 'people',
    selector: 'People you owe',
    title: 'People you owe',
    body: 'You told Rhea you would send her an intro after her interview.\nYou also promised Karan the investor note twice.',
    action: 'Send both before Friday.',
    trustNote: 'Useful before intimate.',
    controls: null as null | string[],
  },
  {
    id: 'ideas',
    selector: 'Ideas that returned',
    title: 'Ideas that returned',
    body: 'You mentioned wanting to write again in three separate conversations this week.\nNot as a task. As something that made your voice change.',
    action: 'Block 30 minutes this weekend to write one messy draft.',
    trustNote: 'Recognition, not surveillance.',
    controls: null as null | string[],
  },
  {
    id: 'decisions',
    selector: 'Decisions still open',
    title: 'Decisions still open',
    body: 'You asked three people for advice about leaving the project, but have not acted.\nYou sounded relieved when discussing Option B.',
    action: 'Write down what would need to be true for Option B to become obvious.',
    trustNote: 'Show the shape of the decision. Do not decide for the user.',
    controls: null as null | string[],
  },
  {
    id: 'energy',
    selector: 'Energy map',
    title: 'Energy map',
    body: 'You sounded most energized after walking meetings.\nYou sounded most drained after client check-ins.',
    action: 'Schedule deep work after walks, not after status calls.',
    trustNote: 'Usefulness that compounds weekly.',
    controls: null as null | string[],
  },
  {
    id: 'future',
    selector: 'Future-you note',
    title: 'Future-you note',
    body: 'You described your ideal work as "more visible" twice this week.\nYou also said you were not ready to share anything yet.\nThis may be worth paying attention to.',
    action: 'Share one small thing before it feels finished.',
    trustNote: 'The deeper the reflection, the more visible control should be.',
    controls: ['Hide', 'Show why', 'Pause', 'Delete'],
  },
]

export const trustPath = {
  title: ['Earn intimacy', 'in layers.'],
  subtitle:
    'Personal AI should not ask for deep trust on day one.\nIt should earn permission by being useful first.',
  days: [
    { day: 1, label: 'Follow-ups', body: 'Start with the safest loop: people you said you would get back to.' },
    { day: 2, label: 'Scope', body: 'Let the user decide what Thine can notice. Control comes before closeness.' },
    { day: 3, label: 'Repeated ideas', body: 'Notice what returned more than once. Recognition is the first quiet "how did it know?" moment.' },
    { day: 4, label: 'Open decisions', body: 'Show the shape of a choice. Do not make the choice for them.' },
    { day: 5, label: 'Energy patterns', body: 'Reflect what gave energy and what drained it. Usefulness starts compounding.' },
    { day: 6, label: 'Future-you note', body: 'Offer one deeper observation only after trust is earned. Use soft language and visible controls.' },
    { day: 7, label: 'Weekly memo', body: 'Return the week as one calm reflection. Help the user close one loop before Monday.' },
  ],
}

export const riskLedger = {
  title: 'Where personal AI can go wrong',
  subtitle: 'Trust is not a legal footer.\nIt is part of the product experience.',
  rows: [
    { id: 'overreach', risk: 'Creepy overreach', problem: '"This is who you are."', response: '"This may be worth noticing."' },
    { id: 'false', risk: 'False interpretation', problem: 'A wrong read.', response: 'Not true - Hide this - Show why' },
    { id: 'sensitive', risk: 'Sensitive topics', problem: 'Too personal too soon.', response: 'Soften the suggestion or require opt-in.' },
    { id: 'data', risk: 'Data anxiety', problem: 'What exactly did it capture?', response: 'Keep pause, delete, and scope controls visible.' },
    { id: 'fatigue', risk: 'Reflection fatigue', problem: 'A therapy report every Sunday.', response: 'Keep the memo short enough to return to.' },
  ],
}

export const metrics = {
  title: ['Measure trust,', 'not just usage.'],
  body: 'For personal AI, success cannot only be "more sessions." It has to include whether people feel in control, accurately understood, and willing to let the product get a little closer.',
  pullQuote: ['The metric is not attention.', 'The metric is permission.'],
  groups: [
    { id: 'trust', label: 'Trust', signals: ['pause/delete interaction', 'hide insight rate', 'show-why clicks'] },
    { id: 'activation', label: 'Activation', signals: ['first follow-up captured', 'first open loop surfaced', 'first insight saved'] },
    { id: 'retention', label: 'Retention', signals: ['weekly memo open rate', 'week-two return', 'saved insights per week'] },
    { id: 'quality', label: 'Quality', signals: ['useful feedback', 'not-accurate feedback', 'overreach reports'] },
  ],
}

export const contact = {
  title: 'Built for Thine',
  body: [
    'I built this because Thine sits inside one of the most interesting product problems in AI: turning powerful personal context into something people can understand, trust, and return to.',
    'I have spent the last few years translating complex AI workflows into onboarding, education, templates, demos, and repeatable adoption loops.',
    'This is how I would approach the product: start with user psychology, shape the narrative, design the activation path, and measure whether it actually worked.',
  ],
  signoff: 'Shivangi',
  role: 'Product ops, growth, and AI adoption',
  cta: "Let's talk",
  email: 'shivangi@bridgetownresearch.org',
}
