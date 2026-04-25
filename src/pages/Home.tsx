import { Link } from 'react-router-dom';
import { ArrowRight, Star, Target, Shield, TrendingUp } from 'lucide-react';
import { PaipLogo,AfasKidsLogo,  AfasElykiaLogo } from '../components/Logos';



export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero min-h-[80vh] hero-gradient">
        <div className="hero-overlay bg-opacity-30"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-3xl">
            <h1 className="mb-5 text-4xl md:text-6xl font-bold text-white">
              AFAS
            </h1>
            <p className="mb-3 text-xl md:text-2xl text-white/90">
              Association pour la Formation et l'Action Sociale
            </p>
            <p className="mb-8 text-lg md:text-xl text-white/80 italic">
              "Révéler les talents - Éveiller les consciences"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/inscription" className="btn btn-secondary btn-lg">
                S'inscrire maintenant
                <ArrowRight size={20} />
              </Link>
              <Link to="/about" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-afas-green">
                En savoir plus
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Presentation Section */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-afas-green mb-4">
              Bienvenue à l'AFAS
            </h2>
            <div className="w-24 h-1 bg-afas-orange mx-auto mb-6"></div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              L'AFAS est une organisation engagée dans la formation professionnelle, 
              l'insertion socio-économique, l'accompagnement social et l'éducation. 
              Nous œuvrons pour l'autonomisation et le développement des compétences 
              afin de construire un avenir meilleur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mb-2">
                  <Target className="text-afas-green" size={32} />
                </div>
                <h3 className="card-title text-afas-green">Notre Mission</h3>
                <p className="text-sm text-gray-600">
                  Former, accompagner et autonomiser les jeunes et femmes en difficulté
                </p>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mb-2">
                  <Star className="text-afas-orange" size={32} />
                </div>
                <h3 className="card-title text-afas-green">Nos Valeurs</h3>
                <p className="text-sm text-gray-600">
                  Excellence, solidarité, engagement et respect de la dignité humaine
                </p>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mb-2">
                  <Shield className="text-afas-green" size={32} />
                </div>
                <h3 className="card-title text-afas-green">Notre Vision</h3>
                <p className="text-sm text-gray-600">
                  Une société où chaque individu peut réaliser son potentiel
                </p>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mb-2">
                  <TrendingUp className="text-afas-orange" size={32} />
                </div>
                <h3 className="card-title text-afas-green">Notre Impact</h3>
                <p className="text-sm text-gray-600">
                  Des centaines de vies transformées grâce à nos programmes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-afas-green mb-4">
              Nos Programmes
            </h2>
            <div className="w-24 h-1 bg-afas-orange mx-auto mb-6"></div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Découvrez nos différents programmes conçus pour répondre aux besoins 
              spécifiques de chaque bénéficiaire
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* PAIP */}
            <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
              <figure className="px-4 pt-4">
                <div className="w-full h-48 bg-base-100 rounded-lg flex items-center justify-center">
                  <PaipLogo className="w-32 h-32" />
                </div>
              </figure>
              <div className="card-body">
                <h3 className="card-title text-afas-green">PAIP</h3>
                <p className="text-gray-600">
                  Programme d'Accompagnement et d'Insertion Professionnelle pour
                  l'autonomisation des jeunes et des femmes.
                </p>
                <div className="card-actions justify-end mt-4">
                  <Link to="/programmes" className="btn btn-primary btn-sm">
                    Découvrir
                  </Link>
                </div>
              </div>
            </div>

            {/* AFAS Kids */}
            <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
              <figure className="px-4 pt-4">
                <div className="w-full h-48 bg-base-100 rounded-lg flex items-center justify-center">
                  <AfasKidsLogo className="w-32 h-32" />
                </div>
              </figure>
              <div className="card-body">
                <h3 className="card-title text-afas-green">AFAS Kids</h3>
                <p className="text-gray-600">
                  Programme éducatif pour préparer les enfants au monde de demain
                  à travers un apprentissage ludique et innovant.
                </p>
                <div className="card-actions justify-end mt-4">
                  <Link to="/programmes" className="btn btn-primary btn-sm">
                    Découvrir
                  </Link>
                </div>
              </div>
            </div>

            {/* AFAS Elykia */}
            <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
              <figure className="px-4 pt-4">
                <div className="w-full h-48 bg-base-100 rounded-lg flex items-center justify-center">
                  <AfasElykiaLogo className="w-32 h-32" />
                </div>
              </figure>
              <div className="card-body">
                <h3 className="card-title text-afas-green">AFAS Elykia</h3>
                <p className="text-gray-600">
                  Programme d'accompagnement vers l'autonomie pour les jeunes,
                  de l'aide à l'émancipation complète.
                </p>
                <div className="card-actions justify-end mt-4">
                  <Link to="/action-sociale" className="btn btn-primary btn-sm">
                    Découvrir
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-afas-green text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à commencer votre parcours ?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Rejoignez l'AFAS et bénéficiez de nos programmes de formation et 
            d'accompagnement pour construire votre avenir.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/inscription" className="btn btn-secondary btn-lg">
              S'inscrire maintenant
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-afas-green">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="stats stats-vertical lg:stats-horizontal shadow w-full bg-base-100">
            <div className="stat place-items-center">
              <div className="stat-title text-afas-green">Bénéficiaires</div>
              <div className="stat-value text-afas-orange">500+</div>
              <div className="stat-desc text-gray-500">Depuis notre création</div>
            </div>
            <div className="stat place-items-center">
              <div className="stat-title text-afas-green">Formations</div>
              <div className="stat-value text-afas-orange">50+</div>
              <div className="stat-desc text-gray-500">Programmes disponibles</div>
            </div>
            <div className="stat place-items-center">
              <div className="stat-title text-afas-green">Partenaires</div>
              <div className="stat-value text-afas-orange">30+</div>
              <div className="stat-desc text-gray-500">Organisations partenaires</div>
            </div>
            <div className="stat place-items-center">
              <div className="stat-title text-afas-green">Taux de réussite</div>
              <div className="stat-value text-afas-orange">85%</div>
              <div className="stat-desc text-gray-500">Insertion professionnelle</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
