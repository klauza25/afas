import { Link } from 'react-router-dom';
import { Handshake, Users, Globe, Award, ArrowRight, Heart } from 'lucide-react';

export default function Partnerships() {
  const partnerTypes = [
    {
      icon: Globe,
      title: 'Institutions & ONG',
      description: 'Collaborons avec les organisations internationales et institutions pour maximiser notre impact social.',
      benefits: ['Visibilité accrue', 'Impact social mesurable', 'Rapports d\'activité']
    },
    {
      icon: Users,
      title: 'Entreprises',
      description: 'Partenariats RSE et mécénat pour soutenir nos programmes de formation et d\'insertion.',
      benefits: ['Déduction fiscale', 'Image de marque', 'Accès aux talents']
    },
    {
      icon: Award,
      title: 'Organismes de Formation',
      description: 'Collaboration pour offrir des formations certifiantes et reconnues sur le marché.',
      benefits: ['Échange d\'expertise', 'Certifications conjointes', 'Réseau élargi']
    },
    {
      icon: Heart,
      title: 'Donateurs Individuels',
      description: 'Soutenez directement nos actions et transformez des vies grâce à vos dons.',
      benefits: ['Suivi personnalisé', 'Rencontres bénéficiaires', 'Impact direct']
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="hero min-h-[50vh] hero-gradient">
        <div className="hero-overlay bg-opacity-30"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-2xl">
            <h1 className="mb-5 text-4xl md:text-5xl font-bold text-white">
              Partenariats
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Ensemble, multiplions notre impact social
            </p>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center">
              <Handshake className="text-afas-green" size={36} />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-afas-green mb-6">
            Pourquoi Devenir Partenaire ?
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            En devenant partenaire de l'AFAS, vous contribuez activement au 
            développement social et à l'autonomisation des personnes en situation 
            de vulnérabilité. Votre soutien permet de financer des programmes 
            concrets et durables.
          </p>
          <p className="text-lg text-gray-700">
            Nous proposons différentes formes de partenariat adaptées à vos 
            objectifs et à votre capacité d'engagement.
          </p>
        </div>
      </section>

      {/* Partner Types */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-afas-green text-center mb-12">
            Nos Types de Partenariats
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partnerTypes.map((type, index) => (
              <div key={index} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
                <div className="card-body">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-afas-green/10 rounded-full flex items-center justify-center">
                      <type.icon className="text-afas-green" size={28} />
                    </div>
                    <h3 className="card-title text-afas-green text-xl">{type.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{type.description}</p>
                  <div>
                    <h4 className="font-semibold text-afas-green mb-2">Avantages :</h4>
                    <ul className="space-y-2">
                      {type.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="text-afas-orange mt-1">✓</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-afas-green text-center mb-4">
            Nos Partenaires Actuels
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Nous remercions tous nos partenaires qui nous font confiance et 
            soutiennent nos actions au quotidien.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((partner) => (
              <div key={partner} className="card bg-gray-50 shadow hover:shadow-lg transition-shadow">
                <div className="card-body p-4 items-center justify-center">
                  <div className="w-20 h-20 bg-afas-green/10 rounded-lg flex items-center justify-center">
                    <Handshake className="text-afas-green" size={32} />
                  </div>
                  <p className="text-sm text-gray-600 text-center mt-2">
                    Partenaire {partner}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Levels */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-afas-green text-center mb-4">
            Niveaux de Partenariat
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Choisissez le niveau de partenariat qui correspond à vos objectifs et à votre engagement.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-afas-green text-center text-xl mb-4">
                  Partenaire Bronze
                </h3>
                <div className="text-center mb-6">
                  <p className="text-3xl font-bold text-afas-orange">350 000 FCFA</p>
                  <p className="text-sm text-gray-600">par an</p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-afas-orange">✓</span>
                    <span>Mention sur le site web</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-afas-orange">✓</span>
                    <span>Certificat de partenariat</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-afas-orange">✓</span>
                    <span>Rapport annuel d'activité</span>
                  </li>
                </ul>
                <Link to="/contact" className="btn btn-outline btn-primary">
                  Devenir partenaire
                </Link>
              </div>
            </div>

            <div className="card bg-afas-green text-white shadow-xl transform scale-105">
              <div className="card-body">
                <div className="badge badge-secondary mb-2">Populaire</div>
                <h3 className="card-title text-white text-center text-xl mb-4">
                  Partenaire Argent
                </h3>
                <div className="text-center mb-6">
                  <p className="text-3xl font-bold text-afas-orange">1 300 000 FCFA</p>
                  <p className="text-sm text-white/80">par an</p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm text-white/90">
                    <span className="text-afas-orange">✓</span>
                    <span>Tous avantages Bronze</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-white/90">
                    <span className="text-afas-orange">✓</span>
                    <span>Logo sur supports de communication</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-white/90">
                    <span className="text-afas-orange">✓</span>
                    <span>Invitation aux événements</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-white/90">
                    <span className="text-afas-orange">✓</span>
                    <span>Visite des projets</span>
                  </li>
                </ul>
                <Link to="/contact" className="btn btn-secondary">
                  Devenir partenaire
                </Link>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-afas-green text-center text-xl mb-4">
                  Partenaire Or
                </h3>
                <div className="text-center mb-6">
                  <p className="text-3xl font-bold text-afas-orange">3 300 000 FCFA+</p>
                  <p className="text-sm text-gray-600">par an</p>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-afas-orange">✓</span>
                    <span>Tous avantages Argent</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-afas-orange">✓</span>
                    <span>Naming d'un programme</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-afas-orange">✓</span>
                    <span>Communication dédiée</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-afas-orange">✓</span>
                    <span>Rencontres régulières</span>
                  </li>
                </ul>
                <Link to="/contact" className="btn btn-outline btn-primary">
                  Devenir partenaire
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-afas-green mb-4">
              L'Impact de Vos Dons
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Grâce à nos partenaires, nous avons pu réaliser des actions concrètes 
              et transformer des vies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-afas-orange mb-2">30+</div>
              <p className="text-gray-600">Entreprises partenaires</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-afas-orange mb-2">15+</div>
              <p className="text-gray-600">Institutions partenaires</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-afas-orange mb-2">500+</div>
              <p className="text-gray-600">Donateurs individuels</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-afas-green text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Rejoignez Nos Partenaires
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Ensemble, construisons un avenir meilleur pour les jeunes et les 
            femmes en difficulté. Votre soutien fait la différence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn btn-secondary btn-lg">
              Devenir partenaire
              <ArrowRight size={20} />
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-afas-green">
              Télécharger notre dossier
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
