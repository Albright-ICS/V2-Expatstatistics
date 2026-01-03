// EDIT HERE: All site copy and data live in this file.
import { SiteContent } from '../types/content';

export const siteContent: SiteContent = {
  hero: {
    title: 'International-School Families in Singapore',
    subtitle: 'Context for Consumer Patterns',
    intro:
      'A laptop-first learning site that pairs grounded statistics with inquiry prompts so students can reason about international school communities and consumer signals without over-claiming.',
    highlights: [
      'Every stat has a year and a source-backed citation.',
      'Compare school models, income signals, and survey perceptions.',
      'Teacher studio lets you tailor profile narratives for your class.'
    ]
  },
  populationContext: {
    stats: [
      {
        label: 'Non-resident population',
        value: '1.86M',
        year: 'End-June 2024',
        sourceId: 'singstat-population-2024',
        note: 'Non-resident includes many categories; not synonymous with wealthy expats.'
      },
      {
        label: 'Resident population',
        value: '4.18M',
        year: 'End-June 2024',
        sourceId: 'singstat-population-2024'
      }
    ],
    note: 'The non-resident figure spans work passes, dependants, and other permits—use carefully when discussing “expats.”'
  },
  participation: {
    description:
      'MOE notes that less than 0.5% of Singaporean students are in international schools, and Singapore citizens of Primary 1 age and above generally need a waiver to attend Foreign System Schools.',
    stats: [
      {
        label: 'Singaporean students in international schools',
        value: '<0.5%',
        year: '2021 reply',
        sourceId: 'moe-parliament-2021'
      }
    ]
  },
  icsProfile: {
    enrollment: [
      {
        label: 'ICS enrollment',
        value: '354 students',
        year: '2020–2021',
        sourceId: 'ics-annual-2021'
      },
      {
        label: 'Nationalities represented',
        value: '28 nationalities',
        year: '2020–2021',
        sourceId: 'ics-annual-2021'
      }
    ],
    nationalities: [
      {
        country: 'USA',
        share: '24.0%',
        sourceId: 'ics-annual-2021'
      },
      {
        country: 'South Korea',
        share: '20.9%',
        sourceId: 'ics-annual-2021'
      },
      {
        country: 'Singapore',
        share: '5.7%',
        sourceId: 'ics-annual-2021'
      }
    ],
    callout:
      'What this suggests: ICS draws heavily from U.S. and Korean families. What it does NOT prove: that nationality automatically predicts spending preferences.'
  },
  contrastModels: {
    schools: [
      {
        name: 'SJI International (High School)',
        mix: '55.5% Singaporeans; 44.5% from 30 other nationalities',
        sourceId: 'sji-profile-2021'
      },
      {
        name: 'ACS (International)',
        mix: '50% Singaporean; remainder from ~30 countries',
        sourceId: 'acs-profile'
      }
    ],
    framing:
      'Different school models blend local and international reference points; they can shape consumer comparisons but do not fix behavior.'
  },
  fees: {
    tuition: [
      {
        label: 'ICS Elementary tuition',
        value: 'S$33,824',
        year: 'TBD',
        sourceId: 'ics-tuition'
      },
      {
        label: 'ICS Middle School tuition',
        value: 'S$38,539',
        year: 'TBD',
        sourceId: 'ics-tuition'
      },
      {
        label: 'ICS High School tuition',
        value: 'S$43,133',
        year: 'TBD',
        sourceId: 'ics-tuition'
      },
      {
        label: 'UWCSEA G11–12 tuition',
        value: 'S$46,824',
        year: 'TBD',
        sourceId: 'uwcsea-fees'
      },
      {
        label: 'UWCSEA development levy',
        value: 'TBD',
        year: 'TBD',
        sourceId: 'uwcsea-fees'
      }, // TODO: Fill from source manually
      {
        label: 'Tanglin Trust Year 7–9 tuition',
        value: 'S$51,375',
        year: 'TBD',
        sourceId: 'tanglin-fees-2025'
      },
      {
        label: 'Tanglin Trust Sixth Form tuition',
        value: 'S$55,734',
        year: 'TBD',
        sourceId: 'tanglin-fees-2025'
      }
    ], // TODO: Fill tuition years from source manually
    benchmark: {
      label: 'Median monthly household income from work',
      value: 'S$11,297',
      year: '2024',
      sourceId: 'singstat-press-2025',
      note: 'Using annualized median as a benchmark helps frame scale, not affordability certainty.'
    },
    note: 'Income signals can hint at purchasing power but need context like scholarships, employer subsidies, or savings rates.'
  },
  perceptions: {
    surveyStats: [
      {
        label: 'Negative about housing affordability',
        value: '80%',
        year: '2024 survey',
        sourceId: 'internations-2024'
      },
      {
        label: 'Negative about general cost of living',
        value: '75%',
        year: '2024 survey',
        sourceId: 'internations-2024'
      },
      {
        label: 'Disposable income about enough or more than enough',
        value: '70%',
        year: '2024 survey',
        sourceId: 'internations-2024'
      },
      {
        label: 'Satisfied with financial situation',
        value: '50%',
        year: '2024 survey',
        sourceId: 'internations-2024'
      }
    ],
    framing:
      'These are perceptions from one survey. Treat them as signals, not proofs, about expat cost pressures.'
  },
  glossary: [
    {
      term: 'Resident / Non-resident',
      definition:
        'Population categories that affect access, benefits, and school options.'
    },
    {
      term: 'Proxy',
      definition: 'A stand-in measure used when direct data is unavailable.'
    },
    {
      term: 'Benchmark',
      definition: 'A comparison point (e.g., median income) to judge scale.'
    },
    {
      term: 'Sample bias',
      definition: 'When who responds to a survey shapes the results.'
    },
    {
      term: 'Median vs mean',
      definition:
        'Median marks the midpoint; mean sums and averages—each can tell a different story.'
    }
  ],
  inquiryQuestions: [
    'How might residency status influence which products feel “normal” to buy?',
    'Why could an international school waive policies matter for who is in the room?',
    'Which fees look high or low when placed next to the median income benchmark?',
    'How might employer benefits change the meaning of a tuition number?',
    'Which consumer pressures show up for a family balancing two school cultures?',
    'How could nationality mix affect brand familiarity in a classroom survey?',
    'Where might survey perceptions differ from your own experiences?',
    'What additional data would you need before making a claim about spending?',
    'How can two data points be true but still incomplete?',
    'Where could sample bias show up in the presented statistics?'
  ],
  writingPrompt:
    'Use two data points to make a careful claim—then add a caveat.',
  profiles: [
    {
      id: 'expat-majority',
      name: 'Expat-majority, multinational (ICS-like)',
      communitySnapshot:
        'Predominantly expatriate families with U.S. and East Asian anchors; English-speaking classrooms with many passports represented.',
      costBundle: [
        'Full international tuition with occasional employer subsidies',
        'Housing tied to global mobility packages',
        'Travel budgets for home-country visits'
      ],
      pressures: [
        'Comparing prices to home-country norms',
        'Balancing imported brands with local alternatives',
        'Maintaining mobility while managing Singapore costs'
      ],
      caveat: 'Assumes employer benefits; may overlook self-funded families.',
      hypotheses: [
        'Families may favor retailers offering familiar global brands.',
        'Subscription services with cross-border access could feel valuable.',
        'Community events may lean on international holiday calendars.'
      ],
      claimTemplate:
        'Based on the expat-majority mix and tuition levels, families might prioritize {dataPointA} and {dataPointB} when choosing services.',
      caveatTemplate:
        'This does not prove spending behavior because subsidies, personal preferences, and residency rules vary.'
    },
    {
      id: 'local-international-mix',
      name: 'Local-international mix (SJI/ACS(I)-like)',
      communitySnapshot:
        'Roughly half Singaporean and half multinational, with students referencing both local and international milestones.',
      costBundle: [
        'Mix of local housing norms and occasional expat rents',
        'School fees balanced with local community spending',
        'Transport split between public transit and car/taxi'
      ],
      pressures: [
        'Comparing offers to both local and international price anchors',
        'Seeking value for money on recurring costs',
        'Aligning social activities with multiple cultural calendars'
      ],
      caveat: 'Percentages do not reveal household income or aid structures.',
      hypotheses: [
        'Retailers that blend local deals with international options could resonate.',
        'Food and beverage choices may swing between local hawker favorites and imported comfort foods.',
        'Payment plans or loyalty programs could ease mixed budget expectations.'
      ],
      claimTemplate:
        'With a balanced local-international mix, families may weigh {dataPointA} alongside {dataPointB} before committing to purchases.',
      caveatTemplate:
        'However, the mix alone cannot predict behavior; aid, discounts, and personal tastes matter.'
    },
    {
      id: 'hybrid-reference',
      name: 'Hybrid / mixed reference points',
      communitySnapshot:
        'Students juggle multiple reference points—extended family in Singapore, prior schooling abroad, and online peer groups.',
      costBundle: [
        'Selective splurges on identity-linked items',
        'Shared devices and streaming services across borders',
        'Local tuition support combined with enrichment spending'
      ],
      pressures: [
        'Switching between currencies and mental price tags',
        'Negotiating which traditions to prioritize in spending',
        'Balancing savings goals with social belonging'
      ],
      caveat: 'Hybrid identities differ widely; no single pattern fits all.',
      hypotheses: [
        'Micro-communities may drive niche purchasing, like cultural snacks or festival outfits.',
        'Digital-first offers could matter for peers coordinating across countries.',
        'Cost-sharing and resale markets might appeal for flexibility.'
      ],
      claimTemplate:
        'Given hybrid reference points, families could interpret {dataPointA} and {dataPointB} differently depending on which community they emphasize.',
      caveatTemplate:
        'Still, these signals are not proofs; personal priorities and support systems shift choices.'
    }
  ],
  controlledDataPoints: [
    {
      id: 'tuition-scale',
      label: 'Tuition compared to median income benchmark',
      sourceId: 'singstat-press-2025'
    },
    {
      id: 'residency-mix',
      label: 'Resident vs non-resident population split',
      sourceId: 'singstat-population-2024'
    },
    {
      id: 'policy-waiver',
      label:
        'Waiver requirement for Singapore citizens in Foreign System Schools',
      sourceId: 'moe-parliament-2021'
    },
    {
      id: 'ics-nationality',
      label: 'ICS nationalities with U.S. and South Korea leading shares',
      sourceId: 'ics-annual-2021'
    },
    {
      id: 'survey-pressures',
      label: 'Surveyed concerns about cost of living and housing',
      sourceId: 'internations-2024'
    }
  ]
};
