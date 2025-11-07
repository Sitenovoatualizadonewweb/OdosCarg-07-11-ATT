import { ArrowRight } from 'lucide-react';

export default function PortOperation() {
  return (
    <section id="porto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#012865] mb-6">
              Operação no Porto de Santos
            </h2>
            <p className="text-lg text-[#516076] mb-6 leading-relaxed">
              Nossa equipe especializada coordena cada etapa do processo: análise documental detalhada, agendamentos estratégicos nos terminais, coleta e devolução de contêineres nos depots dos armadores, vistoria rigorosa no carregamento e envio de informações em tempo real.
            </p>
            <p className="text-lg text-[#516076] mb-8 leading-relaxed">
              Garantimos agilidade, conformidade e segurança do início ao fim da sua operação portuária.
            </p>
            <a
              href="https://wa.me/5513988386564?text=Ol%C3%A1%2C+gostaria+de+um+or%C3%A7amento+de+frete+com+a+ODOS."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-[#008FE4] text-white font-semibold rounded-xl hover:bg-[#007ACC] transition-all group"
            >
              Planejar operação agora
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://i.ibb.co/LhhFQd91/Porto-santos-correto.jpg"
                alt="Porto de Santos"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-4 left-4 lg:-bottom-6 lg:-left-6 bg-white rounded-xl lg:rounded-2xl p-3 lg:p-6 shadow-xl border border-[#E6E9EF] max-w-[160px] lg:max-w-xs">
              <div className="text-2xl lg:text-4xl font-bold text-gradient mb-1 lg:mb-2">24/7</div>
              <div className="text-xs lg:text-base text-[#516076] font-medium leading-tight lg:leading-normal">Suporte e monitoramento contínuo</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
