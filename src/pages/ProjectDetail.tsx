import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, CheckCircle2, Lightbulb, Target, Code2, Image, Globe } from "lucide-react";
import { getProjectById } from "@/data/projects";
import { ThemeProvider } from "@/hooks/use-theme";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";

const statusStyles = {
  negotiation: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  proposal: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  evaluation: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  completed: "bg-green-500/20 text-green-400 border-green-500/30"
};

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = getProjectById(id || "");

  if (!project) {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Projeto não encontrado</h1>
            <Link to="/" className="text-primary hover:underline">
              Voltar ao início
            </Link>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  const Icon = project.icon;

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <Navigation />
        
        <main className="pt-24 pb-20">
          {/* Hero Section */}
          <section className="relative overflow-hidden">
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-30`} />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
            
            <div className="container max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
              {/* Back Button */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Link
                  to="/#projetos"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 sm:mb-8 text-sm sm:text-base"
                >
                  <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
                  Voltar aos Projetos
                </Link>
              </motion.div>

              <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-start">
                {/* Project Info */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex-1"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-primary/10 flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 sm:w-8 sm:h-8 ${project.accentColor}`} />
                      </div>
                      <div>
                        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold">{project.title}</h1>
                      </div>
                    </div>
                    {project.status && project.statusLabel && (
                      <Badge 
                        className={`self-start sm:self-center text-xs sm:text-sm px-3 py-1 border ${statusStyles[project.status]}`}
                      >
                        {project.statusLabel}
                      </Badge>
                    )}
                  </div>

                  <p className="text-base sm:text-xl text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                    {project.fullDescription}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-secondary text-xs sm:text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 sm:gap-4">
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-primary text-primary-foreground text-sm sm:text-base font-semibold glow"
                      >
                        <Globe size={16} className="sm:w-[18px] sm:h-[18px]" />
                        Ver Website
                      </motion.a>
                    )}
                    {project.demoUrl && (
                      <motion.a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-primary text-primary-foreground text-sm sm:text-base font-semibold glow"
                      >
                        <ExternalLink size={16} className="sm:w-[18px] sm:h-[18px]" />
                        Ver Demo
                      </motion.a>
                    )}
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg glass text-sm sm:text-base font-semibold"
                      >
                        <Github size={16} className="sm:w-[18px] sm:h-[18px]" />
                        Ver Código
                      </motion.a>
                    )}
                    {!project.demoUrl && !project.githubUrl && !project.liveUrl && (
                      <span className="px-4 py-2 rounded-lg bg-secondary/50 text-muted-foreground text-sm">
                        Projeto privado / Em desenvolvimento
                      </span>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-16">
            <div className="container max-w-5xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold">Funcionalidades</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {project.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 rounded-xl glass"
                    >
                      <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Tech Stack Section */}
          <section className="py-16 bg-secondary/20">
            <div className="container max-w-5xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Code2 className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold">Stack Tecnológico</h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {project.techStack.map((stack, index) => (
                    <motion.div
                      key={stack.category}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="p-5 rounded-xl glass"
                    >
                      <h3 className="font-semibold text-primary mb-3">{stack.category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {stack.items.map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1 rounded-lg bg-secondary text-sm"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Screenshots Section */}
          <section className="py-16">
            <div className="container max-w-5xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Image className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold">Screenshots</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {project.screenshots.map((screenshot, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="group"
                    >
                      <div className="aspect-video rounded-xl glass overflow-hidden mb-4 flex items-center justify-center bg-gradient-to-br from-secondary to-secondary/50">
                        <div className="text-center p-4">
                          <div className={`w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3`}>
                            <Icon className={`w-6 h-6 ${project.accentColor}`} />
                          </div>
                          <p className="text-sm text-muted-foreground">Screenshot em breve</p>
                        </div>
                      </div>
                      <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                        {screenshot.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{screenshot.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Challenges & Outcomes */}
          <section className="py-16 bg-secondary/20">
            <div className="container max-w-5xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-12">
                {/* Challenges */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                      <Lightbulb className="w-5 h-5 text-orange-400" />
                    </div>
                    <h2 className="text-2xl font-bold">Desafios</h2>
                  </div>

                  <div className="space-y-4">
                    {project.challenges.map((challenge, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 p-4 rounded-xl glass"
                      >
                        <span className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-muted-foreground">{challenge}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Outcomes */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                      <Target className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h2 className="text-2xl font-bold">Resultados</h2>
                  </div>

                  <div className="space-y-4">
                    {project.outcomes.map((outcome, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 p-4 rounded-xl glass"
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{outcome}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20">
            <div className="container max-w-5xl mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center p-12 rounded-3xl glass relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold mb-4">Gostou deste projeto?</h2>
                  <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                    Estou disponível para discutir como posso ajudar no seu próximo projeto ou ideia.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.a
                      href="/#contacto"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold glow"
                    >
                      Entrar em Contacto
                    </motion.a>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        to="/#projetos"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg glass font-semibold"
                      >
                        Ver Mais Projetos
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default ProjectDetail;
