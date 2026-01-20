import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import { Code2, Lightbulb, Users, Target } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Desenvolvimento",
    description: "Sistemas web e mobile eficientes",
  },
  {
    icon: Lightbulb,
    title: "Inovação",
    description: "Soluções tecnológicas criativas",
  },
  {
    icon: Users,
    title: "Colaboração",
    description: "Trabalho em equipa eficaz",
  },
  {
    icon: Target,
    title: "Impacto",
    description: "Tecnologia para o bem social",
  },
];

export const AboutSection = () => {
  return (
    <SectionWrapper id="sobre" className="relative">
      <SectionTitle
        title="Sobre Mim"
        subtitle="Desenvolvedor apaixonado por criar soluções que fazem a diferença."
      />

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4 sm:space-y-6"
        >
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Desenvolvedor de software com experiência no desenvolvimento de sistemas e foco na criação de 
            <span className="text-foreground font-medium"> soluções tecnológicas eficientes, seguras e sustentáveis</span>.
          </p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Entrego <span className="text-foreground font-medium">compromisso e qualidade</span>, boas práticas e trabalho colaborativo, 
            contribuindo para resultados consistentes.
          </p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Tenho como objectivo aplicar a tecnologia para gerar 
            <span className="text-primary font-medium"> impacto positivo</span>, apoiar a inovação e contribuir para o 
            <span className="text-primary font-medium"> desenvolvimento da sociedade moçambicana</span>.
          </p>

          {/* Location Badge */}
          <div className="pt-2 sm:pt-4">
            <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass text-sm">
              <span className="text-lg sm:text-xl">🇲🇿</span>
              <span className="text-muted-foreground">Maputo, Moçambique</span>
            </span>
          </div>
        </motion.div>

        {/* Highlights Grid - 2x2 on mobile, stays 2x2 */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 gap-3 sm:gap-4"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-4 sm:p-6 rounded-xl sm:rounded-2xl glass group cursor-default"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1 text-sm sm:text-base">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
