import { motion } from "motion/react";
import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Maria Silva",
      project: "Apartamento 120m²",
      text: "Experiência incrível do início ao fim! A atenção aos detalhes e o cuidado com cada escolha transformaram completamente nosso apartamento. Superou todas as expectativas!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      name: "Pedro Oliveira",
      project: "Casa 250m²",
      text: "Profissionalismo excepcional e criatividade sem igual. Conseguiram entender exatamente o que queríamos e entregaram um projeto que reflete nossa personalidade perfeitamente.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      name: "Ana Costa",
      project: "Consultório 80m²",
      text: "A transformação do meu consultório foi além do que imaginei. Ambiente acolhedor, funcional e sofisticado. Meus pacientes adoram o novo espaço!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      name: "Carlos Mendes",
      project: "Loja 150m²",
      text: "Trabalho impecável! O projeto valorizou muito o nosso negócio. O design moderno e funcional atraiu novos clientes e melhorou a experiência de compra.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
    {
      name: "Juliana Alves",
      project: "Apartamento 90m²",
      text: "Adorei cada etapa do processo! Foram super atenciosos, responderam todas as dúvidas e fizeram ajustes sempre que necessário. O resultado ficou lindo e aconchegante.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    },
    {
      name: "Roberto Santos",
      project: "Escritório 200m²",
      text: "Excelente custo-benefício e qualidade superior. Conseguiram otimizar o espaço do escritório e criar um ambiente que aumentou a produtividade da equipe.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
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
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Depoimentos reais de quem confiou em nosso trabalho
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" className="text-yellow-500" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4
                    className="text-lg"
                    style={{ fontFamily: "Cormorant Garamond, serif" }}
                  >
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500">{testimonial.project}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
