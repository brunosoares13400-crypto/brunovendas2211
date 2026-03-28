import { motion } from "motion/react";
import { Check } from "lucide-react";

export function Pricing() {
  const plans = [
    {
      name: "Essencial",
      price: "5.900",
      popular: false,
      description: "Ideal para ambientes únicos",
      features: [
        "Projeto de 1 ambiente",
        "Planta humanizada",
        "Paleta de cores",
        "Especificação de acabamentos",
        "Moodboard visual",
        "Lista de compras",
      ],
    },
    {
      name: "Completo",
      price: "14.900",
      popular: true,
      description: "Mais escolhido pelos clientes",
      features: [
        "Projeto de até 3 ambientes",
        "Plantas técnicas e humanizadas",
        "Projeto luminotécnico básico",
        "Paleta de cores e materiais",
        "Especificação completa de móveis",
        "Renderizações 3D (2 views)",
        "Lista de compras detalhada",
        "2 revisões incluídas",
      ],
    },
    {
      name: "Premium",
      price: "29.900",
      popular: false,
      description: "Experiência completa e exclusiva",
      features: [
        "Projeto residencial completo",
        "Todas as plantas técnicas",
        "Projeto luminotécnico avançado",
        "Projeto elétrico e hidráulico",
        "Mobiliário customizado",
        "Renderizações 3D ilimitadas",
        "Tour virtual 360°",
        "Acompanhamento de obra (2 meses)",
        "Revisões ilimitadas",
      ],
    },
  ];

  return (
    <section id="planos" className="py-24 bg-neutral-100">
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
            Planos e Investimento
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Escolha o plano ideal para o seu projeto
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`relative p-8 bg-white ${
                plan.popular
                  ? "border-2 border-black shadow-xl md:scale-105"
                  : "border border-gray-200"
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black text-white px-6 py-1 text-xs tracking-widest">
                  MAIS POPULAR
                </div>
              )}

              <div className="text-center mb-8">
                <h3
                  className="text-3xl mb-2"
                  style={{ fontFamily: "Cormorant Garamond, serif" }}
                >
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-600 mb-6">{plan.description}</p>
                <div className="mb-2">
                  <span className="text-xl">R$</span>
                  <span
                    className="text-5xl"
                    style={{ fontFamily: "Cormorant Garamond, serif" }}
                  >
                    {plan.price}
                  </span>
                </div>
                <p className="text-xs text-gray-500">Investimento único</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={20} className="flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contato"
                className={`block text-center py-3 text-sm tracking-widest transition-colors ${
                  plan.popular
                    ? "bg-black text-white hover:bg-gray-800"
                    : "border border-black text-black hover:bg-black hover:text-white"
                }`}
              >
                ESCOLHER PLANO
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
