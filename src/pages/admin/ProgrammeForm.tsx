import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X, Upload } from 'lucide-react';

export default function ProgrammeForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    categorie: 'Insertion Pro',
    duree: '',
    prix: 0,
    places: 0,
    objectifs: '',
    contenu: '',
    prerequis: '',
    certificat: true,
    statut: 'inactif' as 'actif' | 'inactif'
  });

  const categories = [
    'Insertion Pro',
    'Éducation',
    'Formation Pro',
    'Soft Skills',
    'Langues',
    'Artisanat',
    'Numérique'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous ajouteriez la logique pour sauvegarder le programme
    alert('Programme enregistré avec succès !');
    navigate('/admin/programmes');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Nouveau Programme</h2>
          <p className="text-gray-500 mt-1">Créez un nouveau programme de formation</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate('/admin/programmes')}
            className="btn btn-ghost gap-2"
          >
            <X size={20} />
            Annuler
          </button>
          <button
            type="submit"
            form="programmeForm"
            className="btn btn-primary gap-2"
          >
            <Save size={20} />
            Enregistrer
          </button>
        </div>
      </div>

      {/* Form */}
      <form id="programmeForm" onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations de base */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Informations de base
              </h3>
              
              <div className="space-y-4">
                {/* Nom */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom du programme *
                  </label>
                  <input
                    type="text"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
                    placeholder="Ex: Formation en Entrepreneuriat"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green resize-none"
                    rows={3}
                    placeholder="Décrivez le programme en quelques lignes..."
                    required
                  />
                </div>

                {/* Catégorie */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catégorie *
                  </label>
                  <select
                    value={formData.categorie}
                    onChange={(e) => setFormData({ ...formData, categorie: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Détails du programme */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Détails du programme
              </h3>
              
              <div className="space-y-4">
                {/* Objectifs */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Objectifs pédagogiques *
                  </label>
                  <textarea
                    value={formData.objectifs}
                    onChange={(e) => setFormData({ ...formData, objectifs: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green resize-none"
                    rows={4}
                    placeholder="Listez les objectifs d'apprentissage..."
                    required
                  />
                </div>

                {/* Contenu */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contenu de la formation *
                  </label>
                  <textarea
                    value={formData.contenu}
                    onChange={(e) => setFormData({ ...formData, contenu: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green resize-none"
                    rows={6}
                    placeholder="Décrivez le contenu détaillé de la formation..."
                    required
                  />
                </div>

                {/* Prérequis */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prérequis
                  </label>
                  <textarea
                    value={formData.prerequis}
                    onChange={(e) => setFormData({ ...formData, prerequis: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green resize-none"
                    rows={3}
                    placeholder="Quels sont les prérequis pour suivre cette formation ?"
                  />
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Image du programme
              </h3>
              
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-afas-green transition-colors cursor-pointer">
                <Upload className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 mb-2">
                  Glissez-déposez une image ou cliquez pour parcourir
                </p>
                <p className="text-sm text-gray-500">
                  PNG, JPG jusqu'à 5MB (1200x800px recommandé)
                </p>
                <input type="file" className="hidden" accept="image/*" />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Configuration */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Configuration
              </h3>
              
              <div className="space-y-4">
                {/* Durée */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Durée *
                  </label>
                  <input
                    type="text"
                    value={formData.duree}
                    onChange={(e) => setFormData({ ...formData, duree: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
                    placeholder="Ex: 3 mois, 6 semaines..."
                    required
                  />
                </div>

                {/* Prix */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prix (FCFA) *
                  </label>
                  <input
                    type="number"
                    value={formData.prix}
                    onChange={(e) => setFormData({ ...formData, prix: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
                    placeholder="0 pour gratuit"
                    min="0"
                    required
                  />
                  {formData.prix === 0 && (
                    <p className="text-xs text-green-600 mt-1">✓ Programme gratuit</p>
                  )}
                </div>

                {/* Places */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre de places *
                  </label>
                  <input
                    type="number"
                    value={formData.places}
                    onChange={(e) => setFormData({ ...formData, places: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
                    placeholder="Nombre maximum de participants"
                    min="1"
                    required
                  />
                </div>

                {/* Certificat */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="certificat"
                    checked={formData.certificat}
                    onChange={(e) => setFormData({ ...formData, certificat: e.target.checked })}
                    className="w-4 h-4 text-afas-green rounded focus:ring-afas-green"
                  />
                  <label htmlFor="certificat" className="text-sm font-medium text-gray-700">
                    Certificat de fin de formation
                  </label>
                </div>

                {/* Statut */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Statut *
                  </label>
                  <select
                    value={formData.statut}
                    onChange={(e) => setFormData({ ...formData, statut: e.target.value as 'actif' | 'inactif' })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
                  >
                    <option value="inactif">Inactif (Brouillon)</option>
                    <option value="actif">Actif (Visible sur le site)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Aperçu */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Aperçu
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Nom</p>
                  <p className="font-medium text-gray-800">{formData.nom || 'Non défini'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Catégorie</p>
                  <span className="inline-block px-2 py-1 bg-afas-green/10 text-afas-green rounded-full text-xs font-medium">
                    {formData.categorie}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Durée</p>
                  <p className="text-sm text-gray-600">{formData.duree || 'Non définie'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Prix</p>
                  <p className="text-sm font-medium text-gray-800">
                    {formData.prix === 0 ? 'Gratuit' : `${formData.prix.toLocaleString()} FCFA`}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Places</p>
                  <p className="text-sm text-gray-600">{formData.places || 0} places</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Statut</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    formData.statut === 'actif'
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
