import { motion } from "framer-motion";
import { SectionWrapper, SectionTitle } from "./ui/section-wrapper";
import { Mail, Phone, MapPin, Linkedin, Send, ArrowUpRight } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "guiboanee@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=guiboanee@gmail.com",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "+258 84 903 4354",
    href: "tel:+258849034354",
  },
  {
    icon: MapPin,
    label: "Localização",
    value: "Tchumene-Matola, Maputo",
    href: null,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/ednilson-guiboane",
    href: "https://www.linkedin.com/in/ednilson-de-bertus-guiboane-a4738a2b9/",
  },
];

export const ContactSection = () => {
  return (
    <SectionWrapper id="contacto" className="relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />

      <div className="relative">
        <SectionTitle
          title="Vamos Trabalhar Juntos"
          subtitle="Tenho interesse em oportunidades de colaboração e projectos desafiadores."
        />

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 sm:space-y-6"
          >
            <p className="text-base sm:text-lg text-muted-foreground">
              Estou sempre aberto a discutir novos projectos, ideias criativas ou oportunidades 
              de fazer parte das suas visões. Não hesite em entrar em contacto!
            </p>

            <div className="space-y-3 sm:space-y-4">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.href ? (
                    <motion.a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl glass group"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                        <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm text-muted-foreground">{item.label}</p>
                        <p className="font-medium text-sm sm:text-base group-hover:text-primary transition-colors truncate">{item.value}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </motion.a>
                  ) : (
                    <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl glass">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm text-muted-foreground">{item.label}</p>
                        <p className="font-medium text-sm sm:text-base truncate">{item.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center"
          >
            <div className="w-full p-6 sm:p-8 rounded-xl sm:rounded-2xl glass text-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 sm:mb-6"
              >
                <Send className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
              </motion.div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Pronto para Começar?</h3>
              <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6">
                Envie-me uma mensagem e vamos discutir como posso ajudar no seu próximo projecto.
              </p>
              <motion.a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=guiboanee@gmail.com"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-base sm:text-lg transition-all glow"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                Enviar Email
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};
