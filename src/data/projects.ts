import { Layers, Brain, HeartPulse, LucideIcon, Sparkles, Wallet, Shield, Building2 } from "lucide-react";

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: LucideIcon;
  tags: string[];
  gradient: string;
  accentColor: string;
  features: string[];
  techStack: {
    category: string;
    items: string[];
  }[];
  challenges: string[];
  outcomes: string[];
  demoUrl?: string;
  githubUrl?: string;
  screenshots: {
    title: string;
    description: string;
  }[];
  // New fields for website projects
  projectType: "personal" | "client";
  status?: "negotiation" | "proposal" | "evaluation" | "completed";
  statusLabel?: string;
  liveUrl?: string;
  thumbnail?: string;
}

export const projects: Project[] = [
  // Personal/Tech Projects
  {
    id: "syncboard",
    title: "SyncBoard",
    shortDescription: "Ferramenta colaborativa inspirada no Microsoft Loop para gestão de tarefas e documentos em tempo real.",
    fullDescription: "SyncBoard é uma plataforma colaborativa moderna que permite equipas trabalharem juntas em tempo real. Inspirada no Microsoft Loop, oferece uma experiência fluida para gestão de tarefas, documentos e comunicação, tudo num único espaço de trabalho sincronizado.",
    icon: Layers,
    tags: ["React", "TypeScript", "Real-time", "Colaboração"],
    gradient: "from-cyan-500/20 to-blue-500/20",
    accentColor: "text-cyan-400",
    projectType: "personal",
    features: [
      "Edição colaborativa em tempo real com múltiplos utilizadores",
      "Sistema de tarefas com arrastar e soltar (drag & drop)",
      "Notificações em tempo real e menções de utilizadores",
      "Espaços de trabalho organizados por projectos",
      "Histórico de alterações e versões de documentos",
      "Integração com calendário e lembretes"
    ],
    techStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
      { category: "Backend", items: ["Node.js", "Socket.io", "Express"] },
      { category: "Base de Dados", items: ["PostgreSQL", "Redis"] },
      { category: "Infraestrutura", items: ["Docker", "AWS", "CI/CD"] }
    ],
    challenges: [
      "Implementar sincronização em tempo real sem conflitos de dados",
      "Optimizar performance para múltiplos utilizadores simultâneos",
      "Criar uma UI intuitiva para gestão complexa de tarefas"
    ],
    outcomes: [
      "Redução de 40% no tempo de coordenação de equipas",
      "Interface intuitiva com curva de aprendizagem mínima",
      "Arquitectura escalável para suportar milhares de utilizadores"
    ],
    screenshots: [
      { title: "Dashboard Principal", description: "Visão geral do espaço de trabalho com tarefas e documentos" },
      { title: "Editor Colaborativo", description: "Edição em tempo real com cursores de múltiplos utilizadores" },
      { title: "Gestão de Tarefas", description: "Quadro Kanban com arrastar e soltar" }
    ]
  },
  {
    id: "ai-interview",
    title: "AI-Interview",
    shortDescription: "Plataforma de preparação para entrevistas com IA. Feedback em tempo real e análise de desempenho.",
    fullDescription: "AI-Interview é uma plataforma inovadora que utiliza inteligência artificial para ajudar candidatos a prepararem-se para entrevistas de emprego. Com feedback em tempo real, análise de linguagem corporal e simulações realistas, os utilizadores podem praticar e melhorar as suas competências.",
    icon: Brain,
    tags: ["Next.js", "AI/ML", "OpenAI", "Analytics"],
    gradient: "from-violet-500/20 to-purple-500/20",
    accentColor: "text-violet-400",
    projectType: "personal",
    features: [
      "Simulação de entrevistas com IA conversacional",
      "Análise de tom de voz e confiança em tempo real",
      "Banco de perguntas por indústria e cargo",
      "Relatórios detalhados de desempenho",
      "Sugestões personalizadas de melhoria",
      "Histórico de práticas e evolução"
    ],
    techStack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"] },
      { category: "Backend", items: ["Node.js", "Python", "FastAPI"] },
      { category: "IA/ML", items: ["OpenAI GPT-4", "Whisper", "TensorFlow"] },
      { category: "Base de Dados", items: ["MongoDB", "Redis"] }
    ],
    challenges: [
      "Integrar múltiplos modelos de IA para análise multimodal",
      "Garantir baixa latência para feedback em tempo real",
      "Criar métricas significativas de desempenho"
    ],
    outcomes: [
      "85% dos utilizadores reportaram maior confiança em entrevistas",
      "Tempo médio de preparação reduzido em 60%",
      "Taxa de sucesso em entrevistas aumentou 45%"
    ],
    screenshots: [
      { title: "Simulação de Entrevista", description: "Interface de prática com feedback visual em tempo real" },
      { title: "Dashboard de Análise", description: "Métricas detalhadas de desempenho e evolução" },
      { title: "Relatório de Sessão", description: "Análise completa com sugestões de melhoria" }
    ]
  },
  {
    id: "patientplus",
    title: "PatientPlus",
    shortDescription: "Sistema completo de gestão de pacientes com agendamento, registos médicos e faturação.",
    fullDescription: "PatientPlus é um sistema de gestão hospitalar completo desenvolvido para clínicas e hospitais. Oferece uma solução integrada para agendamento de consultas, gestão de registos médicos electrónicos, faturação e relatórios administrativos, tudo numa interface moderna e intuitiva.",
    icon: HeartPulse,
    tags: ["React", "Node.js", "PostgreSQL", "Healthcare"],
    gradient: "from-emerald-500/20 to-teal-500/20",
    accentColor: "text-emerald-400",
    projectType: "personal",
    features: [
      "Agendamento inteligente de consultas com gestão de disponibilidade",
      "Registos médicos electrónicos (EMR) completos",
      "Sistema de prescrição electrónica",
      "Módulo de faturação e gestão financeira",
      "Relatórios e analytics administrativos",
      "Portal do paciente para acesso a informações"
    ],
    techStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Material-UI", "Redux"] },
      { category: "Backend", items: ["Node.js", "Express", "GraphQL"] },
      { category: "Base de Dados", items: ["PostgreSQL", "Elasticsearch"] },
      { category: "Segurança", items: ["OAuth 2.0", "Encriptação AES-256", "HIPAA Compliance"] }
    ],
    challenges: [
      "Garantir conformidade com regulamentos de saúde (HIPAA)",
      "Implementar segurança robusta para dados sensíveis",
      "Integrar com sistemas legados de hospitais"
    ],
    outcomes: [
      "Digitalização completa de processos em 3 clínicas",
      "Redução de 70% em erros de agendamento",
      "Conformidade total com normas de protecção de dados"
    ],
    screenshots: [
      { title: "Dashboard Médico", description: "Visão geral de pacientes, consultas e alertas" },
      { title: "Registo de Paciente", description: "Histórico médico completo e notas clínicas" },
      { title: "Agenda de Consultas", description: "Calendário interactivo com gestão de horários" }
    ]
  },
  // Client Website Projects
  {
    id: "nivaldo-thierry",
    title: "Nivaldo Thierry",
    shortDescription: "Website de apresentação para marca de moda premium underwear e loungewear com design moderno e foco em branding.",
    fullDescription: "Website de apresentação para a marca Nivaldo Thierry, dedicada à moda premium underwear e loungewear com ênfase em estilo e conforto. A página apresenta design moderno, foco em identidade visual da marca, tipografia forte e organização de seções que facilitam a compreensão do produto e valores premium da marca.",
    icon: Sparkles,
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    gradient: "from-pink-500/20 to-purple-500/20",
    accentColor: "text-pink-400",
    projectType: "client",
    status: "negotiation",
    statusLabel: "Em Negociação",
    liveUrl: "https://website-nivaldo.vercel.app/",
    features: [
      "Design moderno e premium alinhado à identidade da marca",
      "Galeria de produtos com animações suaves",
      "Secções organizadas para storytelling da marca",
      "Layout responsivo para todos os dispositivos",
      "Optimização de performance e SEO"
    ],
    techStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
      { category: "Deploy", items: ["Vercel", "CI/CD"] }
    ],
    challenges: [
      "Transmitir a essência premium da marca através do design",
      "Equilibrar estética minimalista com conteúdo informativo",
      "Garantir carregamento rápido de imagens de alta qualidade"
    ],
    outcomes: [
      "Design aprovado pelo cliente na primeira apresentação",
      "Website responsivo e optimizado para conversão",
      "Proposta em fase de negociação comercial"
    ],
    screenshots: [
      { title: "Homepage", description: "Landing page com hero section impactante" },
      { title: "Catálogo", description: "Apresentação de produtos com design elegante" }
    ]
  },
  {
    id: "mybucks-banking",
    title: "MyBucks Banking Corporation",
    shortDescription: "Website institucional financeiro que transmite confiança e credibilidade com foco em conversão de leads.",
    fullDescription: "Website institucional criado como proposta para MyBucks Banking Corporation, um parceiro financeiro que transmite confiança e seriedade para públicos corporativos e individuais. O design destaca serviços bancários, credibilidade financeira e estrutura informacional clara, com hierarquia visual forte e foco em conversão de leads.",
    icon: Wallet,
    tags: ["React", "TypeScript", "Tailwind CSS", "Responsive"],
    gradient: "from-emerald-500/20 to-teal-500/20",
    accentColor: "text-emerald-400",
    projectType: "client",
    status: "proposal",
    statusLabel: "Proposta em Discussão",
    liveUrl: "https://website-mbc.vercel.app/",
    features: [
      "Design corporativo que transmite confiança e segurança",
      "Apresentação clara de serviços financeiros",
      "Formulários de contacto optimizados para leads",
      "Secção de FAQ e suporte ao cliente",
      "Integração com sistemas de CRM"
    ],
    techStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { category: "UX/UI", items: ["Design System", "Acessibilidade WCAG"] },
      { category: "Deploy", items: ["Vercel"] }
    ],
    challenges: [
      "Criar design que transmita segurança e profissionalismo",
      "Estruturar informação financeira complexa de forma clara",
      "Optimizar para diferentes perfis de utilizadores"
    ],
    outcomes: [
      "Proposta apresentada com feedback positivo",
      "Design alinhado com padrões do sector financeiro",
      "Em discussão para fase de implementação"
    ],
    screenshots: [
      { title: "Homepage", description: "Design corporativo com foco em credibilidade" },
      { title: "Serviços", description: "Apresentação detalhada de produtos bancários" }
    ]
  },
  {
    id: "ssprm",
    title: "SSPRM – Serviços Sociais da PRM",
    shortDescription: "Website institucional governamental para os Serviços Sociais da Polícia da República de Moçambique.",
    fullDescription: "Projeto de website institucional para os Serviços Sociais da Polícia da República de Moçambique (SSPRM), organização pública com missão social e apoio aos membros da PRM. O layout enfatiza acessibilidade, seções de serviços sociais, missão e visão institucional, além de apresentar uma estrutura comunicacional formal e profissional.",
    icon: Shield,
    tags: ["React", "TypeScript", "Tailwind CSS", "Acessibilidade"],
    gradient: "from-blue-500/20 to-indigo-500/20",
    accentColor: "text-blue-400",
    projectType: "client",
    status: "evaluation",
    statusLabel: "Em Avaliação",
    liveUrl: "https://website-ssprm-mint-gov.vercel.app/",
    features: [
      "Layout institucional formal e profissional",
      "Secções claras de missão, visão e serviços",
      "Acessibilidade para diferentes públicos",
      "Portal de informações para membros",
      "Design adaptado a instituições governamentais"
    ],
    techStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { category: "Acessibilidade", items: ["WCAG 2.1", "Screen Reader Compatible"] },
      { category: "Deploy", items: ["Vercel"] }
    ],
    challenges: [
      "Adaptar design moderno a contexto institucional formal",
      "Garantir acessibilidade para públicos diversos",
      "Comunicar serviços sociais de forma clara e directa"
    ],
    outcomes: [
      "Proposta apresentada e em fase de avaliação",
      "Design que equilibra modernidade e formalidade",
      "Estrutura preparada para expansão de conteúdos"
    ],
    screenshots: [
      { title: "Homepage", description: "Portal institucional com navegação clara" },
      { title: "Serviços", description: "Apresentação de benefícios e apoios disponíveis" }
    ]
  },
  {
    id: "cg-business",
    title: "CG Business, Lda",
    shortDescription: "Website corporativo de tecnologia e microcrédito para PMEs em Moçambique. Projeto finalizado e entregue.",
    fullDescription: "Website corporativo da CG Business, Lda, empresa de tecnologia e serviços de microcrédito e apoio ao empreendedorismo em Moçambique. O site atua como ponto de acesso às linhas de crédito, serviços de microfinanciamento e soluções empresariais para pequenos e médios negócios.",
    icon: Building2,
    tags: ["React", "TypeScript", "Tailwind CSS", "SEO"],
    gradient: "from-amber-500/20 to-orange-500/20",
    accentColor: "text-amber-400",
    projectType: "client",
    status: "completed",
    statusLabel: "Finalizado e Pago",
    liveUrl: "https://cgbusiness.co.mz/",
    features: [
      "Apresentação de linhas de crédito e financiamento",
      "Portal informativo para empreendedores",
      "Formulários de candidatura a crédito",
      "Secção de produtos como Choice Empreendedor",
      "Optimização SEO para mercado moçambicano"
    ],
    techStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { category: "SEO", items: ["Meta Tags", "Schema.org", "Sitemap"] },
      { category: "Deploy", items: ["Domínio próprio", "SSL"] }
    ],
    challenges: [
      "Comunicar produtos financeiros de forma acessível",
      "Criar confiança para público de PMEs",
      "Optimizar para conexões de internet variáveis"
    ],
    outcomes: [
      "Projeto entregue e aprovado pelo cliente",
      "Website em produção com domínio próprio",
      "Cliente satisfeito com resultado final"
    ],
    screenshots: [
      { title: "Homepage", description: "Landing page com serviços principais" },
      { title: "Produtos", description: "Detalhes de linhas de crédito disponíveis" }
    ]
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};
