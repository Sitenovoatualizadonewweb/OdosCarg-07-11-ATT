import { Target, Eye, Award } from 'lucide-react';

export default function About() {
  const stats = [
    { value: '', label: 'Entregamos no prazo' },
    { value: '', label: 'Clientes satisfeitos' },
    { value: '', label: 'Cobertura nacional' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Missão',
      description:
        'Entregar mais do que cargas: construir conexões que movem negócios e aproximam pessoas.',
    },
    {
      icon: Eye,
      title: 'Visão',
      description:
        'Ser diferenciada pela forma como atendemos, pela qualidade em cada entrega e pela agilidade em resolver o que o cliente precisa.',
    },
    {
      icon: Award,
      title: 'Valores',
      description: '',
      list: [
        'Ética e Transparência',
        'Comprometimento com cliente interno e externo',
        'Segurança',
        'Responsabilidade',
      ],
    },
  ];

  return (
    <section id="sobre" className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#012865] mb-6">
            ODOS: seu caminho certo na logística
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-[#516076] mb-4 leading-relaxed">
              ODOS é uma palavra do grego que significa caminho, estrada ou direção. A escolha desse nome traduz exatamente o que fazemos: tornamos possíveis os trajetos que impulsionam negócios e aproximam pessoas.
            </p>
            <p className="text-lg text-[#516076] mb-4 leading-relaxed">
              Na Grécia Antiga, odos representava mais do que um percurso físico — era também símbolo de jornada, travessia e escolha de rumo. Esse mesmo espírito nos inspira todos os dias: acreditamos que cada viagem faz parte de um movimento maior, capaz de construir vínculos e transformar realidades.
            </p>
            <p className="text-lg text-[#516076] mb-4 leading-relaxed">
              Na ODOS, não se trata apenas de transportar cargas, mas de oferecer soluções logísticas eficientes e personalizadas, com foco total nas necessidades de cada cliente.
            </p>
            <p className="text-lg text-[#516076] mb-4 leading-relaxed">
              Trabalhamos com qualidade, ética e honestidade, porque sabemos que a confiança é o verdadeiro motor de uma parceria duradoura.
            </p>
            <p className="text-lg text-[#516076] font-semibold leading-relaxed">
              Para nós, cada rota é mais do que um trajeto: é uma missão. E é com esse compromisso que seguimos sempre firmes no propósito de IR MAIS ALÉM.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-sm border border-[#E6E9EF] card-hover"
            >
              <div className="text-xl font-semibold text-[#012865] mb-2">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {values.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-brand rounded-2xl p-8 shadow-lg card-hover"
            >
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
                <item.icon className="text-white" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              {item.description && (
                <p className="text-white/90 leading-relaxed">{item.description}</p>
              )}
              {item.list && (
                <ul className="space-y-2">
                  {item.list.map((value, idx) => (
                    <li key={idx} className="text-white/90 flex items-start">
                      <span className="text-white mr-2">•</span>
                      {value}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <img
            src="https://i.ibb.co/BhcxjBn/logo-antt.png"
            alt="ANTT"
            className="h-20 object-contain opacity-70"
          />
        </div>
      </div>
    </section>
  );
}
