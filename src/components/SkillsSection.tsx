import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";

const skillCategories = [
  {
    title: "Frontend",
    color: "from-cyan-500 to-blue-500",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    color: "from-emerald-500 to-teal-500",
    skills: ["Java", "PHP", "Node.js"],
  },
  {
    title: "Mobile",
    color: "from-violet-500 to-purple-500",
    skills: ["Flutter", "Dart"],
  },
  {
    title: "Bases de Dados",
    color: "from-orange-500 to-amber-500",
    skills: ["MySQL", "PostgreSQL", "SQL", "Firebase"],
  },
  {
    title: "Ferramentas",
    color: "from-rose-500 to-pink-500",
    skills: ["Git", "GitLab", "Figma", "VS Code"],
  },
];

export const SkillsSection = () => {
  return (
    <SectionWrapper id="skills">
      <SectionTitle
        title="Competências"
        subtitle="Tecnologias e ferramentas que uso para dar vida às ideias."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            whileHover={{ y: -4 }}
            className="p-4 sm:p-6 rounded-xl sm:rounded-2xl glass group"
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-to-r ${category.color}`} />
              <h3 className="text-base sm:text-lg font-semibold">{category.title}</h3>
            </div>

            {/* Skills Grid */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {category.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-md sm:rounded-lg bg-secondary text-xs sm:text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
