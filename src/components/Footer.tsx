export default function Footer() {
  const currentYear = new Date().getFullYear();

  const menuLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Operação no Porto', href: '#porto' },
    { label: 'Como Trabalhamos', href: '#como-trabalhamos' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <footer className="bg-[#012865] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img
              src="https://i.ibb.co/Y6bCmck/Logo-2.png"
              alt="ODOS Cargo"
              className="h-12 mb-6 brightness-0 invert"
            />
            <p className="text-white/80 leading-relaxed">
              Logística rodoviária inteligente com planejamento, transparência e velocidade.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Navegação</h3>
            <ul className="space-y-2">
              {menuLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-[#008FE4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Links Úteis</h3>
            <ul className="space-y-2">
              {menuLinks.slice(5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-[#008FE4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3 text-white/80">
              <li>
                <a
                  href="https://wa.me/5513988386564"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#008FE4] transition-colors"
                >
                  +55 (13) 98838-6564
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@odoscargo.com.br"
                  className="hover:text-[#008FE4] transition-colors"
                >
                  contato@odoscargo.com.br
                </a>
              </li>
              <li className="text-sm leading-relaxed">
                R. Quintino Bocaiúva, 3, sala 196<br />
                Gonzaga, Santos – SP<br />
                11060-230
              </li>
            </ul>
            <a
              href="https://wa.me/5513988386564?text=Ol%C3%A1%2C+gostaria+de+um+or%C3%A7amento+de+frete+com+a+ODOS."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 mt-4 bg-[#008FE4] text-white font-semibold rounded-xl hover:bg-[#007ACC] transition-all"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <div className="flex justify-center gap-6 mb-6">
            <a
              href="https://www.instagram.com/odos_cargo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-[#008FE4] transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/odos-cargo-transporte-rodoviário"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-[#008FE4] transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              {currentYear} ODOS Cargo. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="/politica-de-privacidade" className="text-white/60 hover:text-[#008FE4] transition-colors">
                Política de Privacidade
              </a>
              <a href="/termos-de-uso" className="text-white/60 hover:text-[#008FE4] transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
