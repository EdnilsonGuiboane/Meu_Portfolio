import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import { ExternalLink, Github, ArrowRight, Globe } from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "./ui/badge";

const statusStyles = {
  negotiation: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  proposal: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  evaluation: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  completed: "bg-green-500/20 text-green-400 border-green-500/30"
};

export const ProjectsSection = () => {
  const personalProjects = projects.filter(p => p.projectType === "personal");
  const clientProjects = projects.filter(p => p.projectType === "client");

  return (
    <SectionWrapper id="projetos">
      <SectionTitle
        title="Projetos"
        subtitle="Soluções que desenvolvi — desde projectos pessoais a websites para clientes reais."
      />

      {/* Personal Projects */}
      <motion.h3
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex items-center gap-2"
      >
        <span className="w-2 h-2 rounded-full bg-primary" />
        Projectos Pessoais & Tech
      </motion.h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
        {personalProjects.map((project, index) => {
          const Icon = project.icon;
          
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="relative p-4 sm:p-6 rounded-xl sm:rounded-2xl glass overflow-hidden h-full flex flex-col">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10 flex flex-col flex-1">
                  <motion.div
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-primary/10 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-primary/20 transition-colors"
                  >
                    <Icon className={`w-5 h-5 sm:w-7 sm:h-7 ${project.accentColor}`} />
                  </motion.div>

                  <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 flex-1">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-secondary/50 text-[10px] sm:text-xs font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-secondary/50 text-[10px] sm:text-xs font-medium text-muted-foreground">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <Link to={`/projeto/${project.id}`}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-medium"
                      >
                        Ver Detalhes
                        <ArrowRight size={14} className="sm:w-4 sm:h-4" />
                      </motion.button>
                    </Link>
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-1.5 sm:p-2 rounded-lg glass text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Ver código"
                      >
                        <Github size={16} className="sm:w-[18px] sm:h-[18px]" />
                      </motion.a>
                    )}
                    {project.demoUrl && (
                      <motion.a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-1.5 sm:p-2 rounded-lg glass text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Ver demo"
                      >
                        <ExternalLink size={16} className="sm:w-[18px] sm:h-[18px]" />
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Client Website Projects */}
      <motion.h3
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex items-center gap-2"
      >
        <span className="w-2 h-2 rounded-full bg-green-500" />
        Websites para Clientes
      </motion.h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {clientProjects.map((project, index) => {
          const Icon = project.icon;
          
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-full p-5 sm:p-6 rounded-xl sm:rounded-2xl glass overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0"
                      >
                        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${project.accentColor}`} />
                      </motion.div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold group-hover:text-primary transition-colors line-clamp-1">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          Website {project.status === "completed" ? "Corporativo" : "Institucional"}
                        </p>
                      </div>
                    </div>
                    
                    {project.status && project.statusLabel && (
                      <Badge 
                        className={`shrink-0 text-[10px] sm:text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 border ${statusStyles[project.status]}`}
                      >
                        {project.statusLabel}
                      </Badge>
                    )}
                  </div>

                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                    {project.tags.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-secondary/50 text-[10px] sm:text-xs font-medium text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <Link to={`/projeto/${project.id}`}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-primary/10 text-primary text-xs sm:text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        Ver Detalhes
                        <ArrowRight size={14} className="sm:w-4 sm:h-4" />
                      </motion.button>
                    </Link>
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg glass text-muted-foreground hover:text-foreground text-xs sm:text-sm font-medium transition-colors"
                      >
                        <Globe size={14} className="sm:w-4 sm:h-4" />
                        Ver Online
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-10 sm:mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
      >
        {[
          { label: "Projectos Tech", value: personalProjects.length.toString(), icon: "💻" },
          { label: "Websites Cliente", value: clientProjects.length.toString(), icon: "🌐" },
          { label: "Finalizados", value: clientProjects.filter(p => p.status === "completed").length.toString(), icon: "✓" },
          { label: "Em Negociação", value: clientProjects.filter(p => p.status !== "completed").length.toString(), icon: "📋" }
        ].map((stat) => (
          <div
            key={stat.label}
            className="p-3 sm:p-4 rounded-xl glass text-center"
          >
            <span className="text-lg sm:text-2xl mb-1 block">{stat.icon}</span>
            <span className="text-xl sm:text-2xl font-bold text-primary block">{stat.value}</span>
            <span className="text-[10px] sm:text-xs text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};
