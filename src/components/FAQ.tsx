import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Como solicitar um orçamento?',
      answer:
        'Você pode solicitar um orçamento pelo WhatsApp ou e-mail informando origem, destino, tipo e volume de carga, além do prazo desejado. Nossa equipe responderá rapidamente com uma proposta personalizada.',
    },
    {
      question: 'Atendem fora do Porto de Santos?',
      answer:
        'Sim! Embora nossa especialidade seja o Porto de Santos, realizamos operações rodoviárias em todo o território nacional, conectando qualquer origem a qualquer destino no Brasil.',
    },
    {
      question: 'Fazem transporte LCL e FCL?',
      answer:
        'Sim, trabalhamos tanto com FCL (Full Container Load - contêiner exclusivo) quanto LCL (Less Than Container Load - carga compartilhada). Avaliamos cada operação para recomendar a melhor solução para seu negócio.',
    },
    {
      question: 'Como acompanho minha carga?',
      answer:
        'Enviamos atualizações em tempo real durante todo o processo de transporte. Além disso, você terá um ponto de contato dedicado para esclarecer dúvidas e fornecer informações sobre sua carga a qualquer momento.',
    },
    {
      question: 'Há seguro de carga disponível?',
      answer:
        'Sim, o seguro de carga está disponível e pode ser contratado conforme a necessidade da sua operação. Nossa equipe orienta sobre as melhores opções de cobertura para cada tipo de carga.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#012865] mb-6">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-[#516076]">
            Tire suas dúvidas sobre nossos serviços
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-[#E6E9EF] overflow-hidden"
            >
              <button
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-[#F5F7FA] transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-[#012865] text-lg pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`text-[#008FE4] flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  size={24}
                />
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-[#516076] leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
