import { getEmDashCollection } from 'emdash';

export type CvCategory = 'experience' | 'education' | 'certification';

export interface CvItem {
  id: string;
  slug: string;
  role: string;
  organization: string;
  category: CvCategory;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
  sortOrder: number;
}

export interface FocusArea {
  code: string;
  title: string;
  description: string;
  scope: string;
}

export interface CapabilityGroup {
  label: string;
  items: string[];
}

export interface LanguageProficiency {
  language: string;
  level: string;
  note: string;
}

export const FOCUS_AREAS: readonly FocusArea[] = [
  {
    code: '01',
    title: 'Offensive-Informed Defense',
    description:
      'Threat modeling, attack-path analysis, and defensive architecture designed from an adversary mindset.',
    scope: 'Architecture & Review',
  },
  {
    code: '02',
    title: 'Zero-Trust Infrastructure',
    description:
      'Identity-first boundaries, workload segmentation, and least-privilege access across distributed teams.',
    scope: 'Identity & Network',
  },
  {
    code: '03',
    title: 'Cloud Security & Edge',
    description:
      'Hardening AWS, Azure, and edge-native platforms—aligning engineering velocity with verifiable controls.',
    scope: 'AWS · Azure · Cloudflare',
  },
  {
    code: '04',
    title: 'AI Systems & Detection',
    description:
      'Securing agentic workflows, isolation boundaries, and automated threat detection pipelines.',
    scope: 'AI Security & Research',
  },
];

export const CAPABILITY_GROUPS: readonly CapabilityGroup[] = [
  {
    label: 'Security & Architecture',
    items: [
      'Threat modeling & attack-surface analysis',
      'Zero-trust network & identity design',
      'Cloud security posture (AWS, Azure, Cloudflare)',
      'AI-assisted detection & agent boundary security',
    ],
  },
  {
    label: 'Advisory & Execution',
    items: [
      'Executive & CISO technical alignment',
      'Enterprise security presales & PoV delivery',
      'Security posture assessments & roadmaps',
      'TypeScript, Astro, Svelte, & edge systems',
    ],
  },
];

export const LANGUAGES: readonly LanguageProficiency[] = [
  { language: 'German', level: 'Native', note: 'Primary business & technical' },
  { language: 'English', level: 'Fluent', note: 'Full working proficiency' },
  { language: 'Thai', level: 'Conversational', note: 'Heritage & everyday fluency' },
];

export const DEFAULT_CV_ENTRIES: CvItem[] = [
  {
    id: 'cv-security-engineering',
    slug: 'cybersecurity-engineering-architecture',
    role: 'Cybersecurity Engineer & Security Architect',
    organization: 'Independent & Enterprise Advisory',
    category: 'experience',
    period: 'Present',
    location: 'Zürich, Switzerland',
    summary:
      'Designing defensive systems, threat models, and resilient cloud architectures by approaching every control from an adversarial perspective.',
    highlights: [
      'Architecting zero-trust access boundaries, identity-first infrastructure, and segmented cloud environments.',
      'Conducting offensive-informed security reviews and posture assessments across modern application stacks.',
      'Bridging engineering depth and executive risk communication for regulated European organizations.',
    ],
    tags: ['Threat Modeling', 'Zero Trust', 'Cloud Security', 'Adversarial Thinking'],
    sortOrder: 1,
  },
  {
    id: 'cv-enterprise-security-sales',
    slug: 'enterprise-cybersecurity-sales-presales',
    role: 'Cybersecurity Sales & Technical Presales',
    organization: 'Enterprise Security (Switzerland & DACH)',
    category: 'experience',
    period: 'Prior · Multi-Year',
    location: 'Zürich, Switzerland',
    summary:
      'Partnered with security leadership and infrastructure teams across Switzerland and Europe to scope, validate, and land enterprise security programs.',
    highlights: [
      'Translated complex architectural risks into measurable business outcomes for CISOs, CTOs, and procurement stakeholders.',
      'Led technical discovery, proof-of-value engagements, and security posture workshops across AWS and Azure workloads.',
      'Managed full-cycle enterprise pipelines with direct technical credibility in the room.',
    ],
    tags: ['Enterprise Presales', 'Security Posture', 'Stakeholder Alignment', 'DACH'],
    sortOrder: 2,
  },
  {
    id: 'cv-ai-detection-research',
    slug: 'ai-systems-threat-detection',
    role: 'Applied AI Security & Cloud Systems Builder',
    organization: 'Independent Research & Tooling',
    category: 'experience',
    period: 'Ongoing',
    location: 'Zürich, Switzerland',
    summary:
      'Exploring the intersection of autonomous agents, edge compute, and automated threat detection—building practical defenses and auditing AI-native attack surfaces.',
    highlights: [
      'Building edge-native web and agent workflows on Cloudflare Workers, D1, R2, and Durable Objects.',
      'Evaluating prompt injection, tool-boundary enforcement, and identity isolation in agentic systems.',
      'Publishing technical notes and open-source experiments at github.com/luxus.',
    ],
    tags: ['AI Security', 'Cloudflare Workers', 'Threat Detection', 'TypeScript'],
    sortOrder: 3,
  },
  {
    id: 'cv-technical-foundations',
    slug: 'computer-science-systems-foundations',
    role: 'Computer Science, Networking & Systems Security',
    organization: 'Technical Foundations & Continuous Study',
    category: 'education',
    period: 'Foundations',
    location: 'Germany & Switzerland',
    summary:
      'Grounded in network protocols, operating systems, applied cryptography, and offensive/defensive security methodology.',
    highlights: [
      'Core focus on TCP/IP internals, Linux hardening, identity federation, and modern web security.',
      'Cross-cultural background (German × Thai) shaping direct technical communication across international teams.',
    ],
    tags: ['Linux', 'Networking', 'Identity & Access', 'Cryptography'],
    sortOrder: 4,
  },
  {
    id: 'cv-certifications-credentials',
    slug: 'security-cloud-credentials',
    role: 'Cloud & Offensive/Defensive Security Credentials',
    organization: 'Professional Certifications (Editable in EmDash)',
    category: 'certification',
    period: 'Verified',
    location: 'Remote / Zürich',
    summary:
      'Maintain and expand formal industry certifications, credentials, and training records directly in EmDash CMS at /_emdash/admin.',
    highlights: [
      'Replace or duplicate this entry in EmDash CMS with specific certificate IDs, dates, and issuing bodies.',
      'Supports Experience, Education, and Certification filtering automatically.',
    ],
    tags: ['AWS', 'Azure', 'Zero Trust', 'EmDash CMS'],
    sortOrder: 5,
  },
];

function normalizeCategory(raw: string | undefined): CvCategory {
  if (raw === 'education' || raw === 'certification') return raw;
  return 'experience';
}

function splitLines(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitTags(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export interface CvLoadResult {
  entries: CvItem[];
  source: 'cms' | 'fallback';
}

export async function loadCvEntries(): Promise<CvLoadResult> {
  try {
    const { entries } = await getEmDashCollection('cv_entries', {
      limit: 50,
    });

    if (!entries || entries.length === 0) {
      return { entries: DEFAULT_CV_ENTRIES, source: 'fallback' };
    }

    const mapped: CvItem[] = entries
      .map((entry, idx) => ({
        id: entry.data.id,
        slug: entry.data.slug ?? entry.id,
        role: entry.data.role,
        organization: entry.data.organization,
        category: normalizeCategory(entry.data.category),
        period: entry.data.period,
        location: entry.data.location ?? '',
        summary: entry.data.summary ?? '',
        highlights: splitLines(entry.data.highlights),
        tags: splitTags(entry.data.tags),
        sortOrder:
          typeof entry.data.sort_order === 'number' ? entry.data.sort_order : idx + 100,
      }))
      .sort((a, b) => a.sortOrder - b.sortOrder);

    return { entries: mapped, source: 'cms' };
  } catch {
    return { entries: DEFAULT_CV_ENTRIES, source: 'fallback' };
  }
}
