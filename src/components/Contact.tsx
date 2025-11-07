import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `*Solicitação de Cotação - ODOS Cargo*%0A%0A*Nome:* ${formData.name}%0A*Empresa:* ${formData.company}%0A*E-mail:* ${formData.email}%0A*Telefone:* ${formData.phone}%0A%0A*Mensagem:*%0A${formData.message}`;
    window.open(`https://wa.me/5513988386564?text=${whatsappMessage}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#012865] mb-6">
            Contato
          </h2>
          <p className="text-xl text-[#516076]">
            Entre em contato conosco e receba uma proposta personalizada
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="space-y-6 mb-8">
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg bg-[#008FE4]/10 flex items-center justify-center flex-shrink-0 mr-4">
                  <Phone className="text-[#008FE4]" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-[#012865] mb-1">WhatsApp / Telefone</div>
                  <a
                    href="https://wa.me/5513988386564"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#516076] hover:text-[#008FE4] transition-colors"
                  >
                    +55 (13) 98838-6564
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg bg-[#008FE4]/10 flex items-center justify-center flex-shrink-0 mr-4">
                  <Mail className="text-[#008FE4]" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-[#012865] mb-1">E-mail</div>
                  <a
                    href="mailto:contato@odoscargo.com.br"
                    className="text-[#516076] hover:text-[#008FE4] transition-colors"
                  >
                    contato@odoscargo.com.br
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg bg-[#008FE4]/10 flex items-center justify-center flex-shrink-0 mr-4">
                  <MapPin className="text-[#008FE4]" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-[#012865] mb-1">Endereço</div>
                  <p className="text-[#516076]">
                    Prédio: Ocean Offices<br />
                    R. Quintino Bocaiúva, 3, sala 196<br />
                    Gonzaga, Santos – SP<br />
                    11060-230
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="font-semibold text-[#012865] mb-4">Redes Sociais</div>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/company/odos-cargo-transporte-rodoviário"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-[#008FE4]/10 flex items-center justify-center hover:bg-[#008FE4]/20 transition-colors"
                >
                  <Linkedin className="text-[#008FE4]" size={24} />
                </a>
                <a
                  href="https://www.instagram.com/odos_cargo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-[#008FE4]/10 flex items-center justify-center hover:bg-[#008FE4]/20 transition-colors"
                >
                  <Instagram className="text-[#008FE4]" size={24} />
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#E6E9EF] h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3645.784896658025!2d-46.3400847246573!3d-23.968045378522564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce031a0db884b5%3A0xba2a451566cd3df6!2sR.%20Quintino%20Bocai%C3%BAva%2C%203%20-%20196%20-%20Gonzaga%2C%20Santos%20-%20SP%2C%2011060-230!5e0!3m2!1spt-BR!2sbr!4v1761673080529!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="bg-[#F5F7FA] rounded-2xl p-8">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#012865] mb-2">
                      Nome
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E6E9EF] focus:outline-none focus:border-[#008FE4] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#012865] mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E6E9EF] focus:outline-none focus:border-[#008FE4] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#012865] mb-2">
                      E-mail
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E6E9EF] focus:outline-none focus:border-[#008FE4] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#012865] mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#E6E9EF] focus:outline-none focus:border-[#008FE4] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#012865] mb-2">
                    Mensagem
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-[#E6E9EF] focus:outline-none focus:border-[#008FE4] transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[#008FE4] text-white font-semibold rounded-xl hover:bg-[#007ACC] transition-all"
                >
                  Enviar mensagem
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
