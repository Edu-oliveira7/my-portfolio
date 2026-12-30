export interface NavLink {
  label: string;
  href: string;
}

export interface HeroHighlight {
  label: string;
  value: string;
}

export interface ServiceItem {
  number: string;
  category: string;
  title: string;
  description: string;
  deliverables: string[];
  variant: 'featured' | 'accent' | 'standard';
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  filterGroup: 'sistemas' | 'web';
  role: string;
  title: string;
  urlLabel: string;
  liveUrl?: string;
  description: string;
  fullSummary: string;
  highlights: string[];
  technologies: string[];
  screenshotUrl?: string;
  screenshotAlt?: string;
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
  { label: 'Projetos', href: '#projetos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Stack', href: '#stack' },
];

export const HERO_CONTENT = {
  titleLines: ['Transformando', 'ideias em', 'soluções', 'digitais.'],
  highlightWord: 'soluções',
  subtitle:
    'Desenvolvedor Full-Stack & UI/UX. Projeto e construo sistemas sob medida, aplicações web rápidas e interfaces claras para uso real.',
  primaryCta: 'Explorar projetos',
  secondaryCta: 'Vamos conversar',
  portraitBadge: {
    name: 'Eduardo Oliveira',
    role: 'Full-Stack · UI/UX · Sistemas',
  },
  highlights: [
    { label: 'Foco principal', value: 'Sistemas & Web Apps' },
    { label: 'Stack base', value: 'React · Next.js · Django' },
    { label: 'Entrega', value: 'Do design à produção' },
  ] satisfies HeroHighlight[],
};

export const HERO_MARQUEE_ITEMS = [
  'SISTEMAS SOB MEDIDA',
  'APLICAÇÕES WEB',
  'DESIGN UI/UX',
  'DASHBOARDS',
  'LANDING PAGES',
];

export const PROJECTS_CONTENT: {
  sectionNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ProjectItem[];
} = {
  sectionNumber: '01',
  eyebrow: 'Trabalhos selecionados',
  title: 'Ideias que ganharam forma.',
  subtitle:
    'Projetos desenvolvidos com foco em clareza visual, fluxos bem resolvidos e código sólido.',
  items: [
    {
      id: 'avengers-doomsday',
      number: '01',
      category: 'Landing Page',
      filterGroup: 'web',
      role: 'Frontend & Motion',
      title: 'Avengers: Doomsday',
      urlLabel: 'doomdays-site.vercel.app',
      liveUrl: 'https://doomdays-site.vercel.app/',
      description:
        'Experiência web imersiva centrada na ascensão do Doutor Destino, com estética sombria em obsidiana, aço escovado e verde esmeralda.',
      fullSummary:
        'Conceito web cinematográfico dedicado ao universo de Avengers: Doomsday (projeto conceitual de fã sem fins lucrativos). Reúne introdução com névoa esmeralda, hero com parallax independente em camadas, ruptura dimensional, dossiê em 5 pilares com spotlight reativo e modal acessível por teclado, sequência pinned no Multiverso e linha do tempo interativa do MCU até Doomsday.',
      highlights: [
        'Introdução cinematográfica e parallax multi-camada sincronizado com Lenis + GSAP ScrollTrigger',
        'Sequência pinned no Multiverso e timeline interativa responsiva de Homem de Ferro (2008) até Doomsday',
        'Dossiê Modal acessível por teclado (Esc e setas) preservando a rolagem e suporte a prefers-reduced-motion',
      ],
      technologies: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'GSAP 3', 'ScrollTrigger', 'Lenis'],
      screenshotUrl: '/assets/projects/avengers-doomsday.jpg',
      screenshotAlt: 'Hero da landing page Avengers: Doomsday com o Doutor Destino e título metálico sobre névoa esmeralda',
    },
    {
      id: 'seorganize',
      number: '02',
      category: 'Sistema Web',
      filterGroup: 'sistemas',
      role: 'Full-Stack & UI/UX',
      title: 'SeOrganize',
      urlLabel: 'seorganize.app · Sistema web',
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
    },
    {
      id: 'f1-react',
      number: '03',
      category: 'Experiência Web',
      filterGroup: 'web',
      role: 'Frontend & Arquitetura SPA',
      title: 'F1 React',
      urlLabel: 'f1-react.app · Experiência web',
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
      screenshotUrl: '/assets/projects/f1-react.webp',
      screenshotAlt: 'Interface do projeto F1 React com cabeçalho Fórmula 1 e temporada 2026',
    },
    {
      id: 'mapa-da-jornada',
      number: '04',
      category: 'Aplicação Web',
      filterGroup: 'sistemas',
      role: 'Frontend & Scrum Master',
      title: 'Mapa da Jornada',
      urlLabel: 'mapadajornada.app · Aplicação web',
      description:
        'Aplicação web voltada ao acompanhamento de etapas e experiência do usuário, com atuação direta no Frontend e facilitação ágil como Scrum Master.',
      fullSummary:
        'No Mapa da Jornada, atuei simultaneamente na construção das interfaces em Tailwind CSS integradas ao ecossistema Python/Django e na facilitação do time como Scrum Master, mantendo entregas organizadas e foco no usuário.',
      highlights: [
        'Desenvolvimento de interface voltada à clareza de etapas',
        'Integração Frontend com templates e rotas Django',
        'Facilitação ágil de sprints e alinhamento como Scrum Master',
      ],
      technologies: ['Python', 'Django', 'Tailwind CSS'],
      screenshotUrl: '/assets/projects/mapa-da-jornada.webp',
      screenshotAlt: 'Interface do projeto Mapa da Jornada com visualização das etapas',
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
      variant: 'featured',
    },
    {
      number: '02',
      category: 'Web & Presença Digital',
      title: 'Sites e experiências web',
      description:
        'Sites institucionais, landing pages e aplicações responsivas modernas pensadas para converter.',
      deliverables: ['Sites institucionais', 'Landing pages', 'Portfólios', 'Páginas comerciais'],
      variant: 'accent',
    },
    {
      number: '03',
      category: 'Design de produto',
      title: 'UI/UX e Interfaces',
      description:
        'Interfaces organizadas, prototipação e fluxos intuitivos centrados em quem usa.',
      deliverables: ['Design de interfaces', 'Prototipação', 'Wireframes', 'Melhoria de UX'],
      variant: 'standard',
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
      variant: 'standard',
    },
  ] satisfies ServiceItem[],
};

export const PROCESS_CONTENT = {
  eyebrow: 'Fluxo de trabalho',
  title: 'Do primeiro contato à entrega.',
  subtitle: 'Um fluxo direto para você acompanhar cada etapa com previsibilidade.',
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

export const ABOUT_CONTENT = {
  sectionNumber: '03',
  eyebrow: 'Quem está por trás',
  title: 'Tecnologia, criatividade e propósito.',
  name: 'Eduardo Oliveira',
  roleLabel: 'Produto · Sistemas · Interface',
  photoUrl: '/assets/eduardo.webp',
  bio: 'Sou Eduardo Oliveira, desenvolvedor focado em transformar problemas e ideias em produtos digitais. Trabalho com desenvolvimento web, construção de sistemas e design de interfaces.',
  bioSecondary:
    'Gosto de entender o contexto antes de programar, pensar na experiência de quem vai utilizar e construir soluções que façam sentido tanto visualmente quanto funcionalmente.',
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

export const STACK_CONTENT = {
  sectionNumber: '04',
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
  sectionNumber: '05',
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
