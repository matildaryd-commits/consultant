// All copy and published work for matildarydow.com lives in this file.
// To add an article, talk, podcast or media appearance: add one object to
// `entries` below. Entries show in the order they appear here, one list per
// subject area, so put the most interesting first. An area with no entries
// is hidden.
//
// Links in text use [label](url).

export const site = {
  name: 'Matilda Rydow',
  url: 'https://www.matildarydow.com',
  title: 'Matilda Rydow',
  description:
    'CCO (fractional) at Odyssey, formerly CEO in Stockholm and Group COO at Precis. Podcasts, talks and writing on marketing, measurement and trotting.',
  location: 'Stockholm, Sweden',
  linkedin: 'https://www.linkedin.com/in/matilda-rydow-13057161/',
  // Add an address here to show "Email" in the footer. Left empty, it is hidden.
  email: '',
  portrait: {
    src: '/matilda-portrait.jpg',
    srcMobile: '/matilda-portrait-mobile.jpg',
    width: 726,
    height: 754,
    alt: 'Portrait of Matilda Rydow',
  },
}

export const intro = {
  paragraphs: [
    "I work as CCO (fractional) at [Odyssey](https://odysseysignal.com/), a brand intelligence company where I'm also an investor.",
    "Before Odyssey, I spent several years at [Precis](https://www.precisdigital.com/), one of Europe's largest marketing agencies, where I was CEO in Stockholm and Group COO. During my time there, I founded [Alvie](https://www.alvie.io/), a marketing intelligence platform developed within Precis.",
    'I also co-founded [Wilgot.ai](https://www.wilgot.ai/), a company in agentic commerce. Earlier in my career, I led digital transformation and martech at Ving/Thomas Cook.',
    "I've spent most of my career building and scaling businesses in marketing, data and technology. Along the way I've become quite nerdy about martech, media measurement and brand tracking. I'm just as interested in the organisational side, like how marketing teams should be set up and work when AI becomes part of the team.",
    "On a personal note, I'm an ex-footballer and a trotting enthusiast. I've followed the sport since I was a child, and today I'm also an owner and write columns about the business of racing and where it's heading.",
  ],
}

// The subject areas, in page order. `text` is optional.
export const categories = [
  { id: 'business', title: 'Business & technology' },
  { id: 'racing', title: 'Trotting' },
]

// Fields
//   title         Title as published (keep Swedish titles in Swedish)
//   category      'Business & technology' | 'Trotting'
//   type          'Writing' | 'Research' | 'Speaking' | 'Podcast' | 'Media'
//   publisher     Publication, organiser or podcast name
//   label         Optional. Shown between publisher and date
//   date          'YYYY', 'YYYY-MM' or 'YYYY-MM-DD' (kept for reference, not shown)
//   url           Link to the work. Without a url the entry shows as plain text
//   image         Optional thumbnail. Without one, the row shows a plain
//                 tile with the publisher name
//   video         Optional link to a recording
//   presentation  Optional link to slides
//   showDetails   Set to false to show the title link only, without
//                 publisher and label
export const entries = [
  // Business & technology
  {
    title: 'Ny marketing operating model när AI kliver in i marknadsteamet',
    category: 'Business & technology',
    type: 'Podcast',
    publisher: 'Digital Marknadsföring med Tony Hammarlund',
    label: "Sweden's largest marketing podcast",
    date: '2026-09',
    url: 'https://tonyhammarlund.io/matilda-rydow-163/',
    image: '/tony-hammarlund-podcast.webp',
  },
  {
    title: 'Så lyckas ni med datadriven marknadsföring',
    category: 'Business & technology',
    type: 'Podcast',
    publisher: 'Marknadsföring som säljer med Erik Modig',
    date: '2022-10',
    url: 'https://www.youtube.com/watch?v=h7Wz8NOryvI',
    image: 'https://img.youtube.com/vi/h7Wz8NOryvI/mqdefault.jpg',
  },
  {
    title: 'Taking the next step Performance Marketing',
    category: 'Business & technology',
    type: 'Speaking',
    publisher: 'Think with Google',
    label: 'Transform on-air',
    date: '2020-03',
    url: 'https://www.youtube.com/watch?v=Lswcvjw7Db4',
    image: 'https://img.youtube.com/vi/Lswcvjw7Db4/mqdefault.jpg',
  },
  {
    title: '99 kvinnor som tar marknadsföring och tech till nästa nivå',
    category: 'Business & technology',
    type: 'Media',
    publisher: 'Resumé',
    date: '2025-01',
    url: 'https://www.resume.se/marknadsforing/tech/99-kvinnor-som-tar-marknadsforing-och-tech-till-nasta-niva/',
    image: '/resume-logo.png',
  },
  {
    title: 'Brand measurement in 2027: a role-by-role guide to brand tracking, AI visibility and social listening',
    category: 'Business & technology',
    type: 'Writing',
    publisher: 'Odyssey',
    date: '2026-11-18',
    url: 'https://odysseysignal.com/insights/perspectives/brand-tracking-best-practices-2027',
    image: 'https://cdn.sanity.io/images/l0sriie4/production/b4d2eb718aad0de533e7d9bbea87e42c43745779-3840x2560.jpg?w=320&h=180&fit=crop&auto=format',
    showDetails: false,
  },
  {
    title: 'Brand and media measurement still sit in silos',
    category: 'Business & technology',
    type: 'Writing',
    publisher: 'Odyssey',
    date: '2026-10-08',
    url: 'https://odysseysignal.com/insights/perspectives/brand-and-media-measurement-silos',
    image: 'https://cdn.sanity.io/images/l0sriie4/production/1d2150dde9c3038c42288626e8e8cb6fff790b6b-2400x1800.png?w=320&h=180&fit=crop&auto=format',
    showDetails: false,
  },
  {
    title: 'Why your main goal should not be to build a unified customer journey',
    category: 'Business & technology',
    type: 'Writing',
    publisher: 'Precis Digital',
    date: '2020-06',
    url: 'https://www.precis.com/blog/why-your-main-goal-should-not-be-to-build-a-unified-customer-journey-part-1',
    image: 'https://cdn.prod.website-files.com/67efbf3a632af9fc17eea637/680b6f7e8c5b79c60a54bae2_PD-blog-series_1-CONTENT_1.jpeg',
    showDetails: false,
  },

  // Trotting
  {
    title: 'Tänk om travet redan har det som andra branscher letar efter?',
    category: 'Trotting',
    type: 'Speaking',
    publisher: 'Travtränarnas Riksförbund',
    label: 'Nov 26',
    date: '2026-11',
    url: 'https://www.youtube.com/watch?v=FuGZYtuZT2g',
    image: 'https://img.youtube.com/vi/FuGZYtuZT2g/mqdefault.jpg',
  },
  {
    title: 'Travsporten har hittat pengarna – nu gäller det bara att hitta ägarna',
    category: 'Trotting',
    type: 'Writing',
    publisher: 'Travronden',
    date: '2026-10',
    url: 'https://www.travronden.se/asikter/insandare/travsporten-har-hittat-pengarna-nu-galler-det-bara-att-hitta-agarna',
    image: '/travronden-pengarna.jpg',
  },
  {
    title: 'ST:s nya hästägarportal blottar travets verkliga problem',
    category: 'Trotting',
    type: 'Writing',
    publisher: 'Travronden',
    date: '2026-05-28',
    url: 'https://www.travronden.se/asikter/debatt/sts-nya-hastagarportal-blottar-travets-verkliga-problem',
    image: '/travronden-hastagarportal.jpg',
  },
]
