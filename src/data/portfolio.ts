export type InquiryKey = 'cloud' | 'aiml' | 'swe' | 'agents' | 'product';

export interface InquiryArea {
  key: InquiryKey;
  index: string;
  status: 'Exploring' | 'Currently learning' | 'Built and tested' | 'In progress';
  title: string;
  summary: string;
  topics: string[];
  relatedProjectId?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  status: 'In progress' | 'Prototype · Exploring' | 'Built and tested';
  tagline: string;
  summary: string;
  stack: string[];
  problem: string;
  role: string;
  architecture: string;
  tradeoffs: string;
  nextSteps: string;
  evidenceNote: string;
}

export const OWNER_PROFILE = {
  namePlaceholder: '[Your Name]',
  roleTitle: 'AI/ML & Cloud Developer',
  collegeRole: '[College] AWS Group · Founding member',
  headlineLead: 'Curiosity drives me.',
  headlineSub: 'Building is how I explore.',
  intro:
    'Exploring technology, understanding complex systems, and turning ideas into dependable software experiences.',
  emailPlaceholder: '[Email placeholder]',
  emailHref: null as string | null,
  linkedinPlaceholder: '[LinkedIn placeholder]',
  githubPlaceholder: '[GitHub placeholder]',
};

export const INQUIRY_AREAS: InquiryArea[] = [
  {
    key: 'cloud',
    index: '01',
    status: 'Exploring',
    title: 'Cloud Computing & Architecture',
    summary:
      'Stateless services, request lifecycles, container port binding, and AWS fundamentals explored with my college AWS group.',
    topics: ['Request Lifecycle', 'Stateless Services', 'AWS Fundamentals'],
    relatedProjectId: 'portfolio-monolith',
  },
  {
    key: 'aiml',
    index: '02',
    status: 'Currently learning',
    title: 'Artificial Intelligence & ML',
    summary:
      'Model behavior, structured prompt-to-tool workflows, and Python automation aimed at predictable outputs.',
    topics: ['Structured Workflows', 'Evaluation Discipline', 'Python Tooling'],
    relatedProjectId: 'mathshorts',
  },
  {
    key: 'swe',
    index: '03',
    status: 'Built and tested',
    title: 'Software Engineering',
    summary:
      'Modular TypeScript and Node.js backends with explicit API contracts, safe error boundaries, and deterministic tests.',
    topics: ['TypeScript', 'Express Contracts', 'Automated Testing'],
    relatedProjectId: 'portfolio-monolith',
  },
  {
    key: 'agents',
    index: '04',
    status: 'In progress',
    title: 'Multi-Agent Systems',
    summary:
      'TEAM HQ — coordinator and specialist delegation patterns designed around explicit human approval checkpoints.',
    topics: ['Coordinator Pattern', 'Specialist Roles', 'Human Approval'],
    relatedProjectId: 'team-hq',
  },
  {
    key: 'product',
    index: '05',
    status: 'Exploring',
    title: 'Experimental Product Development',
    summary:
      'MathShorts — Python and Manim mathematical graph animation automation built from curiosity and iterative prototyping.',
    topics: ['Manim Automation', 'Pipeline Prototyping', 'Visual Clarity'],
    relatedProjectId: 'mathshorts',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'team-hq',
    title: 'TEAM HQ',
    status: 'In progress',
    tagline: 'Multi-agent workspace centered on human-in-the-loop checkpoints',
    summary:
      'An ongoing exploration into coordinating specialized AI roles through clear delegation boundaries and explicit owner review gates.',
    stack: ['Multi-Agent Orchestration', 'Structured Delegation', 'Approval Gates'],
    problem:
      'Multi-agent prototypes often run unchecked loops or obscure which role made a decision, making results hard to trust or audit.',
    role: 'System designer & developer exploring coordinator/specialist boundaries and approval state transitions.',
    architecture:
      'A central coordinator routes sub-tasks to scoped specialist roles and pauses before side effects for explicit human approval before aggregating results.',
    tradeoffs:
      'Prioritizing deterministic human checkpoints over autonomous execution trades raw speed for reviewability and predictable state.',
    nextSteps:
      'Verify repository-level workflow milestones, add integration tests for delegation failure states, and document verified capabilities before claiming completion.',
    evidenceNote: 'Planned capabilities are labeled separately from implemented modules.',
  },
  {
    id: 'mathshorts',
    title: 'MathShorts',
    status: 'Prototype · Exploring',
    tagline: 'Python and Manim mathematical graph animation automation',
    summary:
      'An experimental pipeline using Python and Manim to generate structured mathematical graph visualizations programmatically.',
    stack: ['Python', 'Manim', 'Scene Scripting'],
    problem:
      'Animating clear mathematical intuition by hand for short-form explanations is repetitive and slows down iteration.',
    role: 'Creator experimenting with parameterized Manim scene templates and automated rendering scripts.',
    architecture:
      'Modular Python scene definitions separate mathematical parameters from visual layout and camera framing.',
    tradeoffs:
      'Keeping scene generation script-driven ensures repeatable renders, while audio/storage pipeline steps remain under active verification.',
    nextSteps:
      'Verify end-to-end audio sync, asset storage reliability, and reproducible render outputs prior to publishing sample exports.',
    evidenceNote: 'Active prototype; pipeline outputs pending end-to-end verification.',
  },
  {
    id: 'portfolio-monolith',
    title: 'Portfolio Modular Monolith',
    status: 'Built and tested',
    tagline: 'Unified Express TypeScript backend with a continuous 3D React frontend',
    summary:
      'A clean single-process application combining a verified Express health boundary with a Three.js spatial exhibition UI.',
    stack: ['TypeScript', 'Node.js', 'Express', 'React', 'Three.js', 'Vitest'],
    problem:
      'Separating static portfolio storytelling from over-engineered infrastructure while preserving strict error safety and runtime portability.',
    role: 'Full-stack integration of the API contract, security middleware, Three.js spatial environment, and automated test suite.',
    architecture:
      'Express serves same-origin /api/health with safe 404/500 boundaries alongside the Vite-bundled React SPA on a single runtime port.',
    tradeoffs:
      'Static typed content avoids unnecessary databases or runtime AI keys in version one, keeping deployment minimal and predictable.',
    nextSteps:
      'Replace owner identity and contact placeholders upon review, then verify production build and Cloud Run cost profile before public release.',
    evidenceNote: 'Health endpoint, safe 404 handling, and Vitest suite verified locally.',
  },
];

export interface SceneNavItem {
  id: string;
  index: string;
  label: string;
  targetId: string;
}

export const SCENE_NAV: SceneNavItem[] = [
  { id: '01', index: '01', label: 'Entrance', targetId: 'scene-01' },
  { id: '02', index: '02', label: 'About', targetId: 'scene-02' },
  { id: '03', index: '03', label: 'Explorations', targetId: 'scene-03' },
  { id: '04', index: '04', label: 'Architecture', targetId: 'scene-04' },
  { id: '05', index: '05', label: 'Horizon', targetId: 'scene-05' },
];
