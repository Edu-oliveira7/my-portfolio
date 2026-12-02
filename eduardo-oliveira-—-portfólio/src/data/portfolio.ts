export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  number: string;
  category: string;
  title: string;
  description: string;
  deliverables: string[];
  variant: 'cobalt' | 'lime' | 'white-sm' | 'white-lg';
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  urlLabel: string;
  description: string;
  fullSummary: string;
  highlights: string[];
  technologies: string[];
  screenshotUrl?: string;
  screenshotHint: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface StackGroup {
  id: string;
  title: string;
  items: string[];
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Stack', href: '#stack' },
];

export const HERO_CONTENT = {
  statusLabel: 'Disponível para projetos',
  titleLines: ['Transformando', 'ideias em', 'soluções digitais.'],
  highlightWord: 'soluções',
  subtitle:
    'Desenvolvo sistemas, aplicações e experiências digitais que unem tecnologia, funcionalidade e design.',
  primaryCta: 'Explorar projetos',
  secondaryCta: 'Vamos conversar',
  floatingChips: [
    { label: 'React', variant: 'lime' as const, positionClass: 'top-4 -left-4 lg:-left-10' },
    { label: 'Django', variant: 'white' as const, positionClass: 'top-16 -right-3 lg:-right-6' },
    { label: 'Next.js', variant: 'white' as const, positionClass: 'bottom-24 -left-4 lg:-left-8' },
    { label: 'Figma', variant: 'lime' as const, positionClass: 'bottom-6 right-4 lg:-right-4' },
  ],
  codeSnippet: {
    file: 'produto.ts',
    lines: ['stack: ["React", "Django"]', 'foco: "Sistemas & UI/UX"'],
  },
};

export const HERO_MARQUEE_ITEMS = [
  'SISTEMAS',
  'WEB',
  'UI/UX',
  'LANDING PAGES',
  'DASHBOARDS',
];

export const ABOUT_CONTENT = {
  sectionNumber: '01',
  eyebrow: 'Quem está por trás',
  title: 'Tecnologia, criatividade e propósito.',
  name: 'Eduardo Oliveira',
  roleLabel: 'Produto · Sistemas · Interface',
  photoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrANvVltI4H4UcgajDgh2QhDjTjyrjUdLRFzNPAOBYBchYEskEIdNRjkMS98UiJvZLavRoB098pVuk6WeX-z3t7qcL8xA0vrDZT3KExEWa6DbLFhXZEg6eNgPtFW1Ep3DwxbzBTev-ilhKPn6_XADGl94_VHoN-UmNDXnhAL6n7JWedjARCGxN27zgO3uvf-j-O3yE3WD0W92c267h7r2Kc1Cbf9UKSnlnrOwCCHJnrWJ_8ACQLtifsG3FA',
  bio: 'Sou Eduardo Oliveira, desenvolvedor focado em transformar problemas e ideias em produtos digitais. Trabalho com desenvolvimento web, construção de sistemas e design de interfaces. Gosto de entender o contexto antes de programar, pensar na experiência de quem vai utilizar e construir soluções que façam sentido tanto visualmente quanto funcionalmente.',
  pillars: [
    {
      title: 'Filosofia',
      description:
        'Código e design não são etapas isoladas. Cada sistema começa pela compreensão real da necessidade de quem vai operá-lo no dia a dia.',
    },
    {
      title: 'Para quem construo',
      description:
        'Atuação direta com empresas, pequenos negócios, profissionais independentes e pessoas que precisam tirar uma ideia do papel com clareza.',
    },
  ],
};

export const SERVICES_CONTENT = {
  sectionNumber: '02',
  eyebrow: 'Como posso ajudar',
  title: 'Serviços para tirar ideias do papel.',
  subtitle:
    'Do entendimento do problema à interface final e entrega do sistema em produção.',
  items: [
    {
      number: '01',
      category: 'Sistemas e aplicações',
      title: 'Sistemas sob medida',
      description:
        'Soluções personalizadas para organizar processos, centralizar informações e facilitar operações reais.',
      deliverables: [
        'Sistemas de gestão',
        'Controle de estoque',
        'Dashboards administrativos',
        'Sistemas internos',
      ],
      variant: 'cobalt',
    },
    {
      number: '02',
      category: 'Web & Presença Digital',
      title: 'Sites e experiências web',
      description:
        'Sites institucionais, landing pages e aplicações responsivas modernas pensadas para converter.',
      deliverables: ['Sites institucionais', 'Landing pages', 'Portfólios', 'Páginas comerciais'],
      variant: 'lime',
    },
    {
      number: '03',
      category: 'Design de produto',
      title: 'UI/UX e Interfaces',
      description:
        'Interfaces organizadas, prototipação e fluxos intuitivos centrados em quem usa.',
      deliverables: ['Design de interfaces', 'Prototipação', 'Wireframes', 'Melhoria de UX'],
      variant: 'white-sm',
    },
    {
      number: '04',
      category: 'Pequenos negócios',
      title: 'Estruturação digital',
      description:
        'Tecnologia e design aplicados para digitalizar processos, organizar dados e modernizar ferramentas comerciais.',
      deliverables: [
        'Digitalização de processos',
        'Organização de informações',
        'Ferramentas sob medida',
      ],
      variant: 'white-lg',
    },
  ] satisfies ServiceItem[],
};

export const PROJECTS_CONTENT: {
  sectionNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ProjectItem[];
} = {
  sectionNumber: '03',
  eyebrow: 'Trabalhos selecionados',
  title: 'Ideias que ganharam forma.',
  subtitle:
    'Projetos desenvolvidos com foco em clareza visual, organização de fluxos e código sólido.',
  items: [
    {
      id: 'seorganize',
      number: '01',
      category: 'Sistema Web',
      title: 'SeOrganize',
      urlLabel: 'seorganize.app/dashboard',
      description:
        'Sistema de organização e gerenciamento de tarefas desenhado para centralizar atividades do dia a dia em uma interface clara e produtiva.',
      fullSummary:
        'O SeOrganize nasceu para resolver a dispersão de tarefas entre notas soltas e planilhas. A aplicação une uma interface reativa em React + Tailwind CSS com uma API estruturada em Django REST Framework e PostgreSQL.',
      highlights: [
        'Organização de tarefas por prioridade e contexto',
        'Interface responsiva focada em leitura rápida',
        'API RESTful com persistência em PostgreSQL',
      ],
      technologies: ['React', 'Vite', 'Tailwind CSS', 'Django', 'DRF', 'PostgreSQL'],
      screenshotHint: 'Espaço reservado para print real do sistema SeOrganize (16:10)',
    },
    {
      id: 'f1-react',
      number: '02',
      category: 'Experiência Web',
      title: 'F1 React',
      urlLabel: 'f1react.dev/temporada',
      description:
        'Aplicação web dedicada ao universo da Fórmula 1, estruturada com navegação fluida entre rotas e organização dinâmica de conteúdo.',
      fullSummary:
        'Projeto construído para explorar arquitetura SPA com React, Vite e React Router, organizando informações do universo da Fórmula 1 com transições rápidas e hierarquia visual editorial.',
      highlights: [
        'Navegação dinâmica entre rotas com React Router',
        'Componentização modular para cards e páginas de detalhe',
        'Foco em velocidade de carregamento e layout responsivo',
      ],
      technologies: ['React', 'Vite', 'React Router'],
      screenshotHint: 'Espaço reservado para print real do projeto F1 React (16:10)',
    },
    {
      id: 'mapa-da-jornada',
      number: '03',
      category: 'Frontend & Scrum Master',
      title: 'Mapa da Jornada',
      urlLabel: 'mapadajornada.app/fluxo',
      description:
        'Aplicação web voltada ao acompanhamento de etapas e experiência do usuário, com atuação direta no Frontend e facilitação ágil como Scrum Master.',
      fullSummary:
        'No Mapa da Jornada, atuei simultaneamente na construção das interfaces em Tailwind CSS integradas ao ecossistema Python/Django e na facilitação do time como Scrum Master, mantendo entregas organizadas e foco no usuário.',
      highlights: [
        'Desenvolvimento de interface voltada a clareza de etapas',
        'Integração Frontend com templates e rotas Django',
        'Facilitação ágil de sprints e alinhamento como Scrum Master',
      ],
      technologies: ['Python', 'Django', 'Tailwind CSS'],
      screenshotHint: 'Espaço reservado para print real do projeto Mapa da Jornada (16:10)',
    },
  ],
};

export const PROCESS_CONTENT = {
  sectionNumber: '04',
  eyebrow: 'Processo de trabalho',
  title: 'Do primeiro contato à entrega.',
  subtitle:
    'Um fluxo direto para você acompanhar cada etapa com previsibilidade.',
  steps: [
    {
      step: '01',
      title: 'Conversa',
      description:
        'Alinhamento inicial para entender seu objetivo, o contexto do negócio e o que precisa ser resolvido.',
    },
    {
      step: '02',
      title: 'Proposta',
      description:
        'Definição clara de escopo, arquitetura, prazos e etapas antes do início do desenvolvimento.',
    },
    {
      step: '03',
      title: 'Desenvolvimento',
      description:
        'Construção iterativa da interface e do sistema, com entregas contínuas para validação.',
    },
    {
      step: '04',
      title: 'Entrega',
      description:
        'Ajustes finais, publicação e entrega da solução pronta para uso real no dia a dia.',
    },
  ] satisfies ProcessStep[],
};

export const STACK_CONTENT = {
  sectionNumber: '05',
  eyebrow: 'Stack & Ferramentas',
  title: 'As ferramentas por trás das soluções.',
  subtitle:
    'Tecnologias escolhidas pela confiabilidade, velocidade de entrega e manutenção limpa.',
  groups: [
    {
      id: 'frontend',
      title: 'Frontend',
      items: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      items: ['Python', 'Django', 'Django REST Framework'],
    },
    {
      id: 'database',
      title: 'Database',
      items: ['PostgreSQL', 'MySQL', 'SQLite'],
    },
    {
      id: 'design-tools',
      title: 'Design & Ferramentas',
      items: ['Figma', 'Tailwind CSS', 'Git', 'GitHub'],
    },
  ] satisfies StackGroup[],
};

export const STACK_MARQUEE_ITEMS = [
  'REACT',
  'NEXT.JS',
  'PYTHON',
  'DJANGO',
  'POSTGRESQL',
  'FIGMA',
  'TAILWIND CSS',
  'GIT',
];

export const CONTACT_CONTENT = {
  sectionNumber: '06',
  eyebrow: 'Vamos conversar',
  title: 'Tem uma ideia? Vamos tirar do papel.',
  subtitle:
    'Se você precisa desenvolver um sistema, criar uma experiência web ou estruturar um produto digital, fale diretamente comigo.',
  instagramHandle: '@oliveirawxl',
  instagramUrl: 'https://instagram.com/oliveirawxl',
  email: 'eduardooliveira7.dev@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/eduardo-oliveira7/',
  githubUrl: 'https://github.com/Edu-oliveira7',
};
