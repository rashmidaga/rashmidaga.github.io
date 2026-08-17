// ---------------------------------------------------------------
// ALL editable text and links for the site live in this one file.
// Change anything here, save, and the site updates.
// ---------------------------------------------------------------

export const links = {
  email: 'rashmidaga1397@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rashmi-daga-/',
  instagram: 'https://www.instagram.com/rashmi__daga/',
  substack: 'https://rashmidaga1.substack.com',
  resume: '/Rashmi_Daga_PM.pdf', // clicking "Hi, I'm Rashmi" downloads this
}

// Contact section social tiles. Avatar images are optional: drop files in
// /public/social/ (e.g. linkedin.jpg) and set `img` to '/social/linkedin.jpg'.
export const socials = [
  { id: 'email', label: 'Email', handle: 'rashmidaga1397@gmail.com', url: 'mailto:rashmidaga1397@gmail.com', img: null },
  { id: 'linkedin', label: 'LinkedIn', handle: 'rashmi-daga-', url: 'https://www.linkedin.com/in/rashmi-daga-/', img: null },
  { id: 'instagram', label: 'Instagram', handle: '@rashmi__daga', url: 'https://www.instagram.com/rashmi__daga/', img: null },
  { id: 'substack', label: 'Substack', handle: 'rashmidaga1', url: 'https://rashmidaga1.substack.com', img: null },
]

export const hero = {
  greeting: "Hi, I'm Rashmi.", // clicking this downloads the resume
  greetingHint: 'click for resume',
  // Words wrapped in *asterisks* render in italic serif accent.
  headline: 'Analyst brain, *builder hands.*',
  intro: 'Four years turning data into decisions. Now I ship the product too. Two of them are live below.',
  primaryCta: "Let's talk",
  secondaryCta: "See what I've shipped",
  deckHint: 'click to pause on a card',
}

export const marquee = [
  'SQL', 'Python', 'Power BI', 'Tableau', 'Figma', 'Jira', 'LangChain',
  'User research', 'PRDs', 'A/B testing', 'Competitive analysis',
  'Root-cause analysis', 'Workflow automation',
]

// -------------------- SHIPPED (full-screen scenes, crossfade on scroll) ----
// Each scene: themed full-bleed background matching the real app, title first,
// then the explanation fades in a beat later, then the demo button.
export const shipped = {
  eyebrow: 'Things I have shipped',
  scenes: [
    {
      scene: 'doseguide',
      title: 'DoseGuide',
      tag: 'Live · Healthcare',
      what: 'Medication management for older adults and their caregivers. Dose tracking, refill alerts, and remote check-ins, built for both sides of caregiving.',
      demoUrl: 'https://rashmidaga.github.io/doseguide/',
    },
    {
      scene: 'ballast',
      title: 'Ballast',
      tag: 'Live · Fintech',
      what: 'An AI investment portfolio analyzer. See what you own, understand your risk, and rebalance with intent, explained in plain language.',
      demoUrl: 'https://rashmidaga.github.io/ballast/',
    },
  ],
}

// -------------------- WORK (horizontal timeline, newest first) ----------
// `context` = the one-liner about industry/client. `metrics` = chips only.
export const work = {
  eyebrow: 'Work',
  heading: 'The timeline',
  sub: 'Now, rewinding to the start. Scroll sideways.',
  entries: [
    {
      year: '2026',
      period: 'Mar ’26 – Jun ’26',
      org: 'Uncharted Coffee',
      role: 'Product Analyst · Boston',
      context: 'Early-stage specialty coffee brand building its B2B sales motion.',
      metrics: ['7% reply rate tracked live', '37 new opportunities', '10+ competitor teardown'],
    },
    {
      year: '2024',
      period: 'Nov ’24 – Dec ’25',
      org: 'Global Experience Office, Northeastern',
      role: 'Business Analyst · Boston',
      context: 'Study-abroad operations across 7 programs, reporting straight to leadership.',
      metrics: ['-75% ad hoc data requests', '7 programs, 1 Tableau product', 'survey response 15% → 58%'],
    },
    {
      year: '2023',
      period: 'Sep ’23 – Dec ’25',
      org: 'Northeastern University',
      role: 'MS, Data Analytics Engineering · Boston',
      context: 'Advanced Product Management, Applied Generative AI, Digital Product Design.',
      metrics: ['3 products built'],
    },
    {
      year: '2022',
      period: 'Jan ’22 – Jul ’23',
      org: 'Atos',
      role: 'Associate Consultant · Mumbai',
      context: 'Same client, bigger room: dashboards and governance for client leadership.',
      metrics: ['-18% incident response time', '6 Power BI dashboards shipped', '-30% administrative exceptions'],
    },
    {
      year: '2019',
      period: 'Dec ’19 – Jan ’22',
      org: 'Atos',
      role: 'Technical Business Analyst · Mumbai',
      context: 'Enterprise IT services for a Fortune 500 pharmaceutical client.',
      metrics: ['-75% daily ticket volume', '6,000+ records analyzed monthly', '5 failure patterns found', '30+ SOPs shipped'],
      award: 'Silver Accolade, process improvement plan, for going the extra mile',
    },
    {
      year: '2015',
      period: 'Jul ’15 – Jul ’19',
      org: 'SNDT University, Mumbai',
      role: 'BTech, Electronics & Telecommunications',
      context: 'Where the engineering habits come from.',
      metrics: [],
    },
  ],
}

// -------------------- PORTFOLIO (flip cards, 3 groups) --------------------
// Front of card: name + tag. Back: what was achieved + links.
export const portfolio = {
  eyebrow: 'Portfolio',
  heading: 'Pick a card',
  sub: 'Projects, teardowns, and ideations. Hover or tap to flip.',
  // `theme` styles the card FRONT to match the real product:
  // 'doseguide' (paper + evergreen), 'ballast' (dark + gold),
  // 'teardown' (graphite), 'blueprint' (ideation grid).
  groups: [
    {
      label: 'Projects',
      items: [
        {
          title: 'DoseGuide',
          tag: 'Healthcare · shipped',
          theme: 'doseguide',
          achieved: 'Found that older adults on multiple medications lack caregiver visibility. Wrote the PRD, shipped a dual-sided MVP: dose tracking, refill alerts, remote caregiver notifications.',
          metric: 'Live now',
          demoUrl: 'https://rashmidaga.github.io/doseguide/',
        },
        {
          title: 'Ballast',
          tag: 'Fintech · shipped',
          theme: 'ballast',
          achieved: 'Owned product definition for an AI portfolio analyzer that turns quantitative signals into plain-language guidance.',
          metric: '+40% decision confidence',
          demoUrl: 'https://rashmidaga.github.io/ballast/',
        },
      ],
    },
    {
      label: 'Feature ideations',
      items: [
        {
          title: 'Smart Parking',
          tag: 'Google Maps extension',
          theme: 'blueprint',
          featured: true, // renders as the wide hero card in its row
          achieved: 'Zero-to-one discovery: user interviews to prioritized PRD to outcome-based roadmap, with KPIs defined and an MVP validated at -75% search time.',
          metric: '-75% search time',
          soon: 'Demo screens coming soon',
        },
      ],
    },
    {
      label: 'Product teardowns',
      items: [
        {
          title: '5 robo-advisors',
          tag: 'Fintech · teardown',
          theme: 'teardown',
          achieved: 'Structured teardown of five robo-advisors: where they win, where they lose users, and the explanation gap that became Ballast.',
          metric: 'Became Ballast',
          soon: 'Write-up coming soon',
        },
        {
          title: '10+ coffee players',
          tag: 'B2B · teardown',
          theme: 'teardown',
          achieved: 'Mapped partner personas and positioning gaps across 10+ specialty coffee players into a prioritized outreach strategy that shaped the B2B sales motion.',
          metric: '37 opportunities sourced',
          soon: 'Write-up coming soon',
        },
      ],
    },
  ],
}

// -------------------- RECOMMENDATIONS --------------------
export const recommendations = {
  eyebrow: 'Stakeholder feedback · unedited',
  heading: 'The receipts',
  sub: 'Every PM claims collaboration and data instincts. Mine come with signatures.',
  items: [
    {
      quote: 'Sharp data instincts, systems-level thinking, and a proactive, solutions-first mindset.',
      who: 'Jon Hibbard',
      org: 'Assistant Director, Northeastern · managed Rashmi',
    },
    {
      quote: 'What truly sets her apart is her dedication to teaching those around her.',
      who: 'Madeleine Siegal',
      org: 'Worked with Rashmi on the same team',
    },
    {
      quote: 'Can develop and execute a project with professional and limited oversight.',
      who: 'Molly McMahon',
      org: 'Managed Rashmi directly, Northeastern',
    },
  ],
}

export const contact = {
  eyebrow: 'One more thing',
  heading: 'Working on something *interesting?*',
  line: 'Type a line, it opens straight in your email. I answer.',
  placeholder: 'Write me a line…',
  button: 'Open in email',
  subject: 'Hello from your website',
}

// -------------------- PLAY --------------------
export const play = {
  heading: 'Play',
  sub: 'Not everything needs a business case.',

  reading: {
    eyebrow: 'First, a reader',
    heading: 'The library',
    blurb: 'Everything I have read and everything queued up next. Click a book to open its cover.',
    // Add or remove books freely. `note` is the line that pops up on hover.
    // Spine colour and size are chosen automatically from the title.
    shelves: [
      {
        label: 'Read',
        books: [
          { title: 'Thinking, Fast and Slow', note: 'The one I quote too much.' },
          { title: 'Inspired', note: 'Made me want the PM job out loud.' },
          // `short` is what fits on the spine; the pop-up shows the full title
          { title: 'The Design of Everyday Things', short: 'Everyday Things', note: 'Doors are products. Everything is.' },
          { title: 'Educated', note: 'Read in two sittings.' },
          { title: 'Man’s Search for Meaning', note: 'Reread yearly.' },
          { title: 'Atomic Habits', note: 'The one that actually stuck.' },
          { title: 'Sapiens', note: 'Zoomed me all the way out.' },
          { title: 'The Alchemist', note: 'Read it young, reread it differently.' },
          { title: 'Hooked', note: 'Explains half my screen time.' },
          { title: 'Lean In', note: 'Argued with it and learned from it.' },
          { title: 'Normal People', note: 'Finished it in one sitting, quietly.' },
          { title: 'The Kite Runner', note: 'Still think about the last page.' },
        ],
      },
      {
        label: 'To read',
        ghost: true, // shows the "recommend one" slot
        books: [
          { title: 'Continuous Discovery Habits', short: 'Discovery Habits', note: 'Everyone keeps assigning me this.' },
          { title: 'The Mom Test', note: 'Before my next user interview.' },
          { title: 'Shoe Dog', note: 'Saved for a long flight.' },
          { title: 'Range', note: 'For the generalist agenda.' },
          { title: 'Escaping the Build Trap', note: 'Next on the product pile.' },
          { title: 'Radical Candor', note: 'Recommended by three managers.' },
          { title: 'Never Split the Difference', short: 'Never Split', note: 'For the negotiating I avoid.' },
          { title: 'Tomorrow and Tomorrow', note: 'Told it is about making things.' },
        ],
      },
    ],
    swap: {
      hint: 'Recommend me a book, borrow one back.',
      subject: 'Book swap',
      body: 'Hi Rashmi! You should read: ',
    },
  },

  travelling: {
    eyebrow: 'Next, a traveller',
    heading: 'Postcards',
    blurb: 'Everywhere I have been, one card at a time. Click any of them to open it.',
    cards: [
      { id: 'mumbai', label: 'Mumbai', art: 'mumbai', photos: [] },
      { id: 'boston', label: 'Boston', art: 'boston', photos: [] },
      { id: 'amsterdam', label: 'Amsterdam', art: 'amsterdam', photos: [] },
      { id: 'vienna', label: 'Vienna', art: 'vienna', photos: [] },
    ],
  },

  sideQuests: {
    eyebrow: 'And then?',
    heading: 'Side quests',
    blurb: 'The non-work backlog, pinned where I can see it. Got a quest for me?',
    quests: [
      // note: flag emoji do not render on Windows, so this uses a croissant
      { emoji: '🥐', text: 'Learn French properly. So far I can say allons-y with total confidence and understand nothing that comes after.', status: 'allons-y' },
      { emoji: '📈', text: 'Learn to actually invest. Not vibes, not a savings account quietly losing to inflation.', status: 'reading up' },
      { emoji: '📣', text: 'Be less shy on the internet. Bring people along while it happens instead of posting once it is safely over.', status: 'working on it' },
      { emoji: '✍️', text: 'Put the inner monologue somewhere other than my head. That is what the Substack is for.', status: 'read it', link: 'substack' },
      { emoji: '✉️', text: 'Send real letters. Stamps, bad handwriting, and the wait that makes it worth it.', status: 'ongoing' },
      { emoji: '🚗', text: 'Learn to drive, so the road trip stops being a group chat fantasy.', status: 'overdue' },
      { emoji: '🎤', text: 'Do an open mic. I know I am funny. The world remains unpolled.', status: 'scared' },
    ],
    scribbles: ['do it scared', 'ship > perfect', 'ask the dumb question', 'allons-y'],
    submit: {
      label: 'Send me a side quest. If it’s good, it gets pinned.',
      subject: 'A side quest for you',
      body: 'Rashmi, you should: ',
    },
  },

  writing: {
    eyebrow: 'Last, a writer',
    heading: 'Writing',
    blurb: 'Essays and field notes, on Substack.',
    cta: 'Read on Substack ↗',
  },
}

// -------------------- ABOUT --------------------
export const about = {
  heading: 'About',
  intro: 'The short version of how I got here.',
  story: [
    {
      art: 'city',
      place: 'Mumbai',
      title: 'Where it started',
      text: 'I grew up in Mumbai and started my career there as a business analyst, learning that good questions beat fast answers.',
    },
    {
      art: 'travel',
      place: 'The move',
      title: 'Crossing an ocean',
      text: 'I moved to Boston for a master’s in data analytics engineering. New country, new field, a lot of firsts done scared.',
    },
    {
      art: 'book',
      place: 'The turn',
      title: 'Falling for product',
      text: 'Somewhere between dashboards and user calls I realized I cared most about deciding what to build, not just measuring it.',
    },
    {
      art: 'coffee',
      place: 'Now',
      title: 'Making it official',
      text: 'Now I build products end to end, and spend my off-hours at the pool, on a trail, or planning the next trip.',
    },
  ],
  contact: {
    eyebrow: 'Say hello',
    heading: 'Let’s talk',
    emailLabel: 'Email me',
    placeholder: 'Write me a line…',
    button: 'Open in email',
    subject: 'Hello from your website',
    linkedinLabel: 'Find me on LinkedIn',
  },
}
