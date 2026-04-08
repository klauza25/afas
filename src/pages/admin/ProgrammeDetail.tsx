import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Clock, DollarSign, CheckCircle, MapPin, BookOpen } from 'lucide-react';

export default function ProgrammeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Données factices pour la démo
  const programme = {
    id: parseInt(id || '0'),
    nom: 'Formation en Entrepreneuriat',
    description: 'Apprenez à créer et gérer votre propre entreprise de A à Z avec un accompagnement personnalisé par des experts.',
    categorie: 'Formation Pro',
    duree: '3 mois',
    prix: 130000,
    places: 30,
    inscrits: 28,
    objectifs: 'Maîtriser les bases de l\'entrepreneuriat et créer son business plan',
    contenu: `Module 1: Étude de marché
- Analyse du secteur
- Identification de la cible
- Analyse de la concurrence

Module 2: Business plan
- Modèle économique
- Plan financier
- Stratégie marketing

Module 3: Financement
- Sources de financement
- Dossier de crédit
- Subventions et aides`,
    prerequis: 'Aucun prérequis spécifique. Motivation et esprit d\'entreprise requis.',
    certificat: true,
    statut: 'actif' as 'actif' | 'inactif',
    formateur: 'Jean Mukendi',
    lieu: 'Kinshasa, Gombe',
    dateDebut: '15 Avril 2026'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/admin/programmes')}
          className="btn btn-ghost btn-circle"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Détails du Programme</h2>
          <p className="text-gray-500 mt-1">ID: #{programme.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Info Card */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="inline-block px-3 py-1 bg-afas-green/10 text-afas-green rounded-full text-sm font-medium mb-2">
                  {programme.categorie}
                </span>
                <h1 className="text-2xl font-bold text-gray-800">{programme.nom}</h1>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                programme.statut === 'actif'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {programme.statut}
              </span>
            </div>
            
            <p className="text-gray-600 mb-6">{programme.description}</p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Clock className="text-afas-green" size={24} />
                <div>
                  <p className="text-xs text-gray-500">Durée</p>
                  <p className="font-semibold text-gray-800">{programme.duree}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Users className="text-blue-600" size={24} />
                <div>
                  <p className="text-xs text-gray-500">Inscrits</p>
                  <p className="font-semibold text-gray-800">{programme.inscrits}/{programme.places}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <DollarSign className="text-afas-orange" size={24} />
                <div>
                  <p className="text-xs text-gray-500">Prix</p>
                  <p className="font-semibold text-gray-800">
                    {programme.prix === 0 ? 'Gratuit' : `${programme.prix.toLocaleString()} FCFA`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <CheckCircle className="text-green-600" size={24} />
                <div>
                  <p className="text-xs text-gray-500">Certificat</p>
                  <p className="font-semibold text-gray-800">{programme.certificat ? 'Oui' : 'Non'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Objectifs */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <CheckCircle size={20} className="text-afas-green" />
              Objectifs pédagogiques
            </h3>
            <p className="text-gray-600">{programme.objectifs}</p>
          </div>

          {/* Contenu */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen size={20} className="text-afas-green" />
              Contenu de la formation
            </h3>
            <div className="whitespace-pre-line text-gray-600">{programme.contenu}</div>
          </div>

          {/* Prérequis */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Prérequis</h3>
            <p className="text-gray-600">{programme.prerequis}</p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Info Formateur */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Informations pratiques</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="text-gray-400" size={20} />
                <div>
                  <p className="text-xs text-gray-500">Lieu</p>
                  <p className="font-medium text-gray-800">{programme.lieu}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-gray-400" size={20} />
                <div>
                  <p className="text-xs text-gray-500">Date de début</p>
                  <p className="font-medium text-gray-800">{programme.dateDebut}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="text-gray-400" size={20} />
                <div>
                  <p className="text-xs text-gray-500">Formateur</p>
                  <p className="font-medium text-gray-800">{programme.formateur}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Taux de remplissage</h3>
            <div className="mb-2">
              <div className="flex justify-between text-sm text-gray-500 mb-1">
                <span>Places occupées</span>
                <span>{Math.round((programme.inscrits / programme.places) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    programme.inscrits / programme.places > 0.8
                      ? 'bg-afas-orange'
                      : 'bg-afas-green'
                  }`}
                  style={{ width: `${(programme.inscrits / programme.places) * 100}%` }}
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              {programme.places - programme.inscrits} places restantes
            </p>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => navigate(`/admin/programmes/${programme.id}/edit`)}
                className="btn btn-primary w-full"
              >
                Modifier le programme
              </button>
              <button className="btn btn-outline w-full">
                Voir les inscrits
              </button>
              <button className="btn btn-ghost w-full text-red-600 hover:bg-red-50">
                Supprimer le programme
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
