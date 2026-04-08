import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X } from 'lucide-react';

export default function NewsForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    titre: '',
    resume: '',
    contenu: '',
    auteur: 'Admin',
    statut: 'brouillon' as 'publié' | 'brouillon'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous ajouteriez la logique pour sauvegarder l'actualité
    alert('Actualité enregistrée avec succès !');
    navigate('/admin/actualites');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Nouvelle Actualité</h2>
          <p className="text-gray-500 mt-1">Créez une nouvelle actualité pour le site</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate('/admin/actualites')}
            className="btn btn-ghost gap-2"
          >
            <X size={20} />
            Annuler
          </button>
          <button
            type="submit"
            form="newsForm"
            className="btn btn-primary gap-2"
          >
            <Save size={20} />
            Enregistrer
          </button>
        </div>
      </div>

      {/* Form */}
      <form id="newsForm" onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Titre */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Titre de l'actualité *
              </label>
              <input
                type="text"
                value={formData.titre}
                onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
                placeholder="Entrez le titre..."
                required
              />
            </div>

            {/* Résumé */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Résumé *
              </label>
              <textarea
                value={formData.resume}
                onChange={(e) => setFormData({ ...formData, resume: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green resize-none"
                rows={3}
                placeholder="Entrez un résumé court..."
                required
              />
            </div>

            {/* Contenu */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contenu complet *
              </label>
              <textarea
                value={formData.contenu}
                onChange={(e) => setFormData({ ...formData, contenu: e.target.value })}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green resize-none"
                rows={12}
                placeholder="Entrez le contenu complet de l'actualité..."
                required
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publication */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Publication</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Statut
                  </label>
                  <select
                    value={formData.statut}
                    onChange={(e) => setFormData({ ...formData, statut: e.target.value as 'publié' | 'brouillon' })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
                  >
                    <option value="brouillon">Brouillon</option>
                    <option value="publié">Publié</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Auteur
                  </label>
                  <input
                    type="text"
                    value={formData.auteur}
                    onChange={(e) => setFormData({ ...formData, auteur: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
                  />
                </div>
              </div>
            </div>

            {/* Aperçu */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Aperçu</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Titre</p>
                  <p className="font-medium text-gray-800">{formData.titre || 'Non défini'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Résumé</p>
                  <p className="text-sm text-gray-600">{formData.resume || 'Non défini'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Statut</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    formData.statut === 'publié'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {formData.statut}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
