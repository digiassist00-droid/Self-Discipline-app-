/* Self-Discipline in 10 Days — English strings (default language) */
window.SD_I18N = window.SD_I18N || {};
window.SD_I18N.en = {
  meta: { locale: 'en-US', name: 'English', htmlLang: 'en' },

  a11y: {
    skip: 'Skip to content', mainNav: 'Main navigation', language: 'Language',
    toDark: 'Switch to dark mode', toLight: 'Switch to light mode', sync: 'Backup and sync'
  },
  brand: { tagline: 'Discipline system' },
  nav: { overview: 'Overview', understand: 'Understand', remember: 'Remember', apply: 'Apply', dashboard: 'Dashboard' },
  common: {
    close: 'Close', cancel: 'Cancel', dismiss: 'Dismiss', delete: 'Delete', discard: 'Discard changes',
    keepEditing: 'Keep editing', continue: 'Continue', confirm: 'Confirm', ok: 'OK', reload: 'Reload',
    readMore: 'Read more', prev: 'Previous', next: 'Next', none: 'None', dash: '—', minutes: 'min', of: 'of'
  },
  stage: { Decision: 'Decision', Preparation: 'Preparation', Action: 'Action', Completion: 'Completion', n: 'Stage {n}', nOf4: 'Stage {n} of 4' },

  /* ---------------- OVERVIEW ---------------- */
  overview: {
    eyebrow: 'Mini book summary',
    titleA: 'Self-Discipline', titleB: 'in 10 Days',
    sub: 'A complete guide to going from thinking to doing — understanding Hyde, breaking mental blocks, and executing in 4 connected stages.',
    author: 'Theodore Bryant, MSW · Hub Publishing',
    ctaApply: 'Start applying', ctaLearn: 'Explore the ideas',
    resumeLabel: 'Continue where you left off',
    resumeMeta: '{stage} · {pct}% done',
    truthTitle: 'The core truth',
    truthText: 'Self-discipline is not a personality trait you\'re born with. It is a <em>learnable skill</em>. The system in this book gives you the psychological tools to go from wishing to doing — every time.',
    open: 'Read more',
    parts: [
      { eyebrow: 'Part 1', title: 'The foundation', cards: [
        { id: 'hyde', tag: 'Core concept', title: 'Meet Hyde', text: 'The inner rebel that fights every attempt at self-discipline. Not an enemy — a creative child that needs to be won over.' },
        { id: 'poisons', tag: '5 poisons', title: 'Hyde\'s weapons', text: 'Cynicism, Negativism, Defeatism, Escapism and Delayism — the five ways Hyde sabotages your effort.' },
        { id: 'selftalk', tag: 'Tool #1', title: 'Action-oriented self-talk', text: 'Positive, Specific, Present tense. The first and most immediate weapon against Hyde\'s subconscious tricks.' }
      ] },
      { eyebrow: 'Part 2', title: 'The 5 fears · Days 1–5', cards: [
        { id: 'fear-failure', tag: 'Day 1', title: 'Fear of failure', text: 'The most common block. Hyde uses past failures to convince you that trying is pointless.' },
        { id: 'fear-success', tag: 'Day 2', title: 'Fear of success', text: 'Hidden dread of what reaching your goal really means — more responsibility, a changed identity, lost excuses.' },
        { id: 'fear-rejection', tag: 'Day 3', title: 'Fear of rejection', text: 'Worrying that others will judge, mock or leave you if you pursue your goals — or if you fail.' },
        { id: 'fear-mediocrity', tag: 'Day 4', title: 'Fear of mediocrity', text: 'The fear of not being good enough — stopping you before you start, to protect your ego from a real test.' },
        { id: 'fear-risks', tag: 'Day 5', title: 'Fear of risks', text: 'Hyde magnifies uncertainty to keep you safely stuck. Growth always requires risk — and Hyde hates that.' }
      ] },
      { eyebrow: 'Part 3', title: 'The 5 power tools · Days 6–10', cards: [
        { id: 'visualization', tag: 'Day 6 tool', title: 'Visualization', text: 'Mentally rehearse your success with emotion. Your subconscious can\'t fully tell vivid imagination from reality.' },
        { id: 'rewards', tag: 'Day 7 tool', title: 'Reward systems', text: 'Give Hyde something to cooperate for. Small, immediate rewards after each step keep motivation alive.' },
        { id: 'vitaminds', tag: 'Day 8 tool', title: 'Vitaminds', text: 'Written reminders placed around your physical space — like vitamins for your mind. Change them often.' },
        { id: 'relaxation', tag: 'Day 9 tool', title: 'Relaxation', text: 'One minute of conscious relaxation before each task quiets Hyde and opens the door to action.' },
        { id: 'goalsheet', tag: 'Day 10 tool', title: 'Goal sheet', text: 'Your goal broken into small, dateable steps. The map Hyde doesn\'t want you to have.' }
      ] },
      { eyebrow: 'Part 4', title: 'The 4-stage process', cards: [
        { id: 'stage-decision', tag: 'Stage 1', title: 'Decision', text: 'Build your psychological foundation. Consciously explore both sides — what you gain AND what you give up.' },
        { id: 'stage-prep', tag: 'Stage 2', title: 'Preparation', text: 'Make a simple daily to-do list with small steps. Ten minutes of planning creates hours of new time.' },
        { id: 'stage-action', tag: 'Stage 3', title: 'Action', text: 'Execute with your tools. One minute of relaxation before each step. Never expect perfection — keep moving.' },
        { id: 'stage-completion', tag: 'Stage 4', title: 'Completion & maintenance', text: 'Stay alert near the finish line. Hyde uses your success against you. Use Awareness, Attitude, Action.' }
      ] }
    ]
  },

  /* ---------------- UNDERSTAND ---------------- */
  understand: {
    eyebrow: 'Deep dive',
    title: 'What you need to understand',
    lead: 'The psychology behind why self-discipline fails — and how to rewire it.',
    insightTitle: 'The #1 insight',
    insight: 'Self-discipline is not a character trait. It is a <strong>learnable skill</strong>. Anyone who says "I just don\'t have self-discipline" is mistaken about what self-discipline actually is.',
    hydeTitle: 'The Hyde model',
    hydeP1: 'Inside you live two forces. <strong>Jekyll</strong> — the part that wants discipline, productivity and growth. <strong>Hyde</strong> — the inner child who resists structure, craves immediate pleasure, and secretly works against your goals.',
    hydeP2: 'Hyde isn\'t evil. Hyde is the source of your creativity and playfulness. The goal is never to defeat Hyde — it\'s to <em>recruit Hyde as a partner</em> through cooperation, compromise and rewards.',
    hydeQuote: 'Nobody can tell me what to do — not even me.',
    hydeQuoteBy: 'Hyde\'s subconscious motto',
    poisonsTitle: 'How Hyde sabotages you: the 5 poisons',
    poisonCards: [
      { tag: 'Poison 1', title: 'Cynicism', text: '"This won\'t work." "It\'s too simple to help." Hyde attacks the method so you never start.' },
      { tag: 'Poison 2', title: 'Negativism', text: 'Spotlights everything wrong with your life. "Why bother?" Your attitude steers all your behavior.' },
      { tag: 'Poison 3', title: 'Defeatism', text: '"It might work for others, but not for me." Hyde weaponizes your insecurities and self-doubt.' },
      { tag: 'Poison 4', title: 'Escapism', text: 'Finds "more important" things to do right now. Anything to avoid the discomfort of action.' },
      { tag: 'Poison 5', title: 'Delayism', text: '"I\'ll do it later." Each delay adds another hurdle until you\'re completely stuck.' }
    ],
    selfTalkTitle: 'How self-talk works',
    selfTalkP1: 'Your subconscious believes whatever you tell it — without evidence. It runs debates you don\'t consciously hear, and Hyde often wins. When you say "I should do this," your subconscious hears "I am NOT doing this right now," so it doesn\'t move you toward action.',
    selfTalkP2: 'Action-oriented self-talk must be <strong>Positive + Specific + Present tense.</strong>',
    weakTitle: 'Weak', strongTitle: 'Strong',
    weak: ['"I should work on my report."', '"I\'ll try to exercise more."', '"I need to stop procrastinating."'],
    strong: ['"I am writing my report now."', '"I exercise every day at 6am."', '"I begin tasks immediately."'],
    toolsTitle: 'The 5 power tools',
    tools: [
      { title: 'Visualization', text: 'Picture yourself completing the goal and feeling the reward. One minute, repeated often.' },
      { title: 'Reward systems', text: 'Match reward size to step size. Reward right after completion. Always congratulate yourself first.' },
      { title: 'Vitaminds', text: 'Short motivational phrases placed where you\'ll see them constantly. Change them regularly.' },
      { title: 'Relaxation', text: 'One minute of conscious deep breathing before any step you resist.' },
      { title: 'Goal sheet', text: 'Your goal broken into small, dated, concrete steps.' }
    ],
    orderTitle: 'The 4-stage process — why order matters',
    orderCalloutTitle: 'The most common mistake',
    orderCallout: 'People skip straight to the Action Stage without completing Decision and Preparation. That\'s why most self-discipline attempts fail. This app keeps each stage locked until the one before it is saved — exactly to protect you from that mistake.'
  },

  /* ---------------- REMEMBER ---------------- */
  remember: {
    eyebrow: 'Quick reference',
    title: 'What to remember',
    lead: 'The key principles to keep in mind when Hyde starts whispering.',
    cards: [
      { title: 'Self-discipline is a skill', text: 'Not a personality trait. You learn it, practice it and improve it.' },
      { title: 'Hyde is not your enemy', text: 'Negotiate, cooperate and offer rewards. Fighting wastes your energy.' },
      { title: 'Self-talk must be PSP', text: 'Positive. Specific. Present tense. "I am doing X now."' },
      { title: 'Never skip Decision & Prep', text: 'The two stages people skip are why most efforts collapse at Action.' },
      { title: 'Break it into small steps', text: '"A cinch by the inch." Every giant goal is small steps chained together.' },
      { title: '1 minute before each task', text: 'Relaxing before any step you resist quiets Hyde.' },
      { title: 'See both sides of the coin', text: 'Every goal has a cost. Be honest about what you\'re giving up.' },
      { title: 'Reward every step', text: 'Congratulate yourself first, always. Reward size = step size.' },
      { title: 'Rotate your tools', text: 'Vitaminds become invisible and self-talk gets stale. Switch them up.' },
      { title: 'Stay alert near the finish', text: 'Hyde uses your successes against you near the end.' },
      { title: 'Never expect perfection', text: 'Slip-ups are normal. Give yourself credit for trying and keep moving.' },
      { title: 'Review daily', text: '10 minutes of daily planning is the simplest upgrade available.' }
    ],
    antidotesTitle: 'Hyde\'s 5 poisons — quick antidotes',
    antidotesLead: 'Say the antidote out loud the moment you notice the poison.',
    antidotes: [
      { name: 'Cynicism', text: '"If I\'m aware of my self-defeating chatter, the system is already working."' },
      { name: 'Negativism', text: '"I choose my own attitude. My attitude works for me, not against me."' },
      { name: 'Defeatism', text: '"Nothing is going to stop me. I profit from knowledge and effort."' },
      { name: 'Escapism', text: '"Is this distraction just Hyde pulling me away from my path?"' },
      { name: 'Delayism', text: '"Is this delay legitimate, or is it Hyde keeping me from my goal?"' }
    ]
  },

  /* ---------------- POISON TRACKERS ---------------- */
  poisons: {
    decision: {
      'Cynicism': { name: 'Cynicism', quote: '"This won\'t work for me."', antidote: '"If I am aware of my self-defeating chatter, the system is already working."' },
      'Negativism': { name: 'Negativism', quote: '"Why bother with all this?"', antidote: '"I choose my own attitude. There is just as much good in the world as bad — I decide where to focus."' },
      'Defeatism': { name: 'Defeatism', quote: '"It works for others, not me."', antidote: '"Nothing is going to stop me. I profit from knowledge regardless of past results."' },
      'Escapism': { name: 'Escapism', quote: '"I\'ll do this other thing first."', antidote: '"Is this activity just Hyde pulling me away from my path to self-discipline?"' },
      'Delayism': { name: 'Delayism', quote: '"I\'ll start tomorrow."', antidote: '"The program only works when the exercises are actually done — not just thought about."' }
    },
    completion: {
      'I deserve a break': { name: '"I deserve a break"', quote: 'Hyde uses success to justify slacking off.', antidote: '"Self-discipline is a skill I practice continuously. A planned break, yes. A Hyde-made one, no."' },
      'Time to celebrate': { name: '"Time to celebrate"', quote: 'Good events become excuses to stop.', antidote: '"I can celebrate AND keep my momentum. These don\'t cancel each other out."' },
      'Bad events distract me': { name: '"Bad events distract me"', quote: 'Hyde uses both good AND bad events.', antidote: '"Hyde uses both good and bad events to block progress. I choose to stay on track."' },
      "I've got this now": { name: '"I\'ve got this now"', quote: 'Overconfidence makes you drop your tools.', antidote: '"Overconfidence is Hyde\'s late-game trick. I stay alert and keep using my tools."' }
    },
    active: 'Active',
    antidotesFor: 'Antidotes for what\'s active'
  },

  /* ---------------- APPLY ---------------- */
  apply: {
    eyebrow: 'Part Four · Putting it all together',
    title: 'The 4-Stage Self-Discipline Process',
    lead: 'Every goal flows through 4 connected stages. What you write in Stage 1 and 2 carries into Stage 3 and 4 automatically — nothing gets re-typed.',
    activeGoal: 'Active goal', newGoal: 'New goal', noGoal: '— No goal yet — start in Stage 1 —',
    unsaved: 'Unsaved changes', stagesAria: 'Stages'
  },
  carry: {
    hint: 'Tap to show or hide', goal: 'Goal', benefits: 'Benefits', costs: 'Costs', poisons: 'Hyde poisons flagged',
    launch: 'Launch date', steps: 'Steps planned', selfTalk: 'Self-talk', vitaminds: 'Vitaminds', visual: 'Visualization',
    bigReward: 'Overall reward', noSteps: 'No steps planned yet.', recentLogs: 'Recent daily logs', noLogs: 'No daily logs yet.',
    history: 'Saved maintenance notes', noGoal: 'No goal selected yet.'
  },
  s1: {
    title: 'Decision Stage', sub: 'Build your psychological foundation before anything else.',
    whyTitle: 'Why this stage exists',
    why: 'Your goal has two sides — what you gain and what you give up. If you don\'t consciously see both, the hidden costs become anchors that secretly pull you back at the Action Stage.',
    goal: 'Your goal', goalPh: 'Write your goal clearly and specifically…',
    gain: 'What I gain', gainPh: 'List every benefit of pursuing and achieving this goal…',
    cost: 'What I give up', costPh: 'Time, comfort, money, relationships, old identity, other goals…',
    hydeTitle: 'Hyde check — which poisons are active right now?', hydeHint: 'Tap every one that applies. Antidotes appear below.',
    checkTitle: 'Decision checklist',
    checks: [
      'I have written my goal clearly and specifically',
      'I have listed both the benefits AND the costs honestly',
      'I have identified which Hyde poisons are most active for me',
      'I am committed to this goal despite knowing its costs',
      'I understand that self-discipline is a skill, not a trait'
    ],
    save: 'Save & unlock Preparation'
  },
  s2: {
    title: 'Preparation Stage', sub: 'Everybody wants to win. Not everybody wants to prepare to win.',
    carryTitle: 'From your Decision Stage',
    tenTitle: 'The secret of 10 minutes',
    ten: 'Ten minutes of daily planning creates hours of time you didn\'t know you had. A simple to-do list with small steps is all it takes.',
    launch: 'Launch date',
    stepsTitle: 'Break your goal into small steps', stepsHint: 'Up to 6 steps. Give each one a reward and a rough time.',
    stepPh: 'Step {n}: the easiest first action…', rewardPh: 'Reward', timePh: 'Time',
    addStep: 'Add a step', stepCount: '({n} of 6)', removeStep: 'Remove step {n}', stepAria: 'Step {n}', rewardAria: 'Reward for step {n}', timeAria: 'Minutes for step {n}',
    toolsTitle: 'Your tools for this goal', toolsHint: 'These carry into Stage 3 so you can see them while you work.',
    selfTalk: 'Self-talk phrase (PSP)', selfTalkPh: 'e.g. I am writing 500 words every morning at 7am.',
    selfTalkHint: 'Positive · Specific · Present tense. Say it out loud morning and night.',
    vitaminds: 'Vitaminds', vitamindsPh: 'Write 2–3 short phrases to put on sticky notes around your space…',
    visual: 'Visualization', visualPh: 'I see myself…  I feel…  The moment I complete this goal looks like…',
    bigReward: 'Overall reward', bigRewardPh: 'e.g. A weekend trip, a new book, dinner out…', bigRewardHint: 'Unlocks when every step is done.',
    checkTitle: 'Preparation checklist',
    checks: [
      'I have set a specific launch date',
      'I have broken my goal into small, concrete steps',
      'Each step has a reward attached to it',
      'I have my PSP self-talk phrase ready',
      'I have written my Vitaminds to post around me',
      'I have done my visualization exercise'
    ],
    save: 'Save & unlock Action'
  },
  s3: {
    title: 'Action Stage', sub: 'Execute your steps. Track real progress. Earn real rewards.',
    carryTitle: 'Your full plan from Stage 1 and 2', today: 'Today: {date}',
    execTitle: 'Execute your steps',
    execHint: 'These are the steps you planned in Stage 2. Do the work in real life, then mark it done — your reward unlocks right away.',
    progress: '{done} of {total} steps done', progressAll: 'Every step is done — amazing work!',
    noSteps: 'No steps planned yet', noStepsText: 'Go back to Stage 2 and break your goal into small steps. They\'ll appear here as your real checklist.',
    goPrep: 'Plan steps in Stage 2',
    doNow: 'Do this step in real life now. When you\'ve actually finished it, mark it done — not before.',
    markDone: 'Mark step done', undo: 'Undo', doneAt: 'Done {when}', noReward: 'No reward set', approx: '~{n} min',
    rewardTitle: 'Reward tracker',
    rewardHint: 'Claim each reward the moment its step is done. Congratulate yourself first — out loud — then take the reward. This is what keeps Hyde cooperating.',
    rewardStep: 'Step {n}', claim: 'Claim', claimed: 'Claimed', locked: 'Locked', noRewards: 'No step rewards set yet. Add them in Stage 2.',
    bigTitle: 'All steps complete!', bigText: 'Time to claim your overall reward: {reward}', bigTextNone: 'Every planned step is done — great work!',
    alertTitle: 'Hyde alert — if you\'re resisting right now…', alertHint: 'Ask yourself: "What exactly am I telling myself that makes me resist this step?"',
    hydeSays: 'What Hyde is saying', hydeSaysPh: 'Write what Hyde is telling you right now…',
    myResponse: 'My response to Hyde', myResponsePh: 'Answer Hyde with your PSP self-talk…',
    reviewTitle: 'End-of-day review', reviewHint: 'One entry per day. Saving again today updates today\'s entry.',
    reviewHintSaved: 'Today\'s entry is saved. Saving again updates it.',
    done: 'What I completed today', donePh: 'List each step you crossed off…',
    tomorrow: 'What moves to tomorrow', tomorrowPh: 'Steps not done — no judgment, just plan…',
    checkTitle: 'Daily action checklist',
    checks: [
      '1 minute of relaxation before each step',
      'Congratulated myself after every completed step',
      'Crossed off completed steps on my list',
      'Did my end-of-day review',
      'Gave myself credit for trying — even if I slipped up'
    ],
    save: 'Save today\'s progress'
  },
  s4: {
    title: 'Completion & Maintenance', sub: 'Awareness · Attitude · continued Action',
    allTitle: 'All your goals at a glance', allHint: 'Tap a goal to review it and write its maintenance notes.',
    stepsDone: '{done}/{total} steps', updated: 'Updated {when}',
    dangerTitle: 'Hyde\'s most dangerous stage',
    danger: 'You are most vulnerable here. Hyde uses your success against you: "I\'ve worked so hard, I deserve a break." Stay alert.',
    carryTitle: 'Full history for this goal',
    typeTitle: 'Where is this goal now?',
    completed: 'Completed', completedSub: 'Now maintaining the result',
    close: 'Close to done', closeSub: 'Finishing the final stretch',
    awareTitle: 'Awareness check — is Hyde creeping in?', awareHint: 'Tap every one that applies.',
    stallTitle: 'If you\'re stalling, work through this', stallHint: 'Tap each step to check it off.',
    stall: [
      'Pinpoint the <strong>specific action</strong> I am avoiding right now',
      'Ask: "What poison or belief is Hyde using? What am I telling myself about this?"',
      'What do I <em>gain</em> by putting it off? Is it worth it?',
      'What will I <em>lose</em> by putting it off? Be honest.',
      'Visualize the wonderful benefits of reaching my goal. Really feel it.'
    ],
    notes: 'My maintenance notes', notesPh: 'What do I need to maintain? What\'s at risk? What am I doing to stay on track?',
    checkTitle: 'Completion & maintenance checklist',
    checks: [
      'I am not letting success make me overconfident',
      'I\'m watching my consistency — am I doing things, not just thinking about them?',
      'I am still using my tools (Vitaminds, self-talk, visualization)',
      'I keep rewarding myself for ongoing maintenance steps',
      'I\'ve given Hyde a friendly name to keep the cooperation going'
    ],
    save: 'Save maintenance notes',
    typeLabel: { completed: 'Completed', maintaining: 'Close to done' }
  },
  lock: {
    s2Title: 'Finish the Decision Stage first',
    s2Text: 'Preparation unlocks after you save Stage 1. Seeing both sides of your goal first is what makes the plan stick.',
    goS1: 'Go to Stage 1',
    s3Title: 'Complete Stage 1 and 2 first',
    s3Text: 'Action unlocks once you\'ve saved your Decision and Preparation for this goal. This protects you from the #1 reason self-discipline efforts fail.',
    s4Text: 'Completion unlocks once you\'ve saved your Decision and Preparation for this goal.',
    goBack: 'Go to the stage you need',
    stageLocked: 'Locked'
  },
  checklist: { progress: '{done} of {total} checked' },

  /* ---------------- DIALOGS ---------------- */
  ng: { title: 'Start a new goal', lead: 'Give it a short, clear name. You\'ll fill in the details in Stage 1.', label: 'Goal name', ph: 'e.g. Read 20 pages every night', create: 'Create goal' },
  confirm: {
    deleteTitle: 'Delete this goal?', deleteText: '"{goal}" and all its history will be removed from this device. This can\'t be undone.',
    clearTitle: 'Delete ALL data?', clearText: 'Every goal and the whole activity log will be removed from this device. Download a backup first if you might need it. This can\'t be undone.', clearBtn: 'Delete everything',
    discardTitle: 'Discard unsaved changes?', discardText: 'You have changes on this goal that aren\'t saved yet. If you continue, they\'ll be lost.',
    importTitle: 'Restore this backup?', importText: { one: 'Restore 1 goal from a backup made on {date}. This REPLACES the goals currently on this device.', other: 'Restore {n} goals from a backup made on {date}. This REPLACES the goals currently on this device.' }, importBtn: 'Restore',
    disconnectTitle: 'Disconnect Google Sheets?', disconnectText: 'Sync stops on this device. Your goals stay on this device and in the Sheet.', disconnectBtn: 'Disconnect',
    pullTitle: 'Replace this device\'s data?', pullText: 'Pulling copies the Sheet onto this device and replaces your local goals. To combine both sides instead, use Smart merge.', pullBtn: 'Pull and replace',
    unknownDate: 'an unknown date'
  },
  conflict: {
    title: 'Your data differs', lead: 'This device has newer changes than the Google Sheet. Which version should win?',
    local: 'Keep this device', remote: 'Use Sheet', merge: 'Smart merge',
    thisDevice: 'This device', sheet: 'Google Sheet ({device})', lastSaved: 'Last saved {when}', goals: { one: '1 goal', other: '{n} goals' }, newer: 'Newer'
  },
  install: { title: 'Install this app', sub: 'Add it to your home screen for full-screen, offline use.', iosSub: 'Tap Share, then "Add to Home Screen".', btn: 'Install', manual: 'Use your browser menu → "Add to Home screen".' },

  /* ---------------- SYNC ---------------- */
  sync: {
    eyebrow: 'Keep your data safe', title: 'Backup & sync',
    lead: 'Your goals are saved on this device. Make a backup file, or connect a Google Sheet to sync between your phone, tablet and laptop.',
    localTitle: 'Backup file (works offline)', localLead: 'Download all your goals as one file. Keep it somewhere safe, like Google Drive or your email.',
    export: 'Download backup', exportSub: 'Saves a .json file', import: 'Restore from file', importSub: 'Replaces data on this device',
    sheetTitle: 'Google Sheets sync', sheetLead: 'One-time setup, about 5 minutes. Free — you only need a Google account.',
    step1: 'Open <a href="https://sheets.google.com" target="_blank" rel="noopener noreferrer">Google Sheets</a> and create a new blank spreadsheet (any name).',
    step2: 'Go to <strong>Extensions → Apps Script</strong>. Delete the sample code, paste the script (button below), then click <strong>Save</strong>.',
    step3: 'Click <strong>Deploy → New deployment</strong>. Choose type <strong>Web app</strong>, Execute as <strong>Me</strong>, Who has access <strong>Anyone</strong>. Click <strong>Deploy</strong> and allow access.',
    step4: 'Copy the <strong>Web app URL</strong> (it ends in <code>/exec</code>) and paste it below.',
    copyScript: 'Copy Apps Script code (v3)',
    oldScript: 'Your Sheet is running an older script. Update it to v3 so large backups don\'t fail: paste the new code, then Deploy → Manage deployments → Edit → Version: New version → Deploy. Your URL stays the same.',
    urlLabel: 'Web app URL', urlHint: 'Treat this link like a password — anyone who has it can read and change your synced data.',
    deviceLabel: 'Device name', devicePh: 'e.g. My phone, Work laptop', defaultDevice: 'My device',
    connect: 'Save & test', disconnect: 'Disconnect',
    controls: 'Sync controls', merge: 'Smart merge (recommended)',
    mergeHint: 'Keeps the newest version of each goal from both sides. Safest for more than one device. The app also merges automatically when it opens and pushes after every save.',
    push: 'Push to Sheet', pushSub: 'Sheet = this device', pull: 'Pull from Sheet', pullSub: 'This device = Sheet',
    log: 'Sync log', logEmpty: 'No sync activity yet.',
    stNotConnected: 'Not connected', stNotConnectedSub: 'Your data is only on this device.',
    stConnected: 'Connected to Google Sheets', stSynced: 'Last synced {when}', stNever: 'Not synced yet',
    stError: 'Last sync failed', stErrorSub: '{when} — see the sync log below', stBusy: 'Syncing…',
    shortOk: 'Synced', shortErr: 'Error', shortBusy: 'Syncing', shortOff: 'Off',
    setup: 'Set up sync', open: 'Backup & sync', quickMerge: 'Sync now',
    scriptV: 'Script v{v}'
  },
  slog: {
    configSaved: 'Settings saved for "{device}". Testing connection…',
    needUrl: 'Enter your Web app URL first.',
    badUrl: 'That doesn\'t look like a Google Apps Script Web app URL (https://script.google.com/macros/s/…/exec).',
    testing: 'Testing connection…',
    connected: 'Connected! Round trip {ms} ms.',
    connectedOld: 'Connected ({ms} ms), but the Sheet runs an older script. Update to v3 (see above).',
    badReply: 'The Sheet replied with an error: {err}',
    connFail: 'Connection failed: {err}. Check the URL and that access is set to "Anyone".',
    disconnected: 'Disconnected from Google Sheets.',
    copied: 'Apps Script code copied.',
    pushing: 'Pushing from "{device}"…', pushed: { one: 'Push complete — 1 goal saved to the Sheet.', other: 'Push complete — {n} goals saved to the Sheet.' },
    pushFail: 'Push failed: {err}', tooBig: 'Push failed: your data is larger than one Sheet cell allows. Update the Apps Script to v3 (see above) and try again.',
    pulling: 'Pulling from the Sheet…', sheetEmpty: 'The Sheet is empty — nothing to pull.',
    pulled: { one: 'Pull complete — 1 goal loaded from "{device}".', other: 'Pull complete — {n} goals loaded from "{device}".' }, pullFail: 'Pull failed: {err}',
    merging: 'Smart merge started…', mergeEmpty: 'Sheet is empty — uploading this device\'s data.',
    merged: { one: 'Smart merge complete — 1 goal, {logs} log entries.', other: 'Smart merge complete — {n} goals, {logs} log entries.' }, mergeFail: 'Smart merge failed: {err}',
    autoSkip: 'Auto-sync on open skipped — you have unsaved changes.', autoCheck: 'Checking the Sheet on open…',
    keptLocal: 'Conflict resolved: kept this device\'s data.',
    exported: { one: 'Backup file downloaded (1 goal).', other: 'Backup file downloaded ({n} goals).' }, imported: { one: 'Restored 1 goal from a backup file.', other: 'Restored {n} goals from a backup file.' },
    importFail: 'Restore failed: {err}', timeout: 'the request timed out', offline: 'you appear to be offline', badJson: 'the reply wasn\'t valid data'
  },

  /* ---------------- DASHBOARD ---------------- */
  dash: {
    eyebrow: 'Progress tracker', title: 'Your goal dashboard', lead: 'History, progress and a summary of everything you\'ve logged in Apply.',
    stTotal: 'Goals', stActive: 'In progress', stDone: 'Completed', stLogs: 'Activity',
    history: 'Goal history', clearAll: 'Clear all', filterAria: 'Filter by stage', all: 'All',
    backup: 'Backup & sync', lastSync: 'Last synced to Sheet', lastLocal: 'Last local save', lastExport: 'Last backup file',
    overall: 'Overall progress', avg: 'Average progress',
    ringSub: { one: '1 goal tracked across all 4 stages.', other: '{n} goals tracked across all 4 stages.' }, ringNone: 'Save your first goal in Apply to start tracking.',
    week: 'This week', weekTotal: { one: '1 action', other: '{n} actions' }, activity: 'Activity log', entries: { one: '1 entry', other: '{n} entries' },
    noActivity: 'No activity yet — save a goal to start your log.',
    emptyTitle: 'No goals yet', emptyText: 'Head to Apply, create a goal and save Stage 1 — it will show up here.', emptyBtn: 'Go to Apply',
    emptyFilterTitle: 'No goals in this stage', emptyFilterText: 'Try another filter above.',
    started: 'Started {date}', updated: 'updated {when}', steps: '{done}/{total} steps', rewards: { one: '1 reward claimed', other: '{n} rewards claimed' },
    details: 'Details', hide: 'Hide', continue: 'Continue', delete: 'Delete',
    dSelfTalk: 'Self-talk', dBenefits: 'Benefits', dCosts: 'Costs', dLaunch: 'Launch', dReward: 'Overall reward',
    dSteps: 'Steps & execution', dNoSteps: 'No steps recorded.', dLogs: 'Recent daily logs', dNotes: 'Maintenance notes', claimedTag: '(claimed)'
  },

  /* ---------------- ACTIVITY LOG ---------------- */
  log: {
    created: 'Started a new goal: "{goal}"',
    savedDecision: 'Saved Decision Stage — "{goal}"',
    savedPrep: 'Saved Preparation, Action unlocked — "{goal}"',
    savedAction: 'Logged today\'s progress — "{goal}"',
    savedCompletion: 'Saved maintenance notes — "{goal}"',
    completedGoal: 'Marked "{goal}" as completed',
    stepDone: 'Completed step "{step}" — {goal}',
    stepUndo: 'Reopened step "{step}" — {goal}',
    reward: 'Claimed reward "{reward}" — {goal}',
    deleted: 'Deleted goal "{goal}"',
    imported: { one: 'Restored 1 goal from a backup file', other: 'Restored {n} goals from a backup file' }
  },

  /* ---------------- TOASTS ---------------- */
  toast: {
    needGoalName: 'Please enter a goal name first',
    created: '"{goal}" created — start with the Decision Stage',
    savedDecision: 'Decision saved — Preparation unlocked',
    savedPrep: 'Preparation saved — Action & Completion unlocked',
    savedAction: 'Today\'s progress saved',
    savedCompletion: 'Maintenance notes saved',
    goalCompleted: 'Goal marked as completed — well done!',
    maxSteps: 'You can plan up to 6 steps per goal',
    needOneStep: 'Add at least one step before saving',
    stepDone: 'Step done — claim your reward!',
    stepUndo: 'Step reopened',
    rewardClaimed: 'Reward claimed: {reward}',
    completeFirst: 'Finish the step first',
    switched: 'Switched to "{goal}"',
    loaded: 'Loaded "{goal}" — continue from {stage}',
    deleted: 'Goal deleted',
    cleared: 'All data cleared',
    locked2: 'Save Stage 1 first to unlock Preparation',
    locked34: 'Save Stage 1 and 2 first to unlock this stage',
    copied: 'Script copied',
    copyFail: 'Couldn\'t copy automatically — select and copy the code manually',
    exported: 'Backup file downloaded',
    imported: { one: 'Restored 1 goal', other: 'Restored {n} goals' },
    badFile: 'That file isn\'t a valid backup',
    pushed: 'Pushed to Google Sheet',
    pulled: { one: 'Loaded 1 goal from the Sheet', other: 'Loaded {n} goals from the Sheet' },
    merged: { one: 'Synced — 1 goal up to date', other: 'Synced — {n} goals up to date' },
    syncFail: 'Sync failed — check the sync log',
    syncBusy: 'A sync is already running…',
    setupFirst: 'Set up Google Sheets sync first',
    sheetEmpty: 'The Sheet has no data yet. Push first.',
    keptLocal: 'Kept this device\'s data',
    disconnected: 'Disconnected from Google Sheets',
    connected: 'Connected to Google Sheets',
    updateReady: 'A new version is ready',
    offline: 'You\'re offline — changes are saved on this device',
    online: 'Back online',
    themeDark: 'Dark mode on', themeLight: 'Light mode on',
    langChanged: 'Language: English',
    storageFull: 'Couldn\'t save — this device\'s storage is full. Download a backup and free up space.'
  },

  time: { justNow: 'just now', m: '{n} min ago', h: '{n} h ago', d: '{n} d ago', never: 'Never', today: 'Today', yesterday: 'Yesterday' },
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],

  /* ---------------- BOOK DETAIL SHEETS ----------------
     Block types: tags, p, h, ul, callout [title, text], quote [text, by], compare {...}, phrases [..] */
  modals: {
    'hyde': { tag: 'Core concept', title: 'Meet Hyde — your inner rebel', body: [
      ['tags', ['Foundation', 'Must understand']],
      ['p', 'Inside every person live two forces. <strong>Jekyll</strong> — the part of you that wants discipline, growth and productivity. <strong>Hyde</strong> — the inner child who resists structure, craves immediate pleasure, and subconsciously works against your goals.'],
      ['callout', 'Critical', 'Do NOT think of Hyde as your enemy. Fighting yourself wastes the energy you need for your goals. Instead, recruit Hyde as a cooperative partner through negotiation, compromise and rewards.'],
      ['h', 'How Hyde operates'],
      ['ul', ['Works <strong>subconsciously</strong> — you don\'t hear the debates Hyde wins', 'Uses negative self-talk that runs in the background like invisible music', 'Fights any form of authority — even when you are the authority', 'Believes structure means losing freedom, fun and creativity', 'Gets more aggressive the more important your goal is to you']],
      ['quote', 'A part of you does not want self-discipline. Know this every step of the way.'],
      ['h', 'What to do'],
      ['p', 'Give your Hyde a personal, friendly nickname — ideally your own childhood nickname. Address Hyde by name when you negotiate. This simple act makes the cooperation more real and more effective.']
    ] },
    'poisons': { tag: '5 poisons', title: 'Hyde\'s five favorite weapons', body: [
      ['tags', ['Must recognize', 'Daily watch']],
      ['p', 'These five tactics are how Hyde sabotages self-discipline. They feel like logical reasons to stop — but they\'re fraudulent, self-defeating forms of self-talk.'],
      ['h', 'Cynicism'], ['p', '"This won\'t work." "It\'s too simple." Hyde attacks the method so you never start. <strong>Antidote:</strong> "If I\'m already noticing my self-defeating patterns, the system is working."'],
      ['h', 'Negativism'], ['p', 'Hyde spotlights everything wrong in your life to kill motivation. <strong>Antidote:</strong> You choose your attitude. Choose consciously.'],
      ['h', 'Defeatism'], ['p', '"Maybe it works for others, but not me." <strong>Antidote:</strong> "Nothing is going to stop me. I profit from knowledge."'],
      ['h', 'Escapism'], ['p', 'Hyde finds "more important" things that need doing RIGHT NOW. <strong>Antidote:</strong> "Is this activity just Hyde pulling me from my path?"'],
      ['h', 'Delayism'], ['p', '"I\'ll do it later." Each delay adds a hurdle. <strong>Antidote:</strong> Is this delay working for me or against me?'],
      ['callout', 'Remember', 'All five poisons are forms of fraudulent self-talk. Counter each one consciously, out loud, every time you notice it.']
    ] },
    'selftalk': { tag: 'Tool #1', title: 'Action-oriented self-talk', body: [
      ['tags', ['Use daily', 'Most immediate tool']],
      ['p', 'Self-talk runs constantly — most of it subconsciously. Hyde wins debates you don\'t even know are happening. Action-oriented self-talk brings those debates into the open and wins them consciously.'],
      ['h', 'The 3 requirements: PSP'],
      ['callout', 'Positive · Specific · Present tense', 'Your subconscious mind only understands the present tense. Whatever you tell it in the present tense, it believes and works toward.'],
      ['h', 'Why "should" doesn\'t work'],
      ['p', 'When you say "I should work on this," your subconscious hears: "I am NOT working on this." Hyde, meanwhile, is using present-tense messages — and wins.'],
      ['h', 'How to do it'],
      ['ul', ['Use it consciously when you notice Hyde\'s tactics starting', 'Say it morning and night', 'Make it specific to your exact goal', 'Say it out loud when possible', 'Combine it with visualization for the biggest effect']],
      ['compare', { weakTitle: 'Weak', weak: ['I should exercise.', 'I\'ll try to eat better.', 'I need to stop putting things off.'], strongTitle: 'Strong', strong: ['I exercise at 6am daily.', 'I eat nutritious food now.', 'I begin tasks immediately.'] }]
    ] },
    'fear-failure': { tag: 'Day 1', title: 'Fear of failure', body: [
      ['tags', ['Most common block']],
      ['p', 'Fear of failure is Hyde\'s most reliable weapon. It uses your past failures — or even your imagination of future ones — to make you believe that trying is pointless or dangerous.'],
      ['h', 'How it shows up'],
      ['ul', ['"What if I try and fail — again?"', 'Procrastinating so you never have to face a real failure', 'Giving up at the first obstacle', 'Setting impossibly high bars so failure feels "expected"']],
      ['h', 'The truth'],
      ['p', 'Failure is information, not identity. Every failure holds data about what to adjust.'],
      ['callout', 'Exercise', 'Write down a past failure. Then write three things you learned from it.']
    ] },
    'fear-success': { tag: 'Day 2', title: 'Fear of success', body: [
      ['tags', ['Hidden block']],
      ['p', 'This one surprises people. Why would you fear getting what you want? Because success comes with change — and Hyde dreads change.'],
      ['h', 'What success might mean (that Hyde fears)'],
      ['ul', ['More responsibility and expectations from others', 'A changed identity — "I\'m not that kind of person"', 'Losing your current excuses for not trying', 'Envy or resentment from people around you', 'The pressure of having to keep up your success']],
      ['h', 'How to counter it'],
      ['p', 'Bring the subconscious fear into the light. Name it out loud. Hyde operates in the dark.']
    ] },
    'fear-rejection': { tag: 'Day 3', title: 'Fear of rejection', body: [
      ['tags', ['Social block']],
      ['p', 'Hyde uses your fear of what others think to keep you stuck. If you don\'t try, you can\'t be judged.'],
      ['h', 'Common signs'],
      ['ul', ['Keeping goals secret so no one sees if you fail', 'Needing approval before starting', 'Dropping goals when others are skeptical', 'Avoiding actions that might make you look foolish']],
      ['callout', 'Remember', 'The people most afraid of your success are the ones who remind you how big your goals are.']
    ] },
    'fear-mediocrity': { tag: 'Day 4', title: 'Fear of mediocrity', body: [
      ['tags', ['Ego-protection block']],
      ['p', 'Here\'s the paradox: the fear of being ordinary is exactly what keeps many people from taking action.'],
      ['h', 'How it sounds'],
      ['ul', ['"I\'m waiting until I\'m ready to do it properly."', '"I don\'t want to put out work that\'s below my standards."', '"If I can\'t do it well, why bother?"']],
      ['h', 'The truth'],
      ['p', 'Starting mediocre and improving is the only path to excellence. Every expert was once terrible.']
    ] },
    'fear-risks': { tag: 'Day 5', title: 'Fear of risks', body: [
      ['tags', ['Safety block']],
      ['p', 'Hyde inflates uncertainty and disaster scenarios to keep you in the comfortable, familiar zone.'],
      ['h', 'How Hyde magnifies risk'],
      ['ul', ['"What if everything goes wrong?"', 'Turning small uncertainties into disasters', 'Overestimating the chance of bad outcomes', 'Underestimating your ability to recover from setbacks']],
      ['h', 'Reframe'],
      ['p', 'Ask: "What\'s the realistic worst case? Could I live with it?" Usually, yes.']
    ] },
    'visualization': { tag: 'Power tool · Day 6', title: 'Visualization', body: [
      ['tags', ['Daily tool', '1 minute']],
      ['p', 'Your subconscious mind cannot fully tell the difference between a vividly imagined experience and a real one.'],
      ['h', 'How to do it'],
      ['ul', ['Set aside 1 minute — in the morning, before tasks, before sleep', 'Close your eyes and picture yourself <em>completing</em> your goal', 'Add sensory detail: what you see, hear and feel', 'Really feel the emotional payoff in your body', 'Use it often throughout the day']],
      ['callout', 'Key', 'Vary your visualizations. Using the same mental image over and over makes it go stale.']
    ] },
    'rewards': { tag: 'Power tool · Day 7', title: 'Reward systems', body: [
      ['tags', ['Hyde cooperation tool']],
      ['p', 'Rewards are how you recruit Hyde\'s active cooperation instead of passive resistance.'],
      ['h', 'The rules'],
      ['ul', ['Reward yourself <em>immediately</em> after completing each step', 'Match the reward size to the step size', 'Write the reward next to each step on your to-do list', '<strong>Always congratulate yourself first</strong>', 'Consider a bonus reward for completing everything']],
      ['callout', 'Why it works', 'The most motivating rewards come soon after the action. Distant rewards give Hyde too much time to object.'],
      ['h', 'In this app'],
      ['p', 'Go to Stage 3 (Action) — every step you planned in Stage 2 shows up there with its reward attached. Mark a step done and the Reward tracker lets you claim it right away. Finish every step and your overall reward unlocks.']
    ] },
    'vitaminds': { tag: 'Power tool · Day 8', title: 'Vitaminds', body: [
      ['tags', ['Environment tool']],
      ['p', 'Vitaminds are short motivational phrases written on paper and placed around your physical space.'],
      ['h', 'How to use them'],
      ['ul', ['Write 2–3 short, powerful phrases', 'Place them where you\'ll see them constantly', 'When you see one, relax for a minute and absorb the message', '<strong>Change them regularly</strong>']],
      ['phrases', ['"I am making progress every day."', '"A cinch by the inch, hard by the yard."', '"I begin tasks immediately."']]
    ] },
    'relaxation': { tag: 'Power tool · Day 9', title: 'Relaxation', body: [
      ['tags', ['1-minute tool', 'Before every step']],
      ['p', 'Just one minute of conscious relaxation before any task you resist quiets Hyde\'s noise and opens the door to action.'],
      ['h', 'How to do it'],
      ['ul', ['Stop what you\'re doing for exactly one minute', 'Breathe slowly and deeply', 'Consciously relax your muscles', 'Let the resistance surface — don\'t fight it, just observe it', 'Then begin the step']],
      ['callout', 'Before sleep and on waking', 'These are the two most powerful times to combine relaxation with visualization and self-talk.']
    ] },
    'goalsheet': { tag: 'Power tool · Day 10', title: 'Goal sheet', body: [
      ['tags', ['Planning tool', 'Hyde disarmer']],
      ['p', 'A goal sheet is a written breakdown of your goal into small, dateable, concrete action steps.'],
      ['h', 'What it includes'],
      ['ul', ['Your goal, stated clearly at the top', 'Each step broken into the smallest possible action', 'Estimated time for each step', 'A reward next to each step', 'Target dates for each step']],
      ['h', 'Why small steps matter'],
      ['p', 'Hyde\'s power comes from making your goal feel impossibly large. A goal sheet shows that every big accomplishment is just many small steps.'],
      ['callout', 'Rule', 'If the same step stays on your to-do list for more than 5 days, it\'s too big. Break it into smaller pieces.'],
      ['h', 'In this app'],
      ['p', 'This is exactly what the "Break your goal into small steps" builder in Stage 2 does. Once saved, it carries into Stage 3 as your real execution checklist.']
    ] },
    'stage-decision': { tag: 'Stage 1', title: 'The Decision Stage', body: [
      ['tags', ['Build the foundation first', 'Don\'t skip']],
      ['p', 'The Decision Stage is where you choose your goal and <em>make that choice solid</em>.'],
      ['h', 'The two-sided coin exercise'],
      ['p', 'Every goal has two sides: what you gain AND what you give up.'],
      ['ul', ['Write your goal at the top of a page', 'Left side: list all the benefits and positive outcomes', 'Right side: list everything you\'ll need to give up']],
      ['callout', 'Hyde\'s trick here', 'Hyde uses "all or nothing" thinking to make the cost look bigger than it is.']
    ] },
    'stage-prep': { tag: 'Stage 2', title: 'The Preparation Stage', body: [
      ['tags', ['Before any action', '10 minutes daily']],
      ['quote', 'Everybody wants to win. Not everybody wants to prepare to win.'],
      ['h', 'The 6-step daily plan'],
      ['ul', ['<strong>1.</strong> Choose your goal', '<strong>2.</strong> Set a specific launch date', '<strong>3.</strong> Write a to-do list with small steps', '<strong>4.</strong> Write a reward next to each step', '<strong>5.</strong> Cross off each step when complete', '<strong>6.</strong> Review your progress at the end of the day']],
      ['callout', 'Required', 'Use visualization, Vitaminds and self-talk daily during Preparation — before Action begins.']
    ] },
    'stage-action': { tag: 'Stage 3', title: 'The Action Stage', body: [
      ['tags', ['Execute', 'Use your tools']],
      ['p', 'Welcome to Action. You should have completed the Decision and Preparation Stages before arriving here.'],
      ['h', 'The action loop'],
      ['ul', ['Use your daily to-do list with small steps', 'Do 1 minute of relaxation before each step', 'Cross off each completed step', 'Reward yourself for every completed step', 'Do an end-of-day review']],
      ['callout', 'Important', 'If you slip up, do NOT beat yourself up. Self put-downs are one of Hyde\'s tricks.']
    ] },
    'stage-completion': { tag: 'Stage 4', title: 'Completion & Maintenance', body: [
      ['tags', ['Most vulnerable stage', 'Awareness · Attitude · Action']],
      ['p', 'You\'ve done great work. This is the most dangerous moment — Hyde now uses your success against you.'],
      ['h', 'The 3 A\'s: Awareness · Attitude · Action'],
      ['p', '<strong>Awareness:</strong> Stay alert. Don\'t let Hyde rationalize slacking off.'],
      ['p', '<strong>Attitude:</strong> Use self-talk, visualization and Vitaminds to keep your momentum.'],
      ['p', '<strong>Action:</strong> Watch your daily plan. Are you doing things, or just thinking about doing them?'],
      ['callout', 'If you\'re struggling here', 'It almost always means not enough effort went into Decision and Preparation. Go back and do that work more thoroughly.']
    ] }
  }
};
