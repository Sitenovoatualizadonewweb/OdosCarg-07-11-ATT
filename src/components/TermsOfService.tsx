import { ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-[#012865] text-white py-6 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <a
              href="/"
              className="flex items-center gap-2 text-white hover:text-[#008FE4] transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Voltar</span>
            </a>
            <img
              src="https://i.ibb.co/Y6bCmck/Logo-2.png"
              alt="ODOS Cargo"
              className="h-10 brightness-0 invert"
            />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-[#012865] mb-8">
          Termos de Uso
        </h1>

        <div className="space-y-8 text-[#516076]">
          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              1. Aceitação dos Termos
            </h2>
            <p>
              Ao acessar e utilizar os serviços da ODOS Cargo, você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deverá utilizar nossos serviços.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              2. Descrição dos Serviços
            </h2>
            <p className="mb-4">
              A ODOS Cargo oferece serviços especializados de:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Transporte rodoviário de cargas FCL e LCL</li>
              <li>Operações portuárias no Porto de Santos</li>
              <li>Armazenagem e gestão de cargas</li>
              <li>Rastreamento em tempo real</li>
              <li>Consultoria logística</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              3. Responsabilidades do Cliente
            </h2>
            <p className="mb-4">
              Ao contratar nossos serviços, o cliente se compromete a:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fornecer informações precisas e completas sobre as cargas</li>
              <li>Cumprir com todas as regulamentações aplicáveis de transporte</li>
              <li>Declarar corretamente o conteúdo, valor e peso das mercadorias</li>
              <li>Embalar adequadamente os produtos conforme normas de segurança</li>
              <li>Efetuar pagamentos conforme acordado</li>
              <li>Providenciar documentação necessária (notas fiscais, licenças, etc.)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              4. Responsabilidades da ODOS Cargo
            </h2>
            <p className="mb-4">
              A ODOS Cargo se compromete a:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Executar os serviços contratados com profissionalismo</li>
              <li>Manter o cliente informado sobre o status das operações</li>
              <li>Zelar pela integridade das cargas durante o transporte</li>
              <li>Cumprir prazos acordados, salvo situações de força maior</li>
              <li>Manter seguro de responsabilidade civil</li>
              <li>Respeitar as normas de segurança e regulamentações aplicáveis</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              5. Preços e Pagamento
            </h2>
            <p className="mb-4">
              Os preços dos serviços são estabelecidos mediante cotação e podem variar de acordo com:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Tipo de carga e dimensões</li>
              <li>Distância e rotas</li>
              <li>Urgência e prazos de entrega</li>
              <li>Serviços adicionais solicitados</li>
            </ul>
            <p className="mt-4">
              O pagamento deve ser realizado conforme condições estabelecidas na proposta comercial. Atrasos podem resultar em juros e suspensão de serviços.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              6. Cancelamentos e Alterações
            </h2>
            <p>
              Cancelamentos ou alterações de serviços devem ser comunicados com antecedência mínima conforme estabelecido no contrato. Podem ser aplicadas taxas de cancelamento dependendo do estágio da operação.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              7. Limitação de Responsabilidade
            </h2>
            <p className="mb-4">
              A responsabilidade da ODOS Cargo está limitada aos termos da apólice de seguro contratada e às disposições legais aplicáveis. Não nos responsabilizamos por:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Danos decorrentes de força maior ou caso fortuito</li>
              <li>Informações incorretas fornecidas pelo cliente</li>
              <li>Embalagem inadequada ou defeituosa</li>
              <li>Atrasos causados por terceiros (órgãos públicos, terminais portuários)</li>
              <li>Mercadorias proibidas ou com documentação irregular</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              8. Seguro de Cargas
            </h2>
            <p>
              Todas as operações são cobertas por seguro de responsabilidade civil. Recomendamos que o cliente contrate seguro adicional para cobertura total do valor da carga. A ODOS Cargo pode auxiliar na contratação de seguros complementares.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              9. Propriedade Intelectual
            </h2>
            <p>
              Todo o conteúdo do site da ODOS Cargo, incluindo textos, imagens, logotipos e marcas, são de propriedade exclusiva da empresa e protegidos por leis de direitos autorais. É proibida a reprodução sem autorização prévia.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              10. Confidencialidade
            </h2>
            <p>
              Ambas as partes se comprometem a manter confidencialidade sobre informações comerciais, operacionais e estratégicas compartilhadas durante a prestação dos serviços.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              11. Resolução de Disputas
            </h2>
            <p>
              Eventuais disputas serão resolvidas preferencialmente por negociação amigável. Caso não seja possível, fica eleito o foro da comarca de Santos/SP para dirimir quaisquer controvérsias.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              12. Modificações dos Termos
            </h2>
            <p>
              A ODOS Cargo reserva-se o direito de modificar estes Termos de Uso a qualquer momento. As alterações entrarão em vigor imediatamente após publicação no site. O uso continuado dos serviços implica aceitação das modificações.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              13. Contato
            </h2>
            <p className="mb-4">
              Para dúvidas, reclamações ou sugestões sobre estes Termos de Uso:
            </p>
            <div className="bg-[#F5F7FA] p-6 rounded-xl">
              <p className="font-semibold text-[#012865] mb-2">ODOS Cargo</p>
              <p>E-mail: contato@odoscargo.com.br</p>
              <p>Telefone: +55 (13) 98838-6564</p>
              <p>WhatsApp: +55 (13) 98838-6564</p>
              <p>Endereço: R. Quintino Bocaiúva, 3, sala 196 - Gonzaga, Santos - SP, 11060-230</p>
            </div>
          </section>

          <p className="text-sm text-[#516076] mt-12 pt-8 border-t border-[#E6E9EF]">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </main>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-[#008FE4] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#007ACC] transition-all"
        aria-label="Voltar ao topo"
      >
        <ArrowLeft className="rotate-90" size={20} />
      </button>
    </div>
  );
}
