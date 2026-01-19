import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Desenvolvedor de Software",
    company: "Bolsa de Valores de Moçambique",
    type: "Estágio",
    period: "09/2025 - Presente",
    current: true,
    responsibilities: [
      "Sistema de leilões de Obrigações do Tesouro",
      "Sistema interno de Gestão de Documentos",
      "Correção de bugs e melhorias em produção",
      "Manutenção da Intranet institucional",
      "Desenvolvimento do website institucional",
    ],
  },
  {
    role: "Desenvolvedor Web",
    company: "LinhasGrupo",
    type: "Freelance",
    period: "04/2021 - 08/2021",
    current: false,
    responsibilities: [
      "Projeto MozWeON - plataforma de streaming de música e vídeo",
      "Implementação de telas a partir de designs Figma (UX/UI)",
    ],
  },
];

export const ExperienceSection = () => {
  return (
    <SectionWrapper id="experiencia" className="relative">
      <SectionTitle
        title="Experiência"
        subtitle="Minha jornada profissional no mundo do desenvolvimento de software."
      />

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

        {/* Experience Items */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-primary glow z-10" />

              {/* Content */}
              <div className={`flex-1 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"} ml-16 md:ml-0`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl glass group"
                >
                  {/* Header */}
                  <div className={`flex items-start gap-4 mb-4 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <div className={index % 2 === 0 ? "md:text-right" : ""}>
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-xs font-medium">
                            Actual
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className={`space-y-2 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    {exp.responsibilities.map((resp, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="text-muted-foreground text-sm flex items-start gap-2"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0 ${index % 2 === 0 ? "md:order-last" : ""}`} />
                        <span>{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
