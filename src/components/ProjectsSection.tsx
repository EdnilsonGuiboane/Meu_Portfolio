import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import { ExternalLink, Github, Layers, Brain, HeartPulse } from "lucide-react";

const projects = [
  {
    title: "SyncBoard",
    description: "Ferramenta colaborativa inspirada no Microsoft Loop para gestão de tarefas e documentos em tempo real.",
    icon: Layers,
    tags: ["React", "TypeScript", "Real-time", "Colaboração"],
    gradient: "from-cyan-500/20 to-blue-500/20",
    accentColor: "text-cyan-400",
  },
  {
    title: "AI-Interview",
    description: "Plataforma de preparação para entrevistas com IA. Feedback em tempo real e análise de desempenho para melhorar suas habilidades.",
    icon: Brain,
    tags: ["Next.js", "AI/ML", "OpenAI", "Analytics"],
    gradient: "from-violet-500/20 to-purple-500/20",
    accentColor: "text-violet-400",
  },
  {
    title: "PatientPlus",
    description: "Sistema completo de gestão de pacientes com agendamento, registos médicos e módulo de faturação.",
    icon: HeartPulse,
    tags: ["React", "Node.js", "PostgreSQL", "Healthcare"],
    gradient: "from-emerald-500/20 to-teal-500/20",
    accentColor: "text-emerald-400",
  },
];

export const ProjectsSection = () => {
  return (
    <SectionWrapper id="projetos">
      <SectionTitle
        title="Projetos"
        subtitle="Algumas das soluções que desenvolvi para resolver problemas reais."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{ y: -8 }}
            className="group relative"
          >
            <div className="relative p-6 rounded-2xl glass overflow-hidden h-full">
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className={`w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors`}
                >
                  <project.icon className={`w-7 h-7 ${project.accentColor}`} />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-secondary/50 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    Ver Projeto
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-lg glass text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Ver código"
                  >
                    <Github size={18} />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
