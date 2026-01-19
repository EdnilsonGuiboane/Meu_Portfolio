import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import { GraduationCap, Award, Languages } from "lucide-react";

const education = {
  degree: "Licenciatura em Engenharia Informática",
  institution: "Instituto Superior de Ciências e Tecnologia de Moçambique (ISCTEM)",
  period: "03/2019 – 12/2025",
};

const certifications = [
  "Dart & Flutter: The Complete Flutter Development Course (Udemy)",
  "The Ultimate React Course 2024: React, Next.js, Redux (Udemy)",
];

const languages = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Profissional" },
];

export const EducationSection = () => {
  return (
    <SectionWrapper id="educacao">
      <SectionTitle
        title="Educação & Certificações"
        subtitle="Minha formação académica e desenvolvimento profissional contínuo."
      />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -4 }}
          className="lg:col-span-1 p-6 rounded-2xl glass"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
            <GraduationCap className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-2">Formação</h3>
          <p className="text-foreground font-medium mb-1">{education.degree}</p>
          <p className="text-muted-foreground text-sm mb-2">{education.institution}</p>
          <span className="inline-block px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground">
            {education.period}
          </span>
        </motion.div>

        {/* Certifications Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ y: -4 }}
          className="lg:col-span-1 p-6 rounded-2xl glass"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
            <Award className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-4">Certificações</h3>
          <ul className="space-y-3">
            {certifications.map((cert, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <span>{cert}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Languages Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ y: -4 }}
          className="lg:col-span-1 p-6 rounded-2xl glass"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
            <Languages className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-4">Idiomas</h3>
          <div className="space-y-4">
            {languages.map((lang, index) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center justify-between"
              >
                <span className="font-medium">{lang.name}</span>
                <span className="px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground">
                  {lang.level}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
