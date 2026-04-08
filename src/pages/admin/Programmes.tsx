import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, Search, Users, Clock, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Programme {
  id: number;
  nom: string;
  description: string;
  categorie: string;
  duree: string;
  prix: number;
  places: number;
  inscrits: number;
  statut: 'actif' | 'inactif' | 'complet';
  image: string;
}

export default function Programmes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategorie, setFilterCategorie] = useState<string>('toutes');

  // Données factices pour la démo
  const [programmes, setProgrammes] = useState<Programme[]>([
    {
      id: 1,
      nom: 'PAIP - Accompagnement et Insertion Professionnelle',
      description: 'Programme complet d\'accompagnement vers l\'emploi et l\'autonomisation.',
      categorie: 'Insertion Pro',
      duree: '6 mois',
      prix: 0,
      places: 50,
      inscrits: 42,
      statut: 'actif',
      image: '/PAIP.png'
    },
    {
      id: 2,
      nom: 'AFAS Kids',
      description: 'Programme éducatif et périscolaire pour enfants de 5 à 15 ans.',
      categorie: 'Éducation',
      duree: 'Annuel',
      prix: 150,
      places: 100,
      inscrits: 89,
      statut: 'actif',
      image: '/AFAS Kids.png'
    },
    {
      id: 3,
      nom: 'Formation en Entrepreneuriat',
      description: 'Apprenez à créer et gérer votre propre entreprise de A à Z.',
      categorie: 'Formation Pro',
      duree: '3 mois',
      prix: 200,
      places: 30,
      inscrits: 28,
      statut: 'complet',
      image: '/Entrepreneuriat.png'
    },
    {
      id: 4,
      nom: 'Informatique & Bureautique',
      description: 'Maîtrisez les outils informatiques essentiels pour le travail.',
      categorie: 'Formation Pro',
      duree: '4 mois',
      prix: 180,
      places: 25,
      inscrits: 18,
      statut: 'actif',
      image: '/Informatique.png'
    },
    {
      id: 5,
      nom: 'Développement Personnel',
      description: 'Renforcez votre confiance et vos compétences relationnelles.',
      categorie: 'Soft Skills',
      duree: '2 mois',
      prix: 120,
      places: 40,
      inscrits: 15,
      statut: 'actif',
      image: '/DevPerso.png'
    },
    {
      id: 6,
      nom: 'Anglais Professionnel',
      description: 'Améliorez votre anglais pour le monde du travail.',
      categorie: 'Langues',
      duree: '6 mois',
      prix: 250,
      places: 20,
      inscrits: 8,
      statut: 'actif',
      image: '/Anglais.png'
    },
    {
      id: 7,
      nom: 'Gestion & Comptabilité',
      description: 'Les bases de la gestion financière pour entrepreneurs.',
      categorie: 'Formation Pro',
      duree: '3 mois',
      prix: 190,
      places: 25,
      inscrits: 0,
      statut: 'inactif',
      image: '/Gestion.png'
    }
  ]);

  const categories = ['toutes', 'Insertion Pro', 'Éducation', 'Formation Pro', 'Soft Skills', 'Langues'];

  const filteredProgrammes = programmes.filter((item) => {
    const matchSearch = item.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategorie = filterCategorie === 'toutes' || item.categorie === filterCategorie;
    return matchSearch && matchCategorie;
  });

  const getStatutColor = (statut: string) => {
    switch (statut) {
      case 'actif': return 'bg-green-100 text-green-700';
      case 'inactif': return 'bg-gray-100 text-gray-600';
      case 'complet': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPlacesRestantes = (programme: Programme) => {
    return programme.places - programme.inscrits;
  };

  const handleDelete = (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce programme ?')) {
      setProgrammes(programmes.filter(p => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Gestion des Programmes</h2>
          <p className="text-gray-500 mt-1">Créez et gérez les programmes de formation</p>
        </div>
        <Link
          to="/admin/programmes/nouveau"
          className="btn btn-primary gap-2"
        >
          <Plus size={20} />
          Nouveau programme
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Programmes</p>
              <p className="text-2xl font-bold text-gray-800">{programmes.length}</p>
            </div>
            <div className="w-12 h-12 bg-afas-green/10 rounded-full flex items-center justify-center">
              <Users className="text-afas-green" size={24} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Programmes Actifs</p>
              <p className="text-2xl font-bold text-gray-800">
                {programmes.filter(p => p.statut === 'actif').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Clock className="text-green-600" size={24} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Inscrits</p>
              <p className="text-2xl font-bold text-gray-800">
                {programmes.reduce((acc, p) => acc + p.inscrits, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="text-blue-600" size={24} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Revenus Potentiels</p>
              <p className="text-2xl font-bold text-gray-800">
                {programmes.reduce((acc, p) => acc + (p.prix * p.inscrits), 0).toLocaleString()} $
              </p>
            </div>
            <div className="w-12 h-12 bg-afas-orange/10 rounded-full flex items-center justify-center">
              <DollarSign className="text-afas-orange" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher un programme..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
            />
          </div>

          {/* Filter by Categorie */}
          <div>
            <select
              value={filterCategorie}
              onChange={(e) => setFilterCategorie(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green appearance-none"
            >
              <option value="toutes">Toutes les catégories</option>
              {categories.filter(c => c !== 'toutes').map((categorie) => (
                <option key={categorie} value={categorie}>{categorie}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-gray-600">
          {filteredProgrammes.length} programme{filteredProgrammes.length > 1 ? 's' : ''} trouvé{filteredProgrammes.length > 1 ? 's' : ''}
        </div>
      </div>

      {/* Programmes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProgrammes.map((programme) => (
          <div
            key={programme.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Image Placeholder */}
            <div className="h-40 bg-gradient-to-br from-afas-green/20 to-afas-orange/20 flex items-center justify-center">
              <Users className="text-afas-green/50" size={64} />
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs font-medium text-afas-green bg-afas-green/10 px-2 py-1 rounded-full">
                  {programme.categorie}
                </span>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatutColor(programme.statut)}`}>
                  {programme.statut}
                </span>
              </div>

              <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{programme.nom}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{programme.description}</p>

              {/* Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-1">
                    <Clock size={14} /> Durée
                  </span>
                  <span className="font-medium text-gray-700">{programme.duree}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-1">
                    <Users size={14} /> Places
                  </span>
                  <span className="font-medium text-gray-700">
                    {getPlacesRestantes(programme)} / {programme.places}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-1">
                    <DollarSign size={14} /> Prix
                  </span>
                  <span className="font-medium text-gray-700">
                    {programme.prix === 0 ? 'Gratuit' : `${programme.prix} $`}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Taux de remplissage</span>
                  <span>{Math.round((programme.inscrits / programme.places) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      programme.statut === 'complet'
                        ? 'bg-red-500'
                        : programme.inscrits / programme.places > 0.8
                        ? 'bg-afas-orange'
                        : 'bg-afas-green'
                    }`}
                    style={{ width: `${(programme.inscrits / programme.places) * 100}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                <Link
                  to={`/admin/programmes/${programme.id}`}
                  className="flex-1 btn btn-ghost btn-sm text-blue-600 hover:bg-blue-50"
                >
                  <Eye size={16} />
                  Voir
                </Link>
                <Link
                  to={`/admin/programmes/${programme.id}/edit`}
                  className="flex-1 btn btn-ghost btn-sm text-afas-orange hover:bg-afas-orange/10"
                >
                  <Edit size={16} />
                  Modifier
                </Link>
                <button
                  onClick={() => handleDelete(programme.id)}
                  className="btn btn-ghost btn-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
