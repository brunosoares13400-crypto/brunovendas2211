import { motion } from "motion/react";
import { Home, Palette, Sofa, Lightbulb, Grid3x3, Ruler } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Home,
      title: "Projetos Residenciais",
      description: "Design completo de residências, apartamentos e casas de campo",
      price: "A partir de R$ 120/m²",
    },
    {
      icon: Grid3x3,
      title: "Projetos Comerciais",
      description: "Espaços comerciais, escritórios e ambientes corporativos",
      price: "A partir de R$ 150/m²",
    },
    {
      icon: Palette,
      title: "Consultoria de Cores",
      description: "Paleta de cores personalizada e especificação de acabamentos",
      price: "A partir de R$ 2.500",
    },
    {
      icon: Sofa,
      title: "Especificação de Móveis",
      description: "Seleção e customização de mobiliário e decoração",
      price: "A partir de R$ 3.000",
    },
    {
      icon: Lightbulb,
      title: "Projeto Luminotécnico",
      description: "Design de iluminação técnica e decorativa",
      price: "A partir de R$ 80/m²",
    },
    {
      icon: Ruler,
      title: "Acompanhamento de Obra",
      description: "Gestão e supervisão da execução do projeto",
      price: "A partir de R$ 4.500/mês",
    },
  ];

  return (
    <section id="servicos" className="py-24 bg-white">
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
            Nossos Serviços
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Soluções completas em design de interiores para transformar seus ambientes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                className="p-8 border border-gray-200 hover:border-gray-400 transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={40} strokeWidth={1.5} />
                </div>
                <h3
                  className="text-2xl mb-3"
                  style={{ fontFamily: "Cormorant Garamond, serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <p className="text-sm tracking-wider">{service.price}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
