import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import {
  ExternalLink,
  Github,
  ArrowRight,
  Globe,
  Code,
  Briefcase,
  Laptop,
  CheckCircle,
  ClipboardList,
} from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "./ui/badge";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { AspectRatio } from "./ui/aspect-ratio";

// Screenshots
import nivaldoScreenshot from "@/assets/screenshots/nivaldo-thierry.png";
import mybucksScreenshot from "@/assets/screenshots/mybucks-banking.png";
import ssprmScreenshot from "@/assets/screenshots/ssprm.png";
import cgbusinessScreenshot from "@/assets/screenshots/cg-business.png";

const screenshotMap: Record<string, string> = {
  "nivaldo-thierry": nivaldoScreenshot,
  "mybucks-banking": mybucksScreenshot,
  ssprm: ssprmScreenshot,
  "cg-business": cgbusinessScreenshot,
};

const statusStyles: Record<string, string> = {
  negotiation: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  proposal: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  evaluation: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  completed: "bg-green-500/20 text-green-400 border-green-500/30",
};

type FilterType = "all" | "personal" | "client";

export const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const personalProjects = projects.filter(
    (p) => p.projectType === "personal"
  );
  const clientProjects = projects.filter(
    (p) => p.projectType === "client"
  );

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.projectType === activeFilter);

  return (
    <SectionWrapper id="projetos">
      <SectionTitle
        title="Projetos"
        subtitle="Soluções que desenvolvi — desde projectos pessoais a websites para clientes reais."
      />

      {/* FILTER TABS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex justify-center mb-8 sm:mb-12"
      >
        <Tabs
          value={activeFilter}
          onValueChange={(value) =>
            setActiveFilter(value as FilterType)
          }
        >
          <TabsList className="bg-secondary/30 backdrop-blur-sm border border-border/50 p-1">
            <TabsTrigger value="all">
              Todos
              <Badge variant="secondary" className="ml-1">
                {projects.length}
              </Badge>
            </TabsTrigger>

            <TabsTrigger value="personal">
              <Code size={14} className="mr-1 hidden sm:block" />
              Pessoais
              <Badge variant="secondary" className="ml-1">
                {personalProjects.length}
              </Badge>
            </TabsTrigger>

            <TabsTrigger value="client">
              <Briefcase size={14} className="mr-1 hidden sm:block" />
              Clientes
              <Badge variant="secondary" className="ml-1">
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
        >
          {/* PERSONAL PROJECTS */}
          {(activeFilter === "all" || activeFilter === "personal") && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {(activeFilter === "all"
                ? personalProjects
                : filteredProjects
              ).map((project, index) => {
                const Icon = project.icon;

                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-2xl p-6"
                  >
                    <Icon
                      className={`w-8 h-8 mb-3 ${project.accentColor}`}
                    />
                    <h3 className="font-bold text-lg mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {project.shortDescription}
                    </p>

                    <Link to={`/projeto/${project.id}`}>
                      <button className="flex items-center gap-2 text-sm text-primary">
                        Ver detalhes <ArrowRight size={14} />
                      </button>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* CLIENT PROJECTS */}
          {(activeFilter === "all" || activeFilter === "client") && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {(activeFilter === "all"
                ? clientProjects
                : filteredProjects
              ).map((project) => {
                const Icon = project.icon;
                const screenshot = screenshotMap[project.id];

                return (
                  <div
                    key={project.id}
                    className="glass rounded-2xl overflow-hidden"
                  >
                    {screenshot && (
                      <AspectRatio ratio={16 / 9}>
                        <img
                          src={screenshot}
                          alt={project.title}
                          className="object-cover w-full h-full"
                        />
                      </AspectRatio>
                    )}

                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Icon
                          className={`w-6 h-6 ${project.accentColor}`}
                        />
                        <h3 className="font-bold">
                          {project.title}
                        </h3>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4">
                        {project.shortDescription}
                      </p>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-primary"
                        >
                          <Globe size={14} />
                          Ver online
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* STATS SUMMARY — ✅ CORRIGIDO */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        {[
          {
            label: "Projectos Tech",
            value: personalProjects.length,
            icon: Laptop,
          },
          {
            label: "Websites Cliente",
            value: clientProjects.length,
            icon: Globe,
          },
          {
            label: "Finalizados",
            value: clientProjects.filter(
              (p) => p.status === "completed"
            ).length,
            icon: CheckCircle,
          },
          {
            label: "Em Negociação",
            value: clientProjects.filter(
              (p) => p.status !== "completed"
            ).length,
            icon: ClipboardList,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="p-4 rounded-xl glass text-center"
            >
              <Icon className="w-7 h-7 mx-auto mb-2 text-primary" />
              <span className="block text-2xl font-bold text-primary">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground">
                {stat.label}
              </span>
            </div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
};
