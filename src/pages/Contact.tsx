import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, User } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Merci pour votre message ! Nous vous répondrons bientôt.');
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="hero min-h-[40vh] hero-gradient">
        <div className="hero-overlay bg-opacity-30"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-2xl">
            <h1 className="mb-5 text-4xl md:text-5xl font-bold text-white">
              Contact
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Nous sommes là pour répondre à toutes vos questions
            </p>
          </div>
        </div>
      </div>

      {/* Contact Info & Form */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <div className="card bg-afas-green text-white shadow-xl">
                <div className="card-body">
                  <h2 className="card-title text-2xl mb-6">
                    Nos Coordonnées
                  </h2>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-afas-orange" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Adresse</h3>
                        <p className="text-white/80 text-sm">
                          123 Avenue de la Paix<br />
                          Kinshasa, RDC
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="text-afas-orange" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Téléphone</h3>
                        <p className="text-white/80 text-sm">
                          +243 XX XXX XXXX<br />
                          +243 XX XXX XXXX
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="text-afas-orange" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Email</h3>
                        <p className="text-white/80 text-sm">
                          contact@afas.org<br />
                          info@afas.org
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="text-afas-orange" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Horaires</h3>
                        <p className="text-white/80 text-sm">
                          Lundi - Vendredi: 8h00 - 17h00<br />
                          Samedi: 9h00 - 13h00
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Social Media */}
                  <div className="mt-8">
                    <h3 className="font-semibold mb-4">Suivez-nous</h3>
                    <div className="flex gap-3">
                      <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-afas-orange transition-colors">
                        <span className="text-white font-bold">f</span>
                      </a>
                      <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-afas-orange transition-colors">
                        <span className="text-white font-bold">in</span>
                      </a>
                      <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-afas-orange transition-colors">
                        <span className="text-white font-bold">X</span>
                      </a>
                      <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-afas-orange transition-colors">
                        <span className="text-white font-bold">Ig</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title text-2xl text-afas-green mb-6 flex items-center gap-2">
                    <MessageSquare size={24} />
                    Envoyez-nous un message
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium flex items-center gap-2">
                            <User size={16} />
                            Nom complet *
                          </span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Votre nom"
                          className="input input-bordered"
                          required
                        />
                      </div>

                      <div className="form-control">
                        <label className="label">
                          <span className="label-text font-medium flex items-center gap-2">
                            <Mail size={16} />
                            Email *
                          </span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="votre@email.com"
                          className="input input-bordered"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Sujet *</span>
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="select select-bordered"
                        required
                      >
                        <option value="">Sélectionner un sujet</option>
                        <option value="inscription">Demande d'inscription</option>
                        <option value="information">Demande d'information</option>
                        <option value="partenariat">Partenariat</option>
                        <option value="presse">Presse & Médias</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Message *</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className="textarea textarea-bordered h-40"
                        placeholder="Votre message..."
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg">
                      Envoyer le message
                      <Send size={20} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-afas-green text-center mb-8">
            Notre Localisation
          </h2>
          <div className="card bg-base-100 shadow-xl overflow-hidden">
            <div className="w-full h-96 bg-gradient-to-br from-afas-green/20 to-afas-orange/20 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="text-afas-green mx-auto mb-4" size={64} />
                <p className="text-gray-600 text-lg">
                  123 Avenue de la Paix, Kinshasa, RDC
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  (Carte interactive à intégrer)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-afas-green text-center mb-12">
            Questions Fréquentes
          </h2>

          <div className="space-y-4">
            {[
              {
                question: 'Comment puis-je m\'inscrire à un programme AFAS ?',
                answer: 'Vous pouvez vous inscrire directement via notre formulaire d\'inscription en ligne. Après soumission, notre équipe vous contactera sous 48h pour la suite du processus.'
              },
              {
                question: 'Les formations sont-elles payantes ?',
                answer: 'Nous proposons des formations gratuites pour les personnes en situation de vulnérabilité. Des formations payantes sont également disponibles pour les professionnels.'
              },
              {
                question: 'Comment devenir partenaire de l\'AFAS ?',
                answer: 'Vous pouvez devenir partenaire en nous contactant directement. Nous proposons différents niveaux de partenariat adaptés à vos objectifs et capacité d\'engagement.'
              },
              {
                question: 'Où se déroulent les formations ?',
                answer: 'Les formations se déroulent dans nos locaux à Kinshasa. Certaines formations sont également disponibles en ligne.'
              },
              {
                question: 'Comment puis-je faire un don à l\'AFAS ?',
                answer: 'Vous pouvez faire un don via notre formulaire de contact ou en nous appelant directement. Tous les dons sont déductibles des impôts.'
              }
            ].map((faq, index) => (
              <div key={index} className="collapse collapse-arrow bg-base-100 shadow-lg">
                <input type="radio" name="my-accordion-3" defaultChecked={index === 0} />
                <div className="collapse-title text-xl font-medium text-afas-green">
                  {faq.question}
                </div>
                <div className="collapse-content">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-afas-green text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Besoin d'une réponse urgente ?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Notre équipe est disponible du lundi au vendredi de 8h00 à 17h00 
            pour répondre à toutes vos questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+243XXXXXXXX" className="btn btn-secondary btn-lg">
              <Phone size={20} />
              Appeler maintenant
            </a>
            <a href="mailto:contact@afas.org" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-afas-green">
              <Mail size={20} />
              Envoyer un email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
