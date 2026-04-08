import { Link } from 'react-router-dom';
import { Target, Eye, Heart, Users, Award, Globe } from 'lucide-react';

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero min-h-[50vh] hero-gradient">
        <div className="hero-overlay bg-opacity-30"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-2xl">
            <h1 className="mb-5 text-4xl md:text-5xl font-bold text-white">
              À propos de l'AFAS
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Action pour la Formation et l'Autonomisation Sociale
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-afas-green/10 rounded-full flex items-center justify-center">
                  <Target className="text-afas-green" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-afas-green">Notre Mission</h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                L'AFAS s'engage à former, accompagner et autonomiser les jeunes et 
                les femmes en difficulté. Nous croyons que chaque individu possède 
                un potentiel unique qui mérite d'être révélé et développé.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                À travers nos programmes de formation professionnelle, d'insertion 
                socio-économique et d'accompagnement social, nous offrons les outils 
                nécessaires pour construire un avenir meilleur.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-afas-orange rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Formation professionnelle de qualité</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-afas-orange rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Accompagnement personnalisé</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-afas-orange rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Insertion socio-économique durable</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-afas-orange rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-gray-700">Éducation et sensibilisation</span>
                </li>
              </ul>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <figure className="px-4 pt-4">
                <div className="w-full h-64 bg-gradient-to-br from-afas-green to-afas-green/70 rounded-lg flex items-center justify-center">
                  <Target className="text-white" size={120} />
                </div>
              </figure>
              <div className="card-body">
                <p className="text-center text-gray-600 italic">
                  "Révéler les talents - Éveiller les consciences"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center lg:flex-row-reverse">
            <div className="lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-afas-green/10 rounded-full flex items-center justify-center">
                  <Eye className="text-afas-green" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-afas-green">Notre Vision</h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                Nous aspirons à bâtir une société inclusive où chaque personne, 
                regardless de son origine ou de sa situation, peut accéder aux 
                opportunités qui lui permettront de s'épanouir pleinement.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Notre vision s'articule autour de trois axes principaux :
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-afas-orange/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="text-afas-orange" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-afas-green mb-1">Inclusion Sociale</h3>
                    <p className="text-gray-600">
                      Créer un environnement où chacun trouve sa place et contribue 
                      activement au développement de la communauté.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-afas-orange/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="text-afas-orange" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-afas-green mb-1">Excellence</h3>
                    <p className="text-gray-600">
                      Offrir des formations et un accompagnement de haute qualité 
                      pour garantir la réussite de chaque bénéficiaire.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-afas-orange/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="text-afas-orange" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-afas-green mb-1">Impact Durable</h3>
                    <p className="text-gray-600">
                      Générer un changement positif et durable qui bénéficie aux 
                      individus, aux familles et à la société dans son ensemble.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:order-1">
              <div className="card bg-base-100 shadow-xl">
                <figure className="px-4 pt-4">
                  <div className="w-full h-64 bg-gradient-to-br from-afas-orange to-afas-orange-light rounded-lg flex items-center justify-center">
                    <Eye className="text-white" size={120} />
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-afas-green/10 rounded-full flex items-center justify-center">
                <Heart className="text-afas-green" size={28} />
              </div>
              <h2 className="text-3xl font-bold text-afas-green">Nos Valeurs</h2>
            </div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Les valeurs qui guident nos actions et définissent notre identité
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mb-4">
                  <Heart className="text-afas-green" size={32} />
                </div>
                <h3 className="card-title text-afas-green mb-2">Solidarité</h3>
                <p className="text-sm text-gray-600">
                  Nous croyons en la force du collectif et en l'entraide pour 
                  surmonter les défis.
                </p>
              </div>
            </div>

            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-16 h-16 bg-afas-orange/20 rounded-full flex items-center justify-center mb-4">
                  <Award className="text-afas-orange" size={32} />
                </div>
                <h3 className="card-title text-afas-green mb-2">Excellence</h3>
                <p className="text-sm text-gray-600">
                  Nous visons l'excellence dans toutes nos actions et formations.
                </p>
              </div>
            </div>

            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="text-afas-green" size={32} />
                </div>
                <h3 className="card-title text-afas-green mb-2">Respect</h3>
                <p className="text-sm text-gray-600">
                  Nous respectons la dignité et la diversité de chaque individu.
                </p>
              </div>
            </div>

            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-16 h-16 bg-afas-orange/20 rounded-full flex items-center justify-center mb-4">
                  <Target className="text-afas-orange" size={32} />
                </div>
                <h3 className="card-title text-afas-green mb-2">Engagement</h3>
                <p className="text-sm text-gray-600">
                  Nous nous engageons pleinement auprès de nos bénéficiaires.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-afas-green text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Rejoignez notre mission
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Ensemble, construisons un avenir meilleur pour tous. Découvrez nos 
            programmes et devenez acteur du changement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/programmes" className="btn btn-secondary btn-lg">
              Découvrir nos programmes
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-afas-green">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
