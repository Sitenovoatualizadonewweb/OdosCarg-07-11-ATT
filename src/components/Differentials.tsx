import { DollarSign, TrendingUp, FileText, Clock, Users, Headphones } from 'lucide-react';

export default function Differentials() {
  const differentials = [
    {
      icon: DollarSign,
      title: 'Preço justo',
      description: 'Propostas claras, sem surpresas.',
    },
    {
      icon: TrendingUp,
      title: 'Planejamento e eficiência',
      description: 'Planejamento, eficiência e segurança em cada etapa.',
    },
    {
      icon: FileText,
      title: 'Checklist de pré e pós carregamento',
      description: 'Controle rigoroso tanto na importação como na exportação.',
    },
    {
      icon: Headphones,
      title: 'Suporte 24/7',
      description: '24 horas e 7 dias por semana à sua disposição.',
    },
    {
      icon: Users,
      title: 'Motoristas experientes',
      description: 'Profissionais qualificados para garantir entregas seguras.',
    },
    {
      icon: Clock,
      title: 'Follow-up direcionado e em tempo real',
      description: 'Acompanhamento detalhado sobre cada etapa do processo.',
    },
  ];

  return (
    <section id="diferenciais" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#012865] mb-6">
            Nossos Diferenciais
          </h2>
          <p className="text-xl text-[#516076] max-w-3xl mx-auto">
            O que nos torna a escolha certa para sua operação logística
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm border border-[#E6E9EF] card-hover"
            >
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg bg-[#008FE4]/10 flex items-center justify-center flex-shrink-0 mr-4">
                  <item.icon className="text-[#008FE4]" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#012865] mb-2">{item.title}</h3>
                  <p className="text-[#516076] leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
