import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Users, Award, ArrowRight, CheckCircle } from 'lucide-react';

export default function Training() {
  const formations = [
    {
      title: 'Formation en Entrepreneuriat',
      duration: '3 mois',
      level: 'Tous niveaux',
      description: 'Apprenez à créer, développer et gérer votre entreprise avec des experts du domaine.',
      modules: ['Étude de marché', 'Business plan', 'Gestion financière', 'Marketing digital', 'Stratégie de croissance']
    },
    {
      title: 'Formation Informatique & Bureautique',
      duration: '2 mois',
      level: 'Débutant à Avancé',
      description: 'Maîtrisez les outils informatiques essentiels pour le monde professionnel.',
      modules: ['Pack Office', 'Internet et email', 'Bases de données', 'Présentations professionnelles']
    },
    {
      title: 'Formation en Développement Web',
      duration: '6 mois',
      level: 'Intermédiaire',
      description: 'Devenez développeur web et créez des sites et applications modernes.',
      modules: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'Bases de données']
    },
    {
      title: 'Formation en Communication',
      duration: '2 mois',
      level: 'Tous niveaux',
      description: 'Développez vos compétences en communication écrite et orale.',
      modules: ['Communication professionnelle', 'Prise de parole en public', 'Rédaction', 'Communication digitale']
    },
    {
      title: 'Formation en Gestion de Projet',
      duration: '3 mois',
      level: 'Intermédiaire',
      description: 'Apprenez à planifier, exécuter et clôturer des projets avec succès.',
      modules: ['Méthodologies Agile', 'Planification', 'Gestion des risques', 'Leadership']
    },
    {
      title: 'Formation en Langues Étrangères',
      duration: '4 mois',
      level: 'Tous niveaux',
      description: 'Améliorez votre niveau en anglais, français ou autres langues.',
      modules: ['Compréhension orale', 'Expression écrite', 'Conversation', 'Préparation certifications']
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
              Nos Formations
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Des formations professionnelles pour booster votre carrière
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="text-afas-green" size={32} />
              </div>
              <h3 className="font-semibold text-afas-green mb-2">Contenu de Qualité</h3>
              <p className="text-sm text-gray-600">
                Des programmes actualisés et adaptés au marché
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-afas-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-afas-orange" size={32} />
              </div>
              <h3 className="font-semibold text-afas-green mb-2">Formateurs Experts</h3>
              <p className="text-sm text-gray-600">
                Apprenez avec des professionnels expérimentés
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-afas-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-afas-green" size={32} />
              </div>
              <h3 className="font-semibold text-afas-green mb-2">Horaires Flexibles</h3>
              <p className="text-sm text-gray-600">
                Formations en présentiel et en ligne
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-afas-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-afas-orange" size={32} />
              </div>
              <h3 className="font-semibold text-afas-green mb-2">Certification</h3>
              <p className="text-sm text-gray-600">
                Obtenez une certification reconnue
              </p>
            </div>
          </div>

          {/* Formations List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {formations.map((formation, index) => (
              <div key={index} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
                <div className="card-body">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="card-title text-afas-green text-xl">{formation.title}</h3>
                    <div className="badge badge-secondary">{formation.level}</div>
                  </div>
                  <p className="text-gray-600 mb-4">{formation.description}</p>
                  <div className="flex gap-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{formation.duration}</span>
                    </div>
                  </div>
                  <div className="mb-4">
                    <h4 className="font-semibold text-afas-green mb-2">Modules :</h4>
                    <ul className="space-y-1">
                      {formation.modules.map((module, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle size={14} className="text-afas-orange flex-shrink-0 mt-0.5" />
                          <span>{module}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="card-actions justify-end">
                    <Link to="/inscription" className="btn btn-primary">
                      S'inscrire
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-afas-green mb-4">
              Comment s'inscrire ?
            </h2>
            <p className="text-lg text-gray-700">
              Suivez ces étapes simples pour commencer votre formation
            </p>
          </div>

          <div className="steps steps-vertical lg:steps-horizontal">
            <div className="step step-primary">
              <div className="text-left ml-4">
                <h3 className="font-semibold text-afas-green">Choisir sa formation</h3>
                <p className="text-sm text-gray-600">Sélectionnez la formation qui correspond à vos objectifs</p>
              </div>
            </div>
            <div className="step step-primary">
              <div className="text-left ml-4">
                <h3 className="font-semibold text-afas-green">Remplir le formulaire</h3>
                <p className="text-sm text-gray-600">Complétez le formulaire d'inscription en ligne</p>
              </div>
            </div>
            <div className="step step-primary">
              <div className="text-left ml-4">
                <h3 className="font-semibold text-afas-green">Entretien</h3>
                <p className="text-sm text-gray-600">Participez à un entretien de motivation</p>
              </div>
            </div>
            <div className="step step-primary">
              <div className="text-left ml-4">
                <h3 className="font-semibold text-afas-green">Commencer</h3>
                <p className="text-sm text-gray-600">Démarrez votre formation</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/inscription" className="btn btn-secondary btn-lg">
              Commencer l'inscription
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-afas-green text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Une question sur nos formations ?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Notre équipe est disponible pour répondre à toutes vos questions 
            et vous accompagner dans votre choix.
          </p>
          <Link to="/contact" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-afas-green">
            Nous contacter
          </Link>
        </div>
      </section>
    </div>
  );
}
