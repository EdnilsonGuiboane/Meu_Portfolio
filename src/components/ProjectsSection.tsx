import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import { ExternalLink, Github, ArrowRight, Globe, Code, Briefcase } from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "./ui/badge";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { AspectRatio } from "./ui/aspect-ratio";

// Import screenshots
import nivaldoScreenshot from "@/assets/screenshots/nivaldo-thierry.png";
import mybucksScreenshot from "@/assets/screenshots/mybucks-banking.png";
import ssprmScreenshot from "@/assets/screenshots/ssprm.png";
import cgbusinessScreenshot from "@/assets/screenshots/cg-business.png";

const screenshotMap: Record<string, string> = {
  "nivaldo-thierry": nivaldoScreenshot,
  "mybucks-banking": mybucksScreenshot,
  "ssprm": ssprmScreenshot,
  "cg-business": cgbusinessScreenshot,
};

const statusStyles = {
  negotiation: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  proposal: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  evaluation: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  completed: "bg-green-500/20 text-green-400 border-green-500/30"
};

type FilterType = "all" | "personal" | "client";

export const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  
  const personalProjects = projects.filter(p => p.projectType === "personal");
  const clientProjects = projects.filter(p => p.projectType === "client");
  
  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.projectType === activeFilter);

  return (
    <SectionWrapper id="projetos">
      <SectionTitle
        title="Projetos"
        subtitle="Soluções que desenvolvi — desde projectos pessoais a websites para clientes reais."
      />

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex justify-center mb-8 sm:mb-12"
      >
        <Tabs value={activeFilter} onValueChange={(value) => setActiveFilter(value as FilterType)}>
          <TabsList className="bg-secondary/30 backdrop-blur-sm border border-border/50 p-1 h-auto">
            <TabsTrigger 
              value="all" 
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Todos
              <Badge variant="secondary" className="ml-1 px-1.5 py-0 text-[10px] sm:text-xs bg-background/50">
                {projects.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger 
              value="personal" 
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Code size={14} className="hidden sm:block" />
              Pessoais
              <Badge variant="secondary" className="ml-1 px-1.5 py-0 text-[10px] sm:text-xs bg-background/50">
                {personalProjects.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger 
              value="client" 
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Briefcase size={14} className="hidden sm:block" />
              Clientes
              <Badge variant="secondary" className="ml-1 px-1.5 py-0 text-[10px] sm:text-xs bg-background/50">
                {clientProjects.length}
              </Badge>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Show sections based on filter */}
          {(activeFilter === "all" || activeFilter === "personal") && personalProjects.length > 0 && (
            <>
              {activeFilter === "all" && (
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Projectos Pessoais & Tech
                </motion.h3>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
                {(activeFilter === "all" ? personalProjects : filteredProjects.filter(p => p.projectType === "personal")).map((project, index) => {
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
            </>
          )}

          {/* Client Website Projects */}
          {(activeFilter === "all" || activeFilter === "client") && clientProjects.length > 0 && (
            <>
              {activeFilter === "all" && (
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Websites para Clientes
                </motion.h3>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {(activeFilter === "all" ? clientProjects : filteredProjects.filter(p => p.projectType === "client")).map((project, index) => {
                  const Icon = project.icon;
                  const screenshot = screenshotMap[project.id];
                  
                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="group"
                    >
                      <div className="relative h-full rounded-xl sm:rounded-2xl glass overflow-hidden">
                        {/* Screenshot Preview */}
                        {screenshot && (
                          <div className="relative overflow-hidden">
                            <AspectRatio ratio={16 / 9}>
                              <img 
                                src={screenshot} 
                                alt={`Preview de ${project.title}`}
                                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                            </AspectRatio>
                            
                            {/* Status Badge on Image */}
                            {project.status && project.statusLabel && (
                              <Badge 
                                className={`absolute top-3 right-3 text-[10px] sm:text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 border backdrop-blur-sm ${statusStyles[project.status]}`}
                              >
                                {project.statusLabel}
                              </Badge>
                            )}
                          </div>
                        )}

                        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none`} />

                        <div className="relative z-10 p-5 sm:p-6 flex flex-col">
                          <div className="flex items-start gap-3 mb-3">
                            <motion.div
                              whileHover={{ rotate: 5, scale: 1.1 }}
                              className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0"
                            >
                              <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${project.accentColor}`} />
                            </motion.div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-base sm:text-lg font-bold group-hover:text-primary transition-colors line-clamp-1">
                                {project.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-muted-foreground">
                                Website {project.status === "completed" ? "Corporativo" : "Institucional"}
                              </p>
                            </div>
                          </div>

                          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2">
                            {project.shortDescription}
                          </p>

                          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                            {project.tags.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-secondary/50 text-[10px] sm:text-xs font-medium text-muted-foreground"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-2 sm:gap-3 mt-auto">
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
            </>
          )}
        </motion.div>
      </AnimatePresence>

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
