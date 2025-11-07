import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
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
          Política de Privacidade
        </h1>

        <div className="space-y-8 text-[#516076]">
          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              1. Informações que Coletamos
            </h2>
            <p className="mb-4">
              A ODOS Cargo coleta informações fornecidas diretamente por você ao utilizar nossos serviços, incluindo:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Nome completo e dados de identificação</li>
              <li>E-mail e telefone para contato</li>
              <li>Informações da empresa (razão social, CNPJ)</li>
              <li>Dados relacionados às operações de transporte e logística</li>
              <li>Informações de pagamento e faturamento</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              2. Como Usamos Suas Informações
            </h2>
            <p className="mb-4">
              Utilizamos as informações coletadas para:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Prestar os serviços de logística e transporte contratados</li>
              <li>Processar pagamentos e emitir notas fiscais</li>
              <li>Comunicar sobre o status das operações e entregas</li>
              <li>Melhorar nossos serviços e atendimento ao cliente</li>
              <li>Cumprir obrigações legais e regulatórias</li>
              <li>Enviar comunicações comerciais (quando autorizado)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              3. Compartilhamento de Dados
            </h2>
            <p className="mb-4">
              A ODOS Cargo pode compartilhar suas informações com:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Parceiros logísticos necessários para execução dos serviços</li>
              <li>Órgãos reguladores e autoridades governamentais quando exigido por lei</li>
              <li>Prestadores de serviços terceirizados (processamento de pagamentos, sistemas)</li>
              <li>Seguradoras para cobertura de cargas</li>
            </ul>
            <p className="mt-4">
              Nunca vendemos ou alugamos suas informações pessoais para terceiros.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              4. Segurança dos Dados
            </h2>
            <p>
              Implementamos medidas técnicas e organizacionais para proteger suas informações contra acesso não autorizado, perda, destruição ou alteração. Utilizamos criptografia, controles de acesso e monitoramento contínuo de nossos sistemas.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              5. Seus Direitos
            </h2>
            <p className="mb-4">
              De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Confirmar a existência de tratamento de dados</li>
              <li>Acessar seus dados pessoais</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
              <li>Solicitar a anonimização, bloqueio ou eliminação de dados</li>
              <li>Revogar o consentimento</li>
              <li>Obter informações sobre compartilhamento de dados</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              6. Retenção de Dados
            </h2>
            <p>
              Mantemos suas informações pelo tempo necessário para cumprir as finalidades descritas nesta política, obrigações legais e regulatórias, e para resolução de disputas.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              7. Cookies e Tecnologias Similares
            </h2>
            <p>
              Nosso site pode utilizar cookies e tecnologias similares para melhorar a experiência do usuário, analisar o tráfego e personalizar conteúdo. Você pode gerenciar suas preferências de cookies nas configurações do navegador.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              8. Alterações nesta Política
            </h2>
            <p>
              Podemos atualizar esta Política de Privacidade periodicamente. Recomendamos que você revise esta página regularmente para se manter informado sobre nossas práticas de privacidade.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#012865] mb-4">
              9. Contato
            </h2>
            <p className="mb-4">
              Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato:
            </p>
            <div className="bg-[#F5F7FA] p-6 rounded-xl">
              <p className="font-semibold text-[#012865] mb-2">ODOS Cargo</p>
              <p>E-mail: contato@odoscargo.com.br</p>
              <p>Telefone: +55 (13) 98838-6564</p>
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
