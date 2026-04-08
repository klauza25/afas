import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

export default function News() {
  const news = [
    {
      title: 'Nouvelle session de formation en entrepreneuriat',
      date: '15 Mars 2024',
      category: 'Formations',
      excerpt: 'L\'AFAS lance une nouvelle session de formation en entrepreneuriat destinée aux jeunes porteurs de projets.',
      image: 'from-afas-green to-afas-green/70'
    },
    {
      title: 'Cérémonie de remise des certificats',
      date: '10 Mars 2024',
      category: 'Événements',
      excerpt: 'Plus de 50 bénéficiaires ont reçu leurs certificats de formation lors d\'une cérémonie officielle.',
      image: 'from-afas-orange to-afas-orange-light'
    },
    {
      title: 'Partenariat avec une entreprise locale',
      date: '5 Mars 2024',
      category: 'Partenariats',
      excerpt: 'L\'AFAS signe un partenariat stratégique pour faciliter l\'insertion professionnelle de nos bénéficiaires.',
      image: 'from-afas-green to-afas-orange'
    },
    {
      title: 'Lancement du programme AFAS Kids 2024',
      date: '1 Mars 2024',
      category: 'Programmes',
      excerpt: 'Le programme AFAS Kids ouvre ses inscriptions pour l\'année 2024 avec de nouvelles activités.',
      image: 'from-afas-orange to-afas-green'
    },
    {
      title: 'Journée portes ouvertes',
      date: '20 Février 2024',
      category: 'Événements',
      excerpt: 'Venez découvrir l\'AFAS et nos programmes lors de notre journée portes ouvertes annuelle.',
      image: 'from-afas-green to-afas-green/70'
    },
    {
      title: 'Témoignage : Le parcours inspirant de Jean',
      date: '15 Février 2024',
      category: 'Témoignages',
      excerpt: 'Découvrez comment Jean a transformé sa vie grâce au programme AFAS Elykia.',
      image: 'from-afas-orange to-afas-orange-light'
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
              Actualités
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Restez informés de nos dernières nouvelles et événements
            </p>
          </div>
        </div>
      </div>

      {/* News Grid */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <div key={index} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                <figure className="px-4 pt-4">
                  <div className={`w-full h-48 bg-gradient-to-br ${item.image} rounded-lg flex items-center justify-center`}>
                    <Calendar className="text-white" size={64} />
                  </div>
                </figure>
                <div className="card-body">
                  <div className="flex justify-between items-center mb-2">
                    <div className="badge badge-secondary">{item.category}</div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar size={14} />
                      <span>{item.date}</span>
                    </div>
                  </div>
                  <h3 className="card-title text-afas-green text-lg">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.excerpt}</p>
                  <div className="card-actions justify-end mt-4">
                    <button className="btn btn-primary btn-sm">
                      Lire la suite
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12">
            <div className="join">
              <button className="join-item btn btn-outline">1</button>
              <button className="join-item btn btn-outline">2</button>
              <button className="join-item btn btn-outline">3</button>
              <button className="join-item btn btn-outline">→</button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="card bg-afas-green text-white shadow-xl">
            <div className="card-body items-center text-center">
              <h2 className="card-title text-2xl mb-4">
                Abonnez-vous à notre newsletter
              </h2>
              <p className="mb-6 text-white/90">
                Recevez nos dernières actualités et opportunités directement dans votre boîte email
              </p>
              <div className="form-control w-full max-w-md">
                <div className="join">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    className="input input-bordered join-item flex-1 text-gray-900"
                  />
                  <button className="btn btn-secondary join-item">
                    S'abonner
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-afas-green text-center mb-12">
            Événements à Venir
          </h2>

          <div className="space-y-4">
            {[
              {
                title: 'Session d\'information sur les formations',
                date: '25 Avril 2024',
                time: '14:00 - 17:00',
                location: 'Siège AFAS'
              },
              {
                title: 'Atelier de développement personnel',
                date: '2 Mai 2024',
                time: '09:00 - 12:00',
                location: 'Centre de formation AFAS'
              },
              {
                title: 'Forum emploi et stages',
                date: '15 Mai 2024',
                time: '08:00 - 18:00',
                location: 'Salle des fêtes'
              }
            ].map((event, index) => (
              <div key={index} className="collapse collapse-arrow bg-base-100 shadow-lg">
                <input type="radio" name="my-accordion-2" defaultChecked={index === 0} />
                <div className="collapse-title text-xl font-medium text-afas-green">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-afas-orange/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="text-afas-orange" size={24} />
                    </div>
                    <div>
                      <p className="text-lg">{event.title}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {event.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="collapse-content">
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <User size={16} />
                    <span>{event.location}</span>
                  </div>
                  <p className="text-gray-700 mb-4">
                    Rejoignez-nous pour cet événement enrichissant. Places limitées, 
                    inscription obligatoire.
                  </p>
                  <button className="btn btn-primary btn-sm">
                    S'inscrire
                    <ArrowRight size={16} />
                  </button>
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
            Vous avez une actualité à partager ?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Vous êtes un ancien bénéficiaire et vous souhaitez partager votre 
            réussite ? Contactez-nous !
          </p>
          <Link to="/contact" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-afas-green">
            Nous contacter
          </Link>
        </div>
      </section>
    </div>
  );
}
