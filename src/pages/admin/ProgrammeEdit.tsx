import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, X, Upload } from 'lucide-react';

interface Programme {
  id: number;
  nom: string;
  description: string;
  categorie: string;
  duree: string;
  prix: number;
  places: number;
  inscrits: number;
  objectifs: string;
  contenu: string;
  prerequis: string;
  certificat: boolean;
  statut: 'actif' | 'inactif';
  image: string;
}

export default function ProgrammeEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<Omit<Programme, 'id' | 'inscrits'>>({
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
    statut: 'inactif',
    image: ''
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

  useEffect(() => {
    // Simuler le chargement des données
    if (id) {
      // Ici, vous feriez un appel API pour récupérer les données
      const programmeExemple: Programme = {
        id: parseInt(id),
        nom: 'Formation en Entrepreneuriat',
        description: 'Apprenez à créer et gérer votre propre entreprise de A à Z.',
        categorie: 'Formation Pro',
        duree: '3 mois',
        prix: 200,
        places: 30,
        inscrits: 28,
        objectifs: 'Maîtriser les bases de l\'entrepreneuriat',
        contenu: 'Module 1: Étude de marché\nModule 2: Business plan\nModule 3: Financement',
        prerequis: 'Aucun prérequis spécifique',
        certificat: true,
        statut: 'actif',
        image: ''
      };
      setFormData({
        nom: programmeExemple.nom,
        description: programmeExemple.description,
        categorie: programmeExemple.categorie,
        duree: programmeExemple.duree,
        prix: programmeExemple.prix,
        places: programmeExemple.places,
        objectifs: programmeExemple.objectifs,
        contenu: programmeExemple.contenu,
        prerequis: programmeExemple.prerequis,
        certificat: programmeExemple.certificat,
        statut: programmeExemple.statut,
        image: programmeExemple.image
      });
      setLoading(false);
    }
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous ajouteriez la logique pour sauvegarder le programme
    alert('Programme mis à jour avec succès !');
    navigate('/admin/programmes');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-afas-green"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Modifier le Programme</h2>
          <p className="text-gray-500 mt-1">Modifiez les informations du programme</p>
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

            {/* Infos */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
              <h4 className="font-semibold text-blue-800 mb-3">Informations</h4>
              <div className="space-y-2 text-sm text-blue-700">
                <p>• ID du programme: #{id}</p>
                <p>• Dernière modification: Aujourd'hui</p>
                <p>• Créé par: Admin</p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
