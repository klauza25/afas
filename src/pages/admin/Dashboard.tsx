import {
  Users,
  FileText,
  TrendingUp,
  Eye,
  DollarSign,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';

export default function AdminDashboard() {
  // Données factices pour la démo
  const stats = {
    totalInscriptions: 523,
    nouvellesInscriptions: 45,
    programmesActifs: 12,
    visiteursMois: 8432,
    revenusMois: 15600,
    tauxConversion: 12.5
  };

  const inscriptionsRecentes = [
    { id: 1, nom: 'Kumba', prenom: 'Marie', programme: 'PAIP', date: '2026-03-30', statut: 'confirmé' },
    { id: 2, nom: 'Mutombo', prenom: 'Jean', programme: 'AFAS Kids', date: '2026-03-29', statut: 'en attente' },
    { id: 3, nom: 'Ilunga', prenom: 'Grace', programme: 'Entrepreneuriat', date: '2026-03-29', statut: 'confirmé' },
    { id: 4, nom: 'Kabeya', prenom: 'Patrick', programme: 'Informatique', date: '2026-03-28', statut: 'annulé' },
    { id: 5, nom: 'Mpoyo', prenom: 'Sarah', programme: 'PAIP', date: '2026-03-28', statut: 'confirmé' },
  ];

  const actualitesRecentes = [
    { id: 1, titre: 'Nouvelle session de formation en entrepreneuriat', date: '2026-03-28', vues: 234 },
    { id: 2, titre: 'AFAS Kids lance ses activités périscolaires', date: '2026-03-25', vues: 189 },
    { id: 3, titre: 'Partenariat avec une organisation internationale', date: '2026-03-20', vues: 456 },
  ];

  const getStatutColor = (statut: string) => {
    switch (statut) {
      case 'confirmé': return 'bg-green-100 text-green-700';
      case 'en attente': return 'bg-yellow-100 text-yellow-700';
      case 'annulé': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatutIcon = (statut: string) => {
    switch (statut) {
      case 'confirmé': return <CheckCircle size={16} />;
      case 'en attente': return <Clock size={16} />;
      case 'annulé': return <XCircle size={16} />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Inscriptions</p>
              <p className="text-3xl font-bold text-gray-800">{stats.totalInscriptions}</p>
              <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp size={16} />
                +12% ce mois
              </p>
            </div>
            <div className="w-14 h-14 bg-afas-green/10 rounded-full flex items-center justify-center">
              <Users className="text-afas-green" size={28} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Nouvelles Inscriptions</p>
              <p className="text-3xl font-bold text-gray-800">{stats.nouvellesInscriptions}</p>
              <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp size={16} />
                +8% cette semaine
              </p>
            </div>
            <div className="w-14 h-14 bg-afas-orange/10 rounded-full flex items-center justify-center">
              <FileText className="text-afas-orange" size={28} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Visiteurs ce mois</p>
              <p className="text-3xl font-bold text-gray-800">{stats.visiteursMois.toLocaleString()}</p>
              <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                <Eye size={16} />
                +15% vs mois dernier
              </p>
            </div>
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
              <Eye className="text-blue-600" size={28} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Revenus ce mois</p>
              <p className="text-3xl font-bold text-gray-800">{stats.revenusMois.toLocaleString()} $</p>
              <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                <DollarSign size={16} />
                +5% ce mois
              </p>
            </div>
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
              <DollarSign className="text-green-600" size={28} />
            </div>
          </div>
        </div>
      </div>

      {/* Programmes Actifs & Taux de Conversion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Programmes Actifs</h3>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <TrendingUp className="text-purple-600" size={24} />
            </div>
          </div>
          <p className="text-4xl font-bold text-gray-800 mb-2">{stats.programmesActifs}</p>
          <p className="text-sm text-gray-500">Programmes en cours d'exécution</p>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">PAIP</span>
              <span className="text-sm font-semibold text-gray-800">156 inscrits</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">AFAS Kids</span>
              <span className="text-sm font-semibold text-gray-800">89 inscrits</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Formations Pro</span>
              <span className="text-sm font-semibold text-gray-800">278 inscrits</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Taux de Conversion</h3>
            <div className="w-12 h-12 bg-afas-orange/10 rounded-full flex items-center justify-center">
              <TrendingUp className="text-afas-orange" size={24} />
            </div>
          </div>
          <p className="text-4xl font-bold text-gray-800 mb-2">{stats.tauxConversion}%</p>
          <p className="text-sm text-gray-500">Visiteurs → Inscriptions</p>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-afas-orange h-3 rounded-full transition-all duration-500"
                style={{ width: `${stats.tauxConversion}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">Objectif: 15%</p>
          </div>
        </div>
      </div>

      {/* Inscriptions Récentes & Actualités */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inscriptions Récentes */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Inscriptions Récentes</h3>
            <a href="/admin/inscriptions" className="text-sm text-afas-green hover:underline">
              Voir tout
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                  <th className="pb-3 font-medium">Nom</th>
                  <th className="pb-3 font-medium">Programme</th>
                  <th className="pb-3 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {inscriptionsRecentes.map((inscription) => (
                  <tr key={inscription.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3">
                      <p className="font-medium text-gray-800">
                        {inscription.nom} {inscription.prenom}
                      </p>
                      <p className="text-xs text-gray-500">{inscription.date}</p>
                    </td>
                    <td className="py-3 text-gray-600">{inscription.programme}</td>
                    <td className="py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatutColor(inscription.statut)}`}>
                        {getStatutIcon(inscription.statut)}
                        {inscription.statut}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actualités Récentes */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Actualités Récentes</h3>
            <a href="/admin/actualites" className="text-sm text-afas-green hover:underline">
              Gérer
            </a>
          </div>
          <div className="space-y-4">
            {actualitesRecentes.map((actualite) => (
              <div
                key={actualite.id}
                className="flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div>
                  <p className="font-medium text-gray-800 mb-1">{actualite.titre}</p>
                  <p className="text-xs text-gray-500">{actualite.date}</p>
                </div>
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <Eye size={16} />
                  <span>{actualite.vues}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
