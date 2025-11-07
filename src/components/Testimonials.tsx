import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Carlos Silva',
      role: 'Gerente de Logística, Importadora Global',
      rating: 5,
      text: 'A ODOS transformou nossa operação no Porto de Santos. A comunicação é impecável e os prazos são sempre cumpridos. Confiança total em cada entrega.',
    },
    {
      name: 'Marina Costa',
      role: 'Diretora de Operações, LogiTrade',
      rating: 5,
      text: 'Trabalhar com a ODOS é ter a certeza de que nossa carga está em boas mãos. O acompanhamento em tempo real e a transparência fazem toda a diferença.',
    },
    {
      name: 'Roberto Mendes',
      role: 'CEO, TransCargo Brasil',
      rating: 5,
      text: 'Preço justo, eficiência operacional e atendimento humanizado. A ODOS entende as necessidades do mercado e entrega soluções personalizadas.',
    },
  ];

  return (
    <section id="depoimentos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#012865] mb-6">
            Depoimentos
          </h2>
          <p className="text-xl text-[#516076] max-w-3xl mx-auto">
            O que nossos clientes dizem sobre nós
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#F5F7FA] rounded-2xl p-8 shadow-sm border border-[#E6E9EF] card-hover relative"
            >
              <Quote className="text-[#008FE4]/20 absolute top-6 right-6" size={48} />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-[#008FE4] fill-current" size={20} />
                ))}
              </div>
              <p className="text-[#516076] mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div>
                <div className="font-bold text-[#012865]">{testimonial.name}</div>
                <div className="text-sm text-[#516076]">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
