import { Link } from 'react-router-dom';
import { Users, BookOpen, GraduationCap, ArrowRight, CheckCircle } from 'lucide-react';

export default function Programs() {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero min-h-[50vh] hero-gradient">
        <div className="hero-overlay bg-opacity-30"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-2xl">
            <h1 className="mb-5 text-4xl md:text-5xl font-bold text-white">
              Nos Programmes
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Des solutions adaptées pour chaque bénéficiaire
            </p>
          </div>
        </div>
      </div>

      {/* PAIP Program */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-afas-green/10 rounded-full flex items-center justify-center">
                  <Users className="text-afas-green" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-afas-green">PAIP</h2>
              </div>
              <p className="text-lg text-gray-700 mb-4">
                Le Programme d'Accompagnement et d'Insertion Professionnelle (PAIP) 
                est conçu pour faciliter l'insertion socio-économique des jeunes et 
                des femmes en difficulté.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Ce programme offre un accompagnement complet, de la formation à 
                l'insertion professionnelle, en passant par le développement des 
                compétences personnelles et professionnelles.
              </p>
              <h3 className="text-xl font-semibold text-afas-green mb-4">
                Objectifs du programme :
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Développer les compétences professionnelles</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Faciliter l'accès à l'emploi</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Accompagner la création d'activités génératrices de revenus</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Renforcer l'autonomie et la confiance en soi</span>
                </li>
              </ul>
              <Link to="/inscription" className="btn btn-primary">
                S'inscrire au PAIP
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <figure className="px-4 pt-4">
                <div className="w-full h-80 bg-gradient-to-br from-afas-green to-afas-green/70 rounded-lg flex items-center justify-center">
                  <Users className="text-white" size={150} />
                </div>
              </figure>
              <div className="card-body">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-3xl font-bold text-afas-orange">200+</p>
                    <p className="text-sm text-gray-600">Bénéficiaires par an</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-afas-orange">80%</p>
                    <p className="text-sm text-gray-600">Taux d'insertion</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AFAS Kids Program */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-afas-orange/20 rounded-full flex items-center justify-center">
                  <BookOpen className="text-afas-orange" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-afas-green">AFAS Kids</h2>
              </div>
              <p className="text-lg text-gray-700 mb-4">
                AFAS Kids est un programme éducatif innovant destiné aux enfants. 
                Il vise à préparer les jeunes générations au monde de demain à 
                travers un apprentissage ludique et interactif.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Nous croyons que l'éducation est la clé pour construire un avenir 
                meilleur. C'est pourquoi nous offrons aux enfants un environnement 
                d'apprentissage stimulant et bienveillant.
              </p>
              <h3 className="text-xl font-semibold text-afas-green mb-4">
                Activités proposées :
              </h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Ateliers de découverte scientifique</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Cours de langues et communication</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Activités artistiques et créatives</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Initiation au numérique et coding</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-afas-orange flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">Sports et activités physiques</span>
                </li>
              </ul>
              <Link to="/inscription" className="btn btn-secondary">
                Inscrire mon enfant
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="lg:order-1">
              <div className="card bg-base-100 shadow-xl">
                <figure className="px-4 pt-4">
                  <div className="w-full h-80 bg-gradient-to-br from-afas-orange to-afas-orange-light rounded-lg flex items-center justify-center">
                    <BookOpen className="text-white" size={150} />
                  </div>
                </figure>
                <div className="card-body">
                  <p className="text-center text-gray-600 italic text-lg">
                    "Préparer les enfants au monde de demain"
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-center mt-4">
                    <div>
                      <p className="text-3xl font-bold text-afas-orange">150+</p>
                      <p className="text-sm text-gray-600">Enfants accompagnés</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-afas-orange">5-15</p>
                      <p className="text-sm text-gray-600">Tranches d'âge</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Training Programs */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-afas-green/10 rounded-full flex items-center justify-center">
                <GraduationCap className="text-afas-green" size={28} />
              </div>
              <h2 className="text-3xl font-bold text-afas-green">Autres Formations</h2>
            </div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Découvrez notre gamme de formations professionnelles conçues pour 
              répondre aux besoins du marché du travail
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body">
                <h3 className="card-title text-afas-green">Entrepreneuriat</h3>
                <p className="text-gray-600">
                  Apprenez à créer et gérer votre propre entreprise avec un 
                  accompagnement personnalisé.
                </p>
                <div className="card-actions justify-end mt-4">
                  <Link to="/formations" className="btn btn-primary btn-sm">
                    En savoir plus
                  </Link>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body">
                <h3 className="card-title text-afas-green">Informatique & Numérique</h3>
                <p className="text-gray-600">
                  Maîtrisez les outils numériques et les compétences tech 
                  indispensables aujourd'hui.
                </p>
                <div className="card-actions justify-end mt-4">
                  <Link to="/formations" className="btn btn-primary btn-sm">
                    En savoir plus
                  </Link>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body">
                <h3 className="card-title text-afas-green">Développement Personnel</h3>
                <p className="text-gray-600">
                  Renforcez votre confiance en vous et développez vos soft skills.
                </p>
                <div className="card-actions justify-end mt-4">
                  <Link to="/formations" className="btn btn-primary btn-sm">
                    En savoir plus
                  </Link>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body">
                <h3 className="card-title text-afas-green">Langues Étrangères</h3>
                <p className="text-gray-600">
                  Améliorez votre communication en français, anglais et autres 
                  langues internationales.
                </p>
                <div className="card-actions justify-end mt-4">
                  <Link to="/formations" className="btn btn-primary btn-sm">
                    En savoir plus
                  </Link>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body">
                <h3 className="card-title text-afas-green">Gestion & Finance</h3>
                <p className="text-gray-600">
                  Acquérez les compétences nécessaires pour gérer vos finances 
                  et projets.
                </p>
                <div className="card-actions justify-end mt-4">
                  <Link to="/formations" className="btn btn-primary btn-sm">
                    En savoir plus
                  </Link>
                </div>
              </div>
            </div>

            <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body">
                <h3 className="card-title text-afas-green">Artisanat & Métiers</h3>
                <p className="text-gray-600">
                  Formez-vous aux métiers de l'artisanat et développez des 
                  compétences pratiques.
                </p>
                <div className="card-actions justify-end mt-4">
                  <Link to="/formations" className="btn btn-primary btn-sm">
                    En savoir plus
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/formations" className="btn btn-outline btn-lg border-afas-green text-afas-green hover:bg-afas-green hover:text-white">
              Voir toutes les formations
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-afas-green text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Trouvez le programme qui vous correspond
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Nos équipes sont là pour vous accompagner dans le choix du programme 
            le plus adapté à vos besoins et à vos objectifs.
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
    </div>
  );
}
