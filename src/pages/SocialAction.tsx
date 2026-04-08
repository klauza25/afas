import { Link } from 'react-router-dom';
import { Heart, Users, TrendingUp, Target, ArrowRight, CheckCircle } from 'lucide-react';

export default function SocialAction() {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero min-h-[50vh] hero-gradient">
        <div className="hero-overlay bg-opacity-30"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-2xl">
            <h1 className="mb-5 text-4xl md:text-5xl font-bold text-white">
              Action Sociale
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              De l'aide à l'autonomie - AFAS Elykia
            </p>
          </div>
        </div>
      </div>

      {/* AFAS Elykia Section */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-afas-orange/20 rounded-full flex items-center justify-center">
                  <Heart className="text-afas-orange" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-afas-green">AFAS Elykia</h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                AFAS Elykia est notre programme phare d'accompagnement vers l'autonomie. 
                Il s'adresse aux jeunes en situation de vulnérabilité et vise à les 
                accompagner dans leur parcours vers l'émancipation complète.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Notre approche holistique prend en compte tous les aspects de la vie 
                du jeune : logement, formation, emploi, santé, et insertion sociale.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Accompagnement personnalisé</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Aide au logement</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Suivi social régulier</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Insertion professionnelle</span>
                </div>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <figure className="px-4 pt-4">
                <div className="w-full h-80 bg-gradient-to-br from-afas-orange to-afas-orange-light rounded-lg flex items-center justify-center">
                  <Heart className="text-white" size={150} />
                </div>
              </figure>
              <div className="card-body">
                <p className="text-center text-gray-600 italic text-lg">
                  "De l'aide à l'autonomie"
                </p>
                <div className="grid grid-cols-2 gap-4 text-center mt-4">
                  <div>
                    <p className="text-3xl font-bold text-afas-orange">100+</p>
                    <p className="text-sm text-gray-600">Jeunes accompagnés</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-afas-orange">75%</p>
                    <p className="text-sm text-gray-600">Taux d'autonomie</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Objectives */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-afas-green text-center mb-8">
              Nos Objectifs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card bg-base-100 shadow-lg">
                <div className="card-body items-center text-center">
                  <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mb-4">
                    <Target className="text-afas-green" size={32} />
                  </div>
                  <h4 className="card-title text-afas-green mb-2">Autonomie Résidentielle</h4>
                  <p className="text-sm text-gray-600">
                    Aider les jeunes à trouver et maintenir un logement stable et adapté.
                  </p>
                </div>
              </div>

              <div className="card bg-base-100 shadow-lg">
                <div className="card-body items-center text-center">
                  <div className="w-16 h-16 bg-afas-orange/20 rounded-full flex items-center justify-center mb-4">
                    <TrendingUp className="text-afas-orange" size={32} />
                  </div>
                  <h4 className="card-title text-afas-green mb-2">Insertion Professionnelle</h4>
                  <p className="text-sm text-gray-600">
                    Accompagner vers l'emploi ou la formation qualifiante.
                  </p>
                </div>
              </div>

              <div className="card bg-base-100 shadow-lg">
                <div className="card-body items-center text-center">
                  <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mb-4">
                    <Users className="text-afas-green" size={32} />
                  </div>
                  <h4 className="card-title text-afas-green mb-2">Inclusion Sociale</h4>
                  <p className="text-sm text-gray-600">
                    Favoriser le lien social et l'intégration dans la communauté.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Support Services */}
          <div>
            <h3 className="text-2xl font-bold text-afas-green text-center mb-8">
              Nos Services d'Accompagnement
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
                <div className="card-body">
                  <h4 className="card-title text-afas-green">Suivi Social Individualisé</h4>
                  <p className="text-gray-600">
                    Chaque jeune bénéficie d'un référent social qui l'accompagne 
                    dans toutes les démarches administratives, sociales et personnelles.
                  </p>
                </div>
              </div>

              <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
                <div className="card-body">
                  <h4 className="card-title text-afas-green">Aide à la Formation</h4>
                  <p className="text-gray-600">
                    Orientation et financement de formations adaptées aux projets 
                    professionnels des jeunes.
                  </p>
                </div>
              </div>

              <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
                <div className="card-body">
                  <h4 className="card-title text-afas-green">Soutien Psychologique</h4>
                  <p className="text-gray-600">
                    Accès à des professionnels de la santé mentale pour un 
                    accompagnement psychologique si nécessaire.
                  </p>
                </div>
              </div>

              <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
                <div className="card-body">
                  <h4 className="card-title text-afas-green">Aide Financière</h4>
                  <p className="text-gray-600">
                    Soutien financier temporaire pour faciliter la transition 
                    vers l'autonomie complète.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-afas-green mb-4">
              L'Impact de Notre Action
            </h2>
            <p className="text-lg text-gray-700">
              Découvrez comment AFAS Elykia transforme des vies
            </p>
          </div>

          <div className="stats stats-vertical lg:stats-horizontal shadow w-full bg-base-100">
            <div className="stat place-items-center">
              <div className="stat-title text-afas-green">Jeunes Accompagnés</div>
              <div className="stat-value text-afas-orange">100+</div>
              <div className="stat-desc text-gray-500">Depuis le lancement</div>
            </div>
            <div className="stat place-items-center">
              <div className="stat-title text-afas-green">En Logement Autonome</div>
              <div className="stat-value text-afas-orange">75</div>
              <div className="stat-desc text-gray-500">Jeunes autonomes</div>
            </div>
            <div className="stat place-items-center">
              <div className="stat-title text-afas-green">En Formation/Emploi</div>
              <div className="stat-value text-afas-orange">85%</div>
              <div className="stat-desc text-gray-500">Taux d'insertion</div>
            </div>
            <div className="stat place-items-center">
              <div className="stat-title text-afas-green">Satisfaction</div>
              <div className="stat-value text-afas-orange">92%</div>
              <div className="stat-desc text-gray-500">Des bénéficiaires</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="text-afas-orange mx-auto mb-6" size={48} />
          <blockquote className="text-xl md:text-2xl text-gray-700 italic mb-6">
            "Grâce à AFAS Elykia, j'ai pu trouver un logement, reprendre mes études 
            et aujourd'hui je suis en voie de devenir autonome. L'équipe m'a soutenue 
            à chaque étape de mon parcours."
          </blockquote>
          <p className="text-afas-green font-semibold">— Marie, 22 ans, bénéficiaire AFAS Elykia</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-afas-green text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Vous souhaitez bénéficier de ce programme ?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Notre équipe est là pour vous accompagner. Contactez-nous pour 
            en savoir plus sur les critères d'éligibilité et le processus 
            d'admission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/inscription" className="btn btn-secondary btn-lg">
              Faire une demande
              <ArrowRight size={20} />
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
