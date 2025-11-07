import { Ship, Container, Package, Truck, Warehouse, Shield, ShieldCheck } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Ship,
      title: 'Importação e Exportação',
      description: 'Conectamos o Porto de Santos ao Brasil inteiro com segurança e agilidade.',
    },
    {
      icon: Container,
      title: 'Transporte FCL (Full Container Load)',
      description: 'Contêiner exclusivo para operações que exigem rapidez e controle.',
    },
    {
      icon: Package,
      title: 'Transporte LCL (Less Than Container Load)',
      description: 'Cargas compartilhadas para reduzir custos, sem abrir mão da segurança.',
    },
    {
      icon: Truck,
      title: 'Transporte Rodoviário Nacional',
      description: 'Distribuição planejada com rotas eficientes e visibilidade do processo.',
    },
    {
      icon: Warehouse,
      title: 'Armazenagem e Logística Integrada',
      description: 'Contamos com parcerias estratégicas para armazenagem, descarregamento e carregamento de cargas com total segurança e eficiência.',
    },
    {
      icon: Shield,
      title: 'Gestão e Segurança da Carga',
      description: 'Acompanhamento em todas as etapas, vistoria no carregamento e comunicação transparente.',
    },
    {
      icon: ShieldCheck,
      title: 'Gerenciamento de Risco de Ponta a Ponta',
      description: 'Monitoramento completo e estratégias preventivas para proteger sua carga em todas as etapas.',
      featured: true,
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#012865] mb-6">
            Serviços
          </h2>
          <p className="text-xl text-[#516076] max-w-3xl mx-auto">
            Soluções completas de logística rodoviária para atender todas as necessidades do seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.slice(0, 6).map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm border-2 card-hover relative overflow-hidden"
            >
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, #012865 0%, #008FE4 100%)',
                  padding: '2px',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude'
                }}
              />
              <div className="w-14 h-14 rounded-xl bg-gradient-brand flex items-center justify-center mb-6">
                <service.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#012865] mb-4">{service.title}</h3>
              <p className="text-[#516076] mb-6 leading-relaxed">{service.description}</p>
              <a
                href="https://wa.me/5513988386564?text=Ol%C3%A1%2C+gostaria+de+um+or%C3%A7amento+de+frete+com+a+ODOS."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[#008FE4] font-semibold hover:text-[#007ACC] transition-colors group"
              >
                Solicitar cotação
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </a>
            </div>
          ))}
        </div>

        <div className="flex justify-center mb-12">
          <div className="w-full max-w-md">
            <div className="bg-gradient-brand rounded-2xl p-8 shadow-lg card-hover text-center">
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6 mx-auto">
                <ShieldCheck className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{services[6].title}</h3>
              <p className="text-white/90 mb-6 leading-relaxed">{services[6].description}</p>
              <a
                href="https://wa.me/5513988386564?text=Ol%C3%A1%2C+gostaria+de+um+or%C3%A7amento+de+frete+com+a+ODOS."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-white font-semibold hover:text-white/80 transition-colors group"
              >
                Solicitar cotação
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            className="bg-gradient-to-r from-[#012865] to-[#008FE4] rounded-2xl p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <img
                src="https://i.ibb.co/Kc9zk62q/logo-apisul-branca.png"
                alt="Apisul"
                className="w-16 h-16 object-contain"
              />
              <h3 className="text-2xl font-bold text-white">
                Seguro de Carga e Gerenciadora de Risco
              </h3>
            </div>
            <a
              href="https://wa.me/5513988386564?text=Ol%C3%A1%2C+gostaria+de+um+or%C3%A7amento+de+frete+com+a+ODOS."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-white text-[#012865] font-semibold rounded-xl hover:bg-white/90 transition-all whitespace-nowrap"
            >
              Saiba mais
              <ArrowRight className="ml-2" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
