import { motion } from "motion/react";
import { Mail, Instagram, Phone } from "lucide-react";

export function Contact() {
  const contacts = [
    {
      icon: Phone,
      label: "WhatsApp",
      value: "(31) 98480-2767",
      href: "https://wa.me/5531984802767",
      color: "hover:bg-green-600",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@studioarquitetura",
      href: "https://instagram.com/studioarquitetura",
      color: "hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600",
    },
    {
      icon: Mail,
      label: "E-mail",
      value: "contato@studio.com.br",
      href: "mailto:contato@studio.com.br",
      color: "hover:bg-gray-800",
    },
  ];

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-5xl md:text-6xl mb-4"
            style={{ fontFamily: "Cormorant Garamond, serif" }}
          >
            Vamos Conversar?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Entre em contato e agende uma consulta gratuita para discutirmos o seu projeto
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-8 border border-gray-200 hover:border-transparent transition-all duration-300 text-center hover:text-white ${contact.color}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="mb-4 flex justify-center">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl mb-2" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                  {contact.label}
                </h3>
                <p className="text-sm tracking-wide group-hover:text-white/90">
                  {contact.value}
                </p>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          className="text-center mt-16 pt-16 border-t border-gray-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-sm text-gray-500">
            © 2026 Studio Arquitetura. Todos os direitos reservados.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
