import { Search, Route, Calendar, Truck, CheckCircle2 } from 'lucide-react';

export default function HowWeWork() {
  const steps = [
    {
      icon: Search,
      title: 'Análise da demanda',
      description: 'Entendemos suas necessidades específicas e avaliamos a melhor solução logística.',
    },
    {
      icon: Route,
      title: 'Planejamento de rota e prazos',
      description: 'Definimos as rotas mais eficientes e prazos realistas para sua operação.',
    },
    {
      icon: Calendar,
      title: 'Agendamento em terminais/depot',
      description: 'Coordenamos todos os agendamentos necessários com precisão.',
    },
    {
      icon: Truck,
      title: 'Coleta, vistoria e transporte',
      description: 'Realizamos coleta com vistoria completa e transporte seguro da carga.',
    },
    {
      icon: CheckCircle2,
      title: 'Entrega e confirmação ao cliente',
      description: 'Entregamos no destino e confirmamos a conclusão com transparência total.',
    },
  ];

  return (
    <section id="como-trabalhamos" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#012865] mb-6">
            Como Trabalhamos
          </h2>
          <p className="text-xl text-[#516076] max-w-3xl mx-auto">
            Um processo estruturado em 5 etapas para garantir excelência em cada entrega
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-[#E6E9EF]">
            <div className="absolute inset-0 bg-gradient-brand" style={{ width: '80%' }}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-brand flex items-center justify-center shadow-lg relative z-10">
                    <step.icon className="text-white" size={32} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#008FE4] flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-[#012865] mb-3">{step.title}</h3>
                <p className="text-[#516076] text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href="https://wa.me/5513988386564?text=Ol%C3%A1%2C+gostaria+de+um+or%C3%A7amento+de+frete+com+a+ODOS."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-[#008FE4] text-white font-semibold rounded-xl hover:bg-[#007ACC] transition-all"
          >
            Solicitar planejamento
          </a>
        </div>
      </div>
    </section>
  );
}
