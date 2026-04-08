import { useState } from 'react';
import { FileText, Plus, Edit, Trash2, Eye } from 'lucide-react';

interface Page {
  id: number;
  titre: string;
  slug: string;
  statut: 'publié' | 'brouillon';
  dateModification: string;
}

export default function PagesList() {
  const [pages] = useState<Page[]>([
    { id: 1, titre: 'Accueil', slug: '/', statut: 'publié', dateModification: '2026-03-28' },
    { id: 2, titre: 'À propos', slug: '/about', statut: 'publié', dateModification: '2026-03-25' },
    { id: 3, titre: 'Programmes', slug: '/programmes', statut: 'publié', dateModification: '2026-03-30' },
    { id: 4, titre: 'Formations', slug: '/formations', statut: 'publié', dateModification: '2026-03-20' },
    { id: 5, titre: 'Action sociale', slug: '/action-sociale', statut: 'publié', dateModification: '2026-03-15' },
    { id: 6, titre: 'Actualités', slug: '/actualites', statut: 'publié', dateModification: '2026-03-28' },
    { id: 7, titre: 'Partenariats', slug: '/partenariats', statut: 'publié', dateModification: '2026-04-01' },
    { id: 8, titre: 'Contact', slug: '/contact', statut: 'publié', dateModification: '2026-03-10' },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Gestion des Pages</h2>
          <p className="text-gray-500 mt-1">Gérez le contenu des pages du site</p>
        </div>
        <button className="btn btn-primary gap-2">
          <Plus size={20} />
          Nouvelle page
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Page</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Slug</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Statut</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Dernière modif.</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {pages.map((page) => (
                <tr key={page.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-afas-green/10 rounded-lg flex items-center justify-center">
                        <FileText className="text-afas-green" size={20} />
                      </div>
                      <span className="font-medium text-gray-800">{page.titre}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">{page.slug}</code>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      page.statut === 'publié'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {page.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{page.dateModification}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <a
                        href={page.slug}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600"
                        title="Voir"
                      >
                        <Eye size={18} />
                      </a>
                      <button
                        className="p-2 hover:bg-afas-orange/10 rounded-lg transition-colors text-afas-orange"
                        title="Modifier"
                      >
                        <Edit size={18} />
                      </button>
                      <button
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
