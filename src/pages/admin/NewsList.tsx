import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

interface News {
  id: number;
  titre: string;
  resume: string;
  contenu: string;
  auteur: string;
  date: string;
  statut: 'publié' | 'brouillon';
  vues: number;
}

export default function NewsList() {
  const [searchTerm, setSearchTerm] = useState('');

  // Données factices pour la démo
  const [news, setNews] = useState<News[]>([
    {
      id: 1,
      titre: 'Nouvelle session de formation en entrepreneuriat',
      resume: 'L\'AFAS lance une nouvelle session de formation en entrepreneuriat pour accompagner les porteurs de projets.',
      contenu: 'Contenu complet...',
      auteur: 'Admin',
      date: '2026-03-28',
      statut: 'publié',
      vues: 234
    },
    {
      id: 2,
      titre: 'AFAS Kids lance ses activités périscolaires',
      resume: 'Découvrez les nouvelles activités périscolaires proposées aux enfants.',
      contenu: 'Contenu complet...',
      auteur: 'Marie K.',
      date: '2026-03-25',
      statut: 'publié',
      vues: 189
    },
    {
      id: 3,
      titre: 'Partenariat avec une organisation internationale',
      resume: 'L\'AFAS signe un partenariat stratégique pour développer ses programmes.',
      contenu: 'Contenu complet...',
      auteur: 'Admin',
      date: '2026-03-20',
      statut: 'publié',
      vues: 456
    },
    {
      id: 4,
      titre: 'Journée portes ouvertes',
      resume: 'Venez découvrir nos locaux et rencontrer nos équipes.',
      contenu: 'Contenu complet...',
      auteur: 'Jean P.',
      date: '2026-03-15',
      statut: 'brouillon',
      vues: 0
    }
  ]);

  const filteredNews = news.filter(item =>
    item.titre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette actualité ?')) {
      setNews(news.filter(n => n.id !== id));
    }
  };

  const handleToggleStatut = (id: number) => {
    setNews(news.map(n =>
      n.id === id
        ? { ...n, statut: n.statut === 'publié' ? 'brouillon' : 'publié' as 'publié' | 'brouillon' }
        : n
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Gestion des Actualités</h2>
          <p className="text-gray-500 mt-1">Créez et gérez les actualités du site</p>
        </div>
        <Link
          to="/admin/actualites/nouveau"
          className="btn btn-primary gap-2"
        >
          <Plus size={20} />
          Nouvelle actualité
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher une actualité..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Titre</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Auteur</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Statut</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Vues</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredNews.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-800">{item.titre}</p>
                    <p className="text-sm text-gray-500 truncate max-w-md">{item.resume}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.auteur}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.date}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleToggleStatut(item.id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        item.statut === 'publié'
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {item.statut}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.vues}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/admin/actualites/${item.id}`}
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600"
                        title="Voir"
                      >
                        <Eye size={18} />
                      </Link>
                      <Link
                        to={`/admin/actualites/${item.id}/edit`}
                        className="p-2 hover:bg-afas-orange/10 rounded-lg transition-colors text-afas-orange"
                        title="Modifier"
                      >
                        <Edit size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-600"
                        title="Supprimer"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
