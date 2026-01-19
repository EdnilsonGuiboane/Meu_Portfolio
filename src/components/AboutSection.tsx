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

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <p className="text-lg text-muted-foreground leading-relaxed">
            Desenvolvedor de software com experiência no desenvolvimento de sistemas e foco na criação de 
            <span className="text-foreground font-medium"> soluções tecnológicas eficientes, seguras e sustentáveis</span>.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Entrego <span className="text-foreground font-medium">compromisso e qualidade</span>, boas práticas e trabalho colaborativo, 
            contribuindo para resultados consistentes.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Tenho como objectivo aplicar a tecnologia para gerar 
            <span className="text-primary font-medium"> impacto positivo</span>, apoiar a inovação e contribuir para o 
            <span className="text-primary font-medium"> desenvolvimento da sociedade moçambicana</span>.
          </p>

          {/* Location Badge */}
          <div className="pt-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
              <span className="text-xl">🇲🇿</span>
              <span className="text-muted-foreground">Maputo, Moçambique</span>
            </span>
          </div>
        </motion.div>

        {/* Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 gap-4"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-6 rounded-2xl glass group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
