import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { Logo } from "./Logo";
import { SiGmail } from "react-icons/si";


export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 sm:py-12 px-4 sm:px-6 border-t border-border">
      <div className="container max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-6 sm:gap-8 md:flex-row md:justify-between">
          {/* Logo */}
          <Logo size="sm" />

          {/* Social Links */}
          <div className="flex items-center gap-3 sm:gap-4 order-last md:order-none">
            {[
              { icon: Github, href: "https://github.com/EdnilsonGuiboane", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/ednilson-de-bertus-guiboane-a4738a2b9/", label: "LinkedIn" },
              { icon: SiGmail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=guiboanee@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                aria-label={label}
              >
                <Icon className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1">
            Feito por Ednilson Guiboane em Moçambique © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
};
