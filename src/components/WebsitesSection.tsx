import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import { ExternalLink, Globe, Sparkles, Building2, Shield, Wallet } from "lucide-react";
import { Badge } from "./ui/badge";

interface WebsiteProject {
  id: string;
  title: string;
  description: string;
  link: string;
  technologies: string[];
  status: "negotiation" | "proposal" | "evaluation" | "completed";
  statusLabel: string;
  type: string;
  icon: React.ElementType;
  gradient: string;
}

const websiteProjects: WebsiteProject[] = [
  {
    id: "nivaldo-thierry",
    title: "Nivaldo Thierry",
    description: "Website de apresentação para marca de moda premium underwear e loungewear. Design moderno com foco em identidade visual, tipografia forte e experiência do usuário premium.",
    link: "https://website-nivaldo.vercel.app/",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "negotiation",
    statusLabel: "Em Negociação",
    type: "Website Institucional de Marca",
    icon: Sparkles,
    gradient: "from-pink-500/20 to-purple-500/20"
  },
  {
    id: "mybucks-banking",
    title: "MyBucks Banking Corporation",
    description: "Website institucional para parceiro financeiro que transmite confiança e seriedade. Design com hierarquia visual forte, foco em conversão de leads e credibilidade financeira.",
    link: "https://website-mbc.vercel.app/",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    status: "proposal",
    statusLabel: "Proposta em Discussão",
    type: "Website Empresarial Financeiro",
    icon: Wallet,
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    id: "ssprm",
    title: "SSPRM – Serviços Sociais da PRM",
    description: "Website institucional para os Serviços Sociais da Polícia da República de Moçambique. Layout acessível com estrutura comunicacional formal e profissional.",
    link: "https://website-ssprm-mint-gov.vercel.app/",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Acessibilidade"],
    status: "evaluation",
    statusLabel: "Em Avaliação",
    type: "Website Institucional Governamental",
    icon: Shield,
    gradient: "from-blue-500/20 to-indigo-500/20"
  },
  {
    id: "cg-business",
    title: "CG Business, Lda",
    description: "Website corporativo de tecnologia e microcrédito. Plataforma de acesso a linhas de crédito, microfinanciamento e soluções empresariais para PMEs em Moçambique.",
    link: "https://cgbusiness.co.mz/",
    technologies: ["React", "TypeScript", "Tailwind CSS", "SEO Optimizado"],
    status: "completed",
    statusLabel: "Finalizado e Pago",
    type: "Website Corporativo Funcional",
    icon: Building2,
    gradient: "from-amber-500/20 to-orange-500/20"
  }
];

const statusStyles = {
  negotiation: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  proposal: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  evaluation: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  completed: "bg-green-500/20 text-green-400 border-green-500/30"
};

export const WebsitesSection = () => {
  return (
    <SectionWrapper id="websites">
      <SectionTitle
        title="Websites Desenvolvidos"
        subtitle="Projetos reais de websites que projetei e deployei para diferentes nichos e clientes."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {websiteProjects.map((project, index) => {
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
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0"
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      </motion.div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold group-hover:text-primary transition-colors line-clamp-1">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          {project.type}
                        </p>
                      </div>
                    </div>
                    
                    {/* Status Badge */}
                    <Badge 
                      className={`shrink-0 text-[10px] sm:text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 border ${statusStyles[project.status]}`}
                    >
                      {project.statusLabel}
                    </Badge>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-secondary/50 text-[10px] sm:text-xs font-medium text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Link Button */}
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 w-full py-2.5 sm:py-3 rounded-lg bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary text-xs sm:text-sm font-medium transition-colors"
                  >
                    <Globe size={14} className="sm:w-4 sm:h-4" />
                    Ver Projeto
                    <ExternalLink size={12} className="sm:w-3.5 sm:h-3.5" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-8 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
      >
        {[
          { label: "Projetos Finalizados", value: "1", icon: "✓" },
          { label: "Propostas Ativas", value: "3", icon: "📋" },
          { label: "Nichos Diferentes", value: "4", icon: "🎯" },
          { label: "Websites Online", value: "4", icon: "🌐" }
        ].map((stat, index) => (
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
