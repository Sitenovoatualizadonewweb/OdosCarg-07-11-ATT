import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-[#012865] via-[#014080] to-[#012865]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#008FE4]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#008FE4]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-1 lg:order-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Logística rodoviária inteligente para quem precisa de confiança em cada entrega.
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed">
              Do Porto de Santos para todo o Brasil: fretes rodoviários com planejamento, transparência e agilidade.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="https://wa.me/5513988386564?text=Ol%C3%A1%2C+gostaria+de+um+or%C3%A7amento+de+frete+com+a+ODOS."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#008FE4] text-white font-semibold rounded-xl hover:bg-[#007ACC] transition-all shadow-lg hover:shadow-xl group"
              >
                Solicitar Cotação
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a
                href="#contato"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
              >
                Falar com um especialista
              </a>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="flex flex-col gap-3">
                <div className="flex items-center text-white">
                  <CheckCircle2 className="mr-3 text-[#008FE4] flex-shrink-0" size={22} />
                  <span className="font-medium">Atendimento nacional</span>
                </div>
                <div className="flex items-center text-white">
                  <CheckCircle2 className="mr-3 text-[#008FE4] flex-shrink-0" size={22} />
                  <span className="font-medium">Importação e Exportação</span>
                </div>
                <div className="flex items-center text-white">
                  <CheckCircle2 className="mr-3 text-[#008FE4] flex-shrink-0" size={22} />
                  <span className="font-medium">Rastreamento e suporte 24/7</span>
                </div>
              </div>
            </div>
          </div>

          <div className="order-2 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-[#008FE4]/30 rounded-3xl blur-3xl"></div>
              <img
                src="https://i.ibb.co/xKG86t64/iamgem-sess-o-1.png"
                alt="Logística ODOS"
                className="relative rounded-2xl w-full h-auto max-w-md mx-auto"
                style={{ filter: 'drop-shadow(0 0 40px rgba(0, 143, 228, 0.4))' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
