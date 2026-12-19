export interface NavItem {
  id: string
  label: string
  index: string
}

export interface StackLayer {
  id: string
  code: string
  title: string
  subtitle: string
  summary: string
  pillars: string[]
  accent: string
}

export interface CourseworkGroup {
  id: string
  label: string
  courses: string[]
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  subtitle: string
  category: string
  badge: string
  period: string
  description: string
  image: string
  imageAlt: string
  technologies: string[]
  highlights: string[]
  githubUrl?: string
  liveUrl?: string
  isCoursework?: boolean
}

export interface IndependentBuild {
  id: string
  title: string
  category: 'AI & Automation' | 'Generative AI' | 'Frontend & Web'
  description: string
  tags: string[]
  githubUrl: string
}

export interface NandLayer {
  level: string
  name: string
  scope: string
  detail: string
  modules: string[]
}

export interface PipelineStage {
  id: string
  step: string
  title: string
  tool: string
  summary: string
  sampleOutput: string
}

export interface RiscVStage {
  code: string
  name: string
  unit: string
  description: string
  signal: string
}

export interface PersonalInterestItem {
  id: string
  title: string
  subtitle: string
  category: string
  description: string
  tags: string[]
}

export interface AchievementItem {
  id: string
  title: string
  metricValue: number
  metricPrefix?: string
  metricSuffix?: string
  badgeText: string
  subtitle: string
  note: string
  accent: 'cobalt' | 'lavender' | 'cyan' | 'graphite'
  year: string
  linkUrl?: string
  linkLabel?: string
}

export interface SkillCategory {
  id: string
  name: string
  tagline: string
  color: string
  skills: string[]
}

export interface SkillNode {
  id: string
  label: string
  category: string
  x: number
  y: number
  connections: string[]
}

export const PROFILE = {
  monogram: 'VBN',
  name: 'V Bablu Nayak',
  fullName: 'Vadthavath Bablu Nayak',
  shortName: 'Bablu Nayak',
  degree: 'B.Tech Computer Science and Engineering',
  institution: 'IIT Madras',
  academicYear: '2nd year',
  location: 'India',
  email: 'bablunayak7989@gmail.com',
  github: 'https://github.com/Bablu-Nayak',
  linkedin: 'https://www.linkedin.com/in/V-Bablu-Nayak/',
  codeforces: 'https://codeforces.com/profile/bablu7671',
  resumePath: '/V_Bablu_Nayak_Resume.pdf',
  availability: 'Open to Internship & Collaboration Opportunities',
  incomingRole: {
    company: 'Toast Tab Pvt Ltd',
    role: 'Incoming Software Engineering Intern',
    status: 'Incoming Internship — Upcoming',
    note: 'Selected for an upcoming Software Engineering internship at Toast Tab Pvt Ltd. Explicitly listed as an incoming opportunity rather than completed prior employment.',
  },
  interests: [
    'Software Engineering',
    'Artificial Intelligence and Machine Learning',
    'Computer Architecture',
    'Systems Programming',
    'Full-Stack Development',
    'Problem Solving',
  ],
} as const

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'projects', label: 'Projects', index: '02' },
  { id: 'experience', label: 'Experience', index: '03' },
  { id: 'achievements', label: 'Achievements', index: '04' },
  { id: 'skills', label: 'Skills', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
]

export const HERO_CONTENT = {
  greeting: "Hey, I'm V Bablu Nayak.",
  headline: 'Computer Science Undergraduate at IIT Madras.',
  tagline: 'Building intelligent systems. Exploring technology. Turning ideas into reality.',
  primaryCta: 'Explore My Work',
  secondaryCta: 'Download Resume',
  codeFragments: [
    'lw x10, 0(sp)',
    'vec = embed(chunks)',
    'ALU(x, y, zx, nx)',
    'csrrw x0, mtvec, t0',
  ],
}

export const COURSEWORK_GROUPS: CourseworkGroup[] = [
  {
    id: 'systems',
    label: 'Systems & Core CS',
    courses: [
      'Computer Organization & Architecture',
      'Foundations of Computer Systems',
      'Object-Oriented Programming',
      'Problem Solving using Computers',
    ],
  },
  {
    id: 'algorithms',
    label: 'Algorithms & Theory',
    courses: [
      'Programming and Data Structures',
      'Design and Analysis of Algorithms',
      'Language, Machines and Computations',
      'Discrete Mathematics for CS',
    ],
  },
  {
    id: 'math-ml',
    label: 'Mathematics & ML',
    courses: [
      'Machine Learning Foundations',
      'Probability, Stochastics & Statistics',
      'Linear Algebra via Matrices',
      'Basic Graph Theory',
    ],
  },
]

export const ABOUT_CONTENT = {
  heading: 'Beyond the Code.',
  paragraph:
    "I'm Vadthavath (V) Bablu Nayak, a Computer Science undergraduate at IIT Madras interested in understanding technology from its foundations to real-world applications. My work spans computer architecture, systems programming and AI-powered applications. I enjoy breaking down complex problems, experimenting with new technologies and building things that solve meaningful problems.",
  image: '/images/about-layers.webp',
  imageAlt: 'Translucent layered glass and circuit plane abstraction on warm ivory',
  facts: [
    {
      label: 'Institution',
      value: 'IIT Madras',
      detail: 'B.Tech in Computer Science and Engineering · 2nd Year',
    },
    {
      label: 'Upcoming Role',
      value: 'Toast Tab Pvt Ltd',
      detail: 'Incoming Software Engineering Intern (Upcoming)',
    },
    {
      label: 'Hardware Stack',
      value: '12 / 12 Modules',
      detail: 'Completed all Nand2Tetris projects from NAND gates up',
    },
    {
      label: 'Competitive Coding',
      value: 'Rank 520 · 1459',
      detail: 'Codeforces Specialist · Global Rank 520 in Round 1093',
    },
  ],
  stackLayers: [
    {
      id: 'silicon',
      code: 'LAYER 01 // HARDWARE & SILICON',
      title: 'From Logic Gates to Processors',
      subtitle: 'Understanding computation at the physical & architectural boundary',
      summary:
        'Built computer architecture fundamentals starting from elementary NAND gates through ALUs, HDL hardware verification, Hack CPU design, and RISC-V pipelined datapath models.',
      pillars: ['NAND Logic & HDL', 'RISC-V Assembly', 'Forwarding & Branch Prediction', 'Logisim'],
      accent: '#2563EB',
    },
    {
      id: 'systems',
      code: 'LAYER 02 // SYSTEMS & RUNTIME',
      title: 'Memory, Traps & Translation Layers',
      subtitle: 'Bridging symbolic software with deterministic machine execution',
      summary:
        'Exploring how assemblers, virtual machine translators, page tables, trap handling, and privilege-level transitions turn human-written code into safe low-level execution.',
      pillars: ['Assembler & VM', 'Virtual Memory', 'Page Tables', 'Privilege Transitions'],
      accent: '#06B6D4',
    },
    {
      id: 'intelligence',
      code: 'LAYER 03 // AI & PRODUCT ENGINEERING',
      title: 'Grounded AI & Modern Applications',
      subtitle: 'Applying vector retrieval and clean engineering to usable software',
      summary:
        'Designing retrieval-augmented generation pipelines with Sentence Transformers, ChromaDB, and Groq/LLaMA alongside automation bots, voice tools, and responsive web interfaces.',
      pillars: ['RAG Pipelines', 'Semantic Search', 'Hallucination Guardrails', 'Full-Stack Web'],
      accent: '#8B5CF6',
    },
  ] satisfies StackLayer[],
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'docuchat-ai',
    index: '01',
    title: 'DocuChat AI',
    subtitle: 'Chat with your PDFs using Retrieval-Augmented Generation.',
    category: 'Applied AI & Vector Retrieval',
    badge: 'Live Web Application',
    period: 'Dec 2025 – Present',
    description:
      'A document question-answering application that uses retrieval-augmented generation to answer questions based on uploaded PDF documents, pairing dense semantic retrieval with source-grounded LLM generation.',
    image: '/images/docuchat-neural.webp',
    imageAlt: 'Luminous 3D neural embedding network and floating document glass planes',
    technologies: [
      'Python',
      'Streamlit',
      'LangChain',
      'PyMuPDF',
      'Character Text Splitter',
      'Sentence Transformers',
      'ChromaDB',
      'Groq / LLaMA',
    ],
    highlights: [
      'PDF text extraction via PyMuPDF preserving document structure',
      'Text chunking and embedding reuse optimized for larger PDFs',
      'Semantic similarity search indexed inside ChromaDB',
      'Context-grounded LLM responses powered by Groq / LLaMA-3.1',
      'Metadata-aware retrieval with source and page attribution',
      'Hallucination guardrails constraining answers to retrieved context',
    ],
    githubUrl: 'https://github.com/Bablu-Nayak/DocuChat-Ai',
    liveUrl: 'https://docuchat-ai-bwehvfvs3ghjqqk7nmgte4.streamlit.app/',
  },
  {
    id: 'nand2tetris',
    index: '02',
    title: 'Nand2Tetris',
    subtitle: 'Building a Computer from First Principles.',
    category: 'Computer Architecture & Toolchains · CS2310',
    badge: 'All 12 Projects Completed',
    period: 'July 2025 – Nov 2025',
    description:
      'Completed all 12 Nand2Tetris projects, progressing systematically from elementary NAND logic gates and HDL hardware modeling to a custom 16-bit Hack CPU, assembler, and virtual machine translator.',
    image: '/images/nand2tetris-silicon.webp',
    imageAlt: 'Exploded 3D silicon CPU socket with holographic logic layer suspended above circuit traces',
    technologies: [
      'Logic Gates & HDL',
      'Boolean Arithmetic',
      'ALU Design',
      'Registers & Memory',
      'CPU Architecture',
      'Assembly Language',
      'Assembler',
      'Virtual Machine',
    ],
    highlights: [
      'Engineered a 16-bit computing system from basic NAND gates up to CPU execution',
      'Modeled and tested ALU, control logic, registers, and memory using HDL',
      'Implemented the Hack CPU capable of arithmetic, memory, and control-flow instructions',
      'Built an Assembler and VM translator bridging high-level programs and machine code',
      'Wired memory-mapped I/O and modular RAM hierarchies across all 12 stages',
    ],
    githubUrl: 'https://github.com/Bablu-Nayak/Nand2Tetris',
  },
  {
    id: 'riscv-systems',
    index: '03',
    title: 'Computer Architecture & Systems Design',
    subtitle: 'Exploring RISC-V and Low-Level Systems.',
    category: 'Academic Coursework · CS2610',
    badge: 'Academic Coursework',
    period: 'Jan 2026 – May 2026',
    isCoursework: true,
    description:
      'Academic systems work involving RISC-V assembly programming, modified pipelined processor design in Logisim with forwarding and branch prediction, virtual memory, trap handling, and privilege-level transitions.',
    image: '/images/riscv-blueprint.webp',
    imageAlt: 'Light-mode 3D isometric hardware architecture blocks connected by cobalt and cyan data ribbons',
    technologies: [
      'RISC-V Assembly',
      'Processor Design',
      'Virtual Memory',
      'Page Tables',
      'Pipelining & Forwarding',
      'Branch Prediction',
      'Trap Handling',
      'Logisim',
    ],
    highlights: [
      'Implemented RISC-V assembly programs involving stack management, recursion, and low-level memory operations',
      'Modified pipelined processor components in Logisim incorporating forwarding, branch prediction, and hazard handling',
      'Implemented virtual memory translation, hierarchical page tables, and trap handling',
      'Handled synchronous traps and privilege-level transitions in RISC-V architecture',
    ],
    githubUrl: 'https://github.com/Bablu-Nayak/CS2610-COA',
  },
]

export const INDEPENDENT_BUILDS: IndependentBuild[] = [
  {
    id: 'voice-assistant',
    title: 'AI-Powered Voice Assistant',
    category: 'AI & Automation',
    description:
      'Voice-controlled assistant combining speech recognition and LLM APIs for intelligent task execution.',
    tags: ['Python', 'Speech Recognition', 'LLM APIs'],
    githubUrl: 'https://github.com/Bablu-Nayak/Jarvis',
  },
  {
    id: 'automation-bots',
    title: 'Workflow Automation Bots',
    category: 'AI & Automation',
    description:
      'Automated reply and task workflows powered by LLM APIs to streamline repetitive messaging routines.',
    tags: ['Python', 'Automation', 'LLM APIs'],
    githubUrl: 'https://github.com/Bablu-Nayak/Reply_bot',
  },
  {
    id: 'article-generator',
    title: 'Generative AI Article Studio',
    category: 'Generative AI',
    description:
      'Structured article generation workflow utilizing modern large language models for automated long-form synthesis.',
    tags: ['Python', 'Generative AI', 'LLMs'],
    githubUrl: 'https://github.com/Bablu-Nayak/blog-generator',
  },
  {
    id: 'text-to-image',
    title: 'Text-to-Image Generation System',
    category: 'Generative AI',
    description:
      'Interactive text-to-image generation exploration built around modern visual synthesis pipelines.',
    tags: ['Python', 'Diffusion / GenAI', 'Applied AI'],
    githubUrl: 'https://github.com/Bablu-Nayak/text-to-image',
  },
  {
    id: 'ui-clones',
    title: 'Responsive Frontend & UI Clones',
    category: 'Frontend & Web',
    description:
      'Responsive media web interfaces inspired by Netflix and Spotify focusing on component layout and cross-device fidelity.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Bablu-Nayak/Netflix_clone',
  },
  {
    id: 'portfolio-v1',
    title: 'Personal Portfolio Web Architecture',
    category: 'Frontend & Web',
    description:
      'Earlier personal portfolio repository showcasing projects, technical skills, and responsive frontend layout practices.',
    tags: ['Frontend', 'Responsive UI', 'Deployment'],
    githubUrl: 'https://github.com/Bablu-Nayak/bablu-s-iitm-portfolio',
  },
]

export const DOCUCHAT_PIPELINE: PipelineStage[] = [
  {
    id: 'extract',
    step: '01',
    title: 'PDF Extraction',
    tool: 'PyMuPDF',
    summary: 'Parses uploaded PDF streams page-by-page while retaining page metadata for attribution.',
    sampleOutput: 'page: 14 | chars: 2,418 | metadata preserved',
  },
  {
    id: 'chunk',
    step: '02',
    title: 'Chunk & Embed',
    tool: 'LangChain + Sentence Transformers',
    summary: 'Splits long passages via Character Text Splitter and encodes dense semantic vectors.',
    sampleOutput: 'chunk_id: #042 | dim: 384-d float vector',
  },
  {
    id: 'retrieve',
    step: '03',
    title: 'Vector Search',
    tool: 'ChromaDB',
    summary: 'Runs cosine similarity lookup against indexed document embeddings for relevant passages.',
    sampleOutput: 'top_k matches: [p.14, p.15] | grounded context ready',
  },
  {
    id: 'generate',
    step: '04',
    title: 'Grounded Answer',
    tool: 'Groq / LLaMA + Guardrails',
    summary: 'Synthesizes response strictly from retrieved passages with explicit source & page citations.',
    sampleOutput: 'Answer verified against Page 14 · Guardrail: PASS',
  },
]

export const NAND_LAYERS: NandLayer[] = [
  {
    level: 'L01',
    name: 'Elementary & Arithmetic Logic',
    scope: 'Projects 01–02',
    detail: 'Constructed Not, And, Or, Xor, Mux, DMux gates solely from NAND, scaling into Half/Full Adders and the 16-bit ALU.',
    modules: ['NAND Primitive', 'Mux / DMux', '16-bit Adder', 'Hack ALU'],
  },
  {
    level: 'L02',
    name: 'Sequential Memory & Hack CPU',
    scope: 'Projects 03–05',
    detail: 'Built DFF-backed registers, RAM8 through RAM16K, Program Counter, and the fetch-decode-execute Hack CPU in HDL.',
    modules: ['Registers & PC', 'RAM Hierarchy', 'Hack CPU', 'Computer.hdl'],
  },
  {
    level: 'L03',
    name: 'Assembler & Virtual Machine',
    scope: 'Projects 06–08',
    detail: 'Translated symbolic assembly to 16-bit machine instructions and implemented stack-based VM concepts & branching.',
    modules: ['Symbol Table', 'A/C-Instruction Code', 'Stack Arithmetic', 'VM Control Flow'],
  },
  {
    level: 'L04',
    name: 'Compiler, OS & Full Stack',
    scope: 'Projects 09–12',
    detail: 'Completed the upper software hierarchy through Jack language abstractions, compilation, and foundational OS services.',
    modules: ['High-Level Jack', 'Syntax & CodeGen', 'Memory & Math OS', 'All 12 Completed'],
  },
]

export const RISCV_STAGES: RiscVStage[] = [
  {
    code: 'IF',
    name: 'Instruction Fetch',
    unit: 'PC + IMEM',
    description: 'Fetches 32-bit RISC-V instruction at current PC and computes next sequential or branch-predicted address.',
    signal: 'PC -> Instr[31:0]',
  },
  {
    code: 'ID',
    name: 'Decode & Register Read',
    unit: 'Control + RegFile',
    description: 'Decodes opcode/funct fields, extracts immediate values, and reads source operands rs1 & rs2.',
    signal: 'rs1, rs2, imm',
  },
  {
    code: 'EX',
    name: 'Execute & Hazard Control',
    unit: 'ALU + Forwarding',
    description: 'Performs arithmetic/logic operations with data forwarding paths, branch resolution, and hazard control.',
    signal: 'ALU_Result / Fwd',
  },
  {
    code: 'MEM',
    name: 'Memory & MMU Translation',
    unit: 'Page Table + DMEM',
    description: 'Translates virtual addresses via page tables and performs aligned load/store operations.',
    signal: 'VA -> PA | MemData',
  },
  {
    code: 'WB',
    name: 'Writeback & Traps',
    unit: 'RegWrite + CSR',
    description: 'Writes result to rd and handles synchronous traps, exceptions, and privilege-level transitions.',
    signal: 'rd <- Result | CSR',
  },
]

export const PERSONAL_INTERESTS_RESUME: PersonalInterestItem[] = [
  {
    id: 'nso-fitness',
    title: 'NSO Fitness Program',
    subtitle: 'IIT Madras',
    category: 'Athletics & Wellness',
    description:
      'Selected for and successfully completed the Fitness program under the National Sports Organisation (NSO) at IIT Madras.',
    tags: ['NSO Program', 'IIT Madras', 'Fitness'],
  },
  {
    id: 'sports',
    title: 'Badminton & Cricket',
    subtitle: 'Sports & Athletics',
    category: 'Extra Curricular',
    description:
      'Passionate badminton player and participant in school-level cricket tournament competition.',
    tags: ['Badminton', 'Cricket Tournament', 'Team Play'],
  },
  {
    id: 'puzzles',
    title: 'Puzzles & Logic Riddles',
    subtitle: 'Analytical Curiosity',
    category: 'Problem Solving',
    description:
      'Enjoys solving logic puzzles, lateral-thinking riddles, and mathematical brainteasers outside coursework.',
    tags: ['Logic Puzzles', 'Riddles', 'Deductive Thinking'],
  },
  {
    id: 'languages',
    title: 'Multilingual Communication',
    subtitle: 'Three Languages',
    category: 'Languages',
    description:
      'Communicates fluently across Telugu (Native), English (Fluent), and Hindi (Fluent).',
    tags: ['Telugu · Native', 'English · Fluent', 'Hindi · Fluent'],
  },
]

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'jee-adv',
    title: 'JEE Advanced 2024',
    metricValue: 28,
    metricPrefix: 'Cat. Rank ',
    badgeText: 'Top 0.2% · Category Rank',
    subtitle: 'Category Rank 28',
    note: 'Top 0.2% of candidates in IIT JEE Advanced 2024 · Preserved accurately as Category Rank.',
    accent: 'cobalt',
    year: '2024',
  },
  {
    id: 'jee-main',
    title: 'JEE Main 2024',
    metricValue: 25,
    metricPrefix: 'Cat. Rank ',
    badgeText: 'Top 0.03% · Category Rank',
    subtitle: 'Category Rank 25',
    note: 'Top 0.03% of candidates in JEE Main 2024 · Preserved accurately as Category Rank.',
    accent: 'cyan',
    year: '2024',
  },
  {
    id: 'codeforces',
    title: 'Codeforces Profile',
    metricValue: 1459,
    badgeText: 'Specialist',
    subtitle: 'Specialist · Max Rating 1459',
    note: 'Competitive programming focused on algorithms, data structures, graphs, and dynamic programming.',
    accent: 'lavender',
    year: 'Rating',
    linkUrl: 'https://codeforces.com/profile/bablu7671',
    linkLabel: 'View Codeforces Profile',
  },
  {
    id: 'cf-round',
    title: 'Codeforces Round 1093',
    metricValue: 520,
    metricPrefix: 'Rank #',
    badgeText: 'Global Standing',
    subtitle: 'Global Rank 520',
    note: 'Achieved Global Rank 520 in Codeforces Round 1093 among international participants.',
    accent: 'cobalt',
    year: 'Round 1093',
    linkUrl: 'https://codeforces.com/contest/2220/standings/participant/234730005#p234730005',
    linkLabel: 'Contest Standing',
  },
  {
    id: 'be10x',
    title: 'be10x Certification',
    metricValue: 100,
    metricSuffix: '%',
    badgeText: 'Certified',
    subtitle: 'AI Tools & ChatGPT Certification',
    note: 'Completed applied AI tools and ChatGPT workflow certification.',
    accent: 'graphite',
    year: 'AI Tools',
    linkUrl: 'https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997868848',
    linkLabel: 'Verify Certificate',
  },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    tagline: 'Low-level systems to expressive scripting',
    color: '#2563EB',
    skills: ['C', 'C++', 'Python', 'Assembly'],
  },
  {
    id: 'web',
    name: 'Web Development',
    tagline: 'Semantic interfaces & interactive frontends',
    color: '#06B6D4',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'ai-data',
    name: 'AI & Data',
    tagline: 'Retrieval pipelines & numerical computation',
    color: '#8B5CF6',
    skills: ['LangChain', 'ChromaDB', 'Sentence Transformers', 'NumPy', 'Pandas'],
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    tagline: 'Version control, Linux workflows & technical publishing',
    color: '#111318',
    skills: ['Git', 'GitHub', 'VS Code', 'Linux', 'Streamlit', 'LaTeX'],
  },
]

export const SKILL_CONSTELLATION_NODES: SkillNode[] = [
  { id: 'c', label: 'C', category: 'programming', x: 14, y: 24, connections: ['cpp', 'assembly', 'linux', 'git'] },
  { id: 'cpp', label: 'C++', category: 'programming', x: 25, y: 15, connections: ['c', 'python', 'git', 'vscode'] },
  {
    id: 'python',
    label: 'Python',
    category: 'programming',
    x: 42,
    y: 34,
    connections: ['cpp', 'langchain', 'chromadb', 'sentencetransformers', 'numpy', 'pandas', 'streamlit'],
  },
  { id: 'assembly', label: 'Assembly', category: 'programming', x: 12, y: 50, connections: ['c', 'linux'] },
  { id: 'html', label: 'HTML', category: 'web', x: 21, y: 74, connections: ['css', 'js'] },
  { id: 'css', label: 'CSS', category: 'web', x: 34, y: 83, connections: ['html', 'js'] },
  { id: 'js', label: 'JavaScript', category: 'web', x: 45, y: 70, connections: ['html', 'css', 'git', 'vscode'] },
  {
    id: 'langchain',
    label: 'LangChain',
    category: 'ai-data',
    x: 64,
    y: 22,
    connections: ['python', 'chromadb', 'sentencetransformers', 'streamlit'],
  },
  {
    id: 'chromadb',
    label: 'ChromaDB',
    category: 'ai-data',
    x: 80,
    y: 18,
    connections: ['python', 'langchain', 'sentencetransformers'],
  },
  {
    id: 'sentencetransformers',
    label: 'Sentence Transformers',
    category: 'ai-data',
    x: 83,
    y: 42,
    connections: ['python', 'langchain', 'chromadb'],
  },
  { id: 'numpy', label: 'NumPy', category: 'ai-data', x: 60, y: 46, connections: ['python', 'pandas'] },
  { id: 'pandas', label: 'Pandas', category: 'ai-data', x: 74, y: 58, connections: ['python', 'numpy', 'streamlit'] },
  { id: 'streamlit', label: 'Streamlit', category: 'tools', x: 61, y: 72, connections: ['python', 'langchain', 'pandas'] },
  { id: 'git', label: 'Git', category: 'tools', x: 32, y: 48, connections: ['c', 'cpp', 'js', 'github', 'linux'] },
  { id: 'github', label: 'GitHub', category: 'tools', x: 47, y: 54, connections: ['git', 'vscode'] },
  { id: 'vscode', label: 'VS Code', category: 'tools', x: 54, y: 86, connections: ['cpp', 'js', 'github'] },
  { id: 'linux', label: 'Linux', category: 'tools', x: 24, y: 60, connections: ['c', 'assembly', 'git'] },
  { id: 'latex', label: 'LaTeX', category: 'tools', x: 86, y: 78, connections: ['github'] },
]
