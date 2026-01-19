import { Layers, Brain, HeartPulse, LucideIcon } from "lucide-react";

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
}

export const projects: Project[] = [
  {
    id: "syncboard",
    title: "SyncBoard",
    shortDescription: "Ferramenta colaborativa inspirada no Microsoft Loop para gestão de tarefas e documentos em tempo real.",
    fullDescription: "SyncBoard é uma plataforma colaborativa moderna que permite equipas trabalharem juntas em tempo real. Inspirada no Microsoft Loop, oferece uma experiência fluida para gestão de tarefas, documentos e comunicação, tudo num único espaço de trabalho sincronizado.",
    icon: Layers,
    tags: ["React", "TypeScript", "Real-time", "Colaboração"],
    gradient: "from-cyan-500/20 to-blue-500/20",
    accentColor: "text-cyan-400",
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
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};
