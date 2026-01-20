import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

export const ProjectsSection = () => {
  return (
    <SectionWrapper id="projetos">
      <SectionTitle
        title="Projetos"
        subtitle="Algumas das soluções que desenvolvi para resolver problemas reais."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {projects.map((project, index) => {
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
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Content */}
                <div className="relative z-10 flex flex-col flex-1">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-primary/10 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-primary/20 transition-colors`}
                  >
                    <Icon className={`w-5 h-5 sm:w-7 sm:h-7 ${project.accentColor}`} />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 flex-1">
                    {project.shortDescription}
                  </p>

                  {/* Tags */}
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

                  {/* Actions */}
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
    </SectionWrapper>
  );
};
