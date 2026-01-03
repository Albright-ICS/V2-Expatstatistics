export interface Source {
  id: string;
  title: string;
  url: string;
  annotation: string;
}

export interface StatItem {
  label: string;
  value: string;
  year: string;
  sourceId: string;
  note?: string;
}

export interface NationalityShare {
  country: string;
  share: string;
  sourceId: string;
}

export interface SchoolProfile {
  id: string;
  name: string;
  communitySnapshot: string;
  costBundle: string[];
  pressures: string[];
  caveat: string;
  hypotheses: string[];
  claimTemplate: string;
  caveatTemplate: string;
}

export interface InquiryPrompt {
  title: string;
  description: string;
}

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    intro: string;
    highlights: string[];
  };
  populationContext: {
    stats: StatItem[];
    note: string;
  };
  participation: {
    description: string;
    stats: StatItem[];
  };
  icsProfile: {
    enrollment: StatItem[];
    nationalities: NationalityShare[];
    callout: string;
  };
  contrastModels: {
    schools: {
      name: string;
      mix: string;
      sourceId: string;
    }[];
    framing: string;
  };
  fees: {
    tuition: StatItem[];
    benchmark: StatItem;
    note: string;
  };
  perceptions: {
    surveyStats: StatItem[];
    framing: string;
  };
  glossary: { term: string; definition: string }[];
  inquiryQuestions: string[];
  writingPrompt: string;
  profiles: SchoolProfile[];
  controlledDataPoints: { id: string; label: string; sourceId: string }[];
}
