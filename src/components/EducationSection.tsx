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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -4 }}
          className="p-4 sm:p-6 rounded-xl sm:rounded-2xl glass"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center mb-4 sm:mb-5">
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold mb-2">Formação</h3>
          <p className="text-foreground font-medium mb-1 text-sm sm:text-base">{education.degree}</p>
          <p className="text-muted-foreground text-xs sm:text-sm mb-2">{education.institution}</p>
          <span className="inline-block px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-secondary text-[10px] sm:text-xs font-medium text-muted-foreground">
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
          className="p-4 sm:p-6 rounded-xl sm:rounded-2xl glass"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center mb-4 sm:mb-5">
            <Award className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Certificações</h3>
          <ul className="space-y-2 sm:space-y-3">
            {certifications.map((cert, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 sm:mt-2 shrink-0" />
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
          className="p-4 sm:p-6 rounded-xl sm:rounded-2xl glass sm:col-span-2 lg:col-span-1"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center mb-4 sm:mb-5">
            <Languages className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Idiomas</h3>
          <div className="space-y-3 sm:space-y-4">
            {languages.map((lang, index) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center justify-between"
              >
                <span className="font-medium text-sm sm:text-base">{lang.name}</span>
                <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-secondary text-[10px] sm:text-xs font-medium text-muted-foreground">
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
