import { useState } from 'react';
import { Search, Filter, Download, Eye, Mail, Phone, CheckCircle, XCircle, Clock } from 'lucide-react';

interface Inscription {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  programme: string;
  date: string;
  statut: 'confirmé' | 'en attente' | 'annulé';
  message: string;
}

export default function Inscriptions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatut, setFilterStatut] = useState<string>('tous');
  const [filterProgramme, setFilterProgramme] = useState<string>('tous');

  // Données factices pour la démo
  const [inscriptions] = useState<Inscription[]>([
    {
      id: 1,
      nom: 'Kumba',
      prenom: 'Marie',
      email: 'marie.kumba@email.com',
      telephone: '+243 99 123 4567',
      programme: 'PAIP',
      date: '2026-03-30',
      statut: 'confirmé',
      message: 'Je souhaite me former en entrepreneuriat.'
    },
    {
      id: 2,
      nom: 'Mutombo',
      prenom: 'Jean',
      email: 'jean.mutombo@email.com',
      telephone: '+243 81 234 5678',
      programme: 'AFAS Kids',
      date: '2026-03-29',
      statut: 'en attente',
      message: 'Inscription pour mon enfant de 8 ans.'
    },
    {
      id: 3,
      nom: 'Ilunga',
      prenom: 'Grace',
      email: 'grace.ilunga@email.com',
      telephone: '+243 97 345 6789',
      programme: 'Entrepreneuriat',
      date: '2026-03-29',
      statut: 'confirmé',
      message: 'J\'ai un projet de création d\'entreprise.'
    },
    {
      id: 4,
      nom: 'Kabeya',
      prenom: 'Patrick',
      email: 'patrick.kabeya@email.com',
      telephone: '+243 82 456 7890',
      programme: 'Informatique',
      date: '2026-03-28',
      statut: 'annulé',
      message: ''
    },
    {
      id: 5,
      nom: 'Mpoyo',
      prenom: 'Sarah',
      email: 'sarah.mpoyo@email.com',
      telephone: '+243 99 567 8901',
      programme: 'PAIP',
      date: '2026-03-28',
      statut: 'confirmé',
      message: 'Très motivée pour cette formation.'
    },
    {
      id: 6,
      nom: 'Nkulu',
      prenom: 'David',
      email: 'david.nkulu@email.com',
      telephone: '+243 81 678 9012',
      programme: 'Développement Personnel',
      date: '2026-03-27',
      statut: 'en attente',
      message: 'Je veux améliorer mes compétences.'
    }
  ]);

  const programmes = ['tous', 'PAIP', 'AFAS Kids', 'Entrepreneuriat', 'Informatique', 'Développement Personnel'];

  const filteredInscriptions = inscriptions.filter((item) => {
    const matchSearch = item.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatut = filterStatut === 'tous' || item.statut === filterStatut;
    const matchProgramme = filterProgramme === 'tous' || item.programme === filterProgramme;
    return matchSearch && matchStatut && matchProgramme;
  });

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

  const handleExport = () => {
    alert('Export CSV téléchargé !');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Gestion des Inscriptions</h2>
          <p className="text-gray-500 mt-1">Consultez et gérez les inscriptions</p>
        </div>
        <button
          onClick={handleExport}
          className="btn btn-outline gap-2"
        >
          <Download size={20} />
          Exporter CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher par nom, prénom ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green"
            />
          </div>

          {/* Filter by Statut */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={filterStatut}
              onChange={(e) => setFilterStatut(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green appearance-none"
            >
              <option value="tous">Tous les statuts</option>
              <option value="confirmé">Confirmé</option>
              <option value="en attente">En attente</option>
              <option value="annulé">Annulé</option>
            </select>
          </div>

          {/* Filter by Programme */}
          <div>
            <select
              value={filterProgramme}
              onChange={(e) => setFilterProgramme(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-afas-green appearance-none"
            >
              <option value="tous">Tous les programmes</option>
              {programmes.filter(p => p !== 'tous').map((programme) => (
                <option key={programme} value={programme}>{programme}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-gray-600">
          {filteredInscriptions.length} inscription{filteredInscriptions.length > 1 ? 's' : ''} trouvée{filteredInscriptions.length > 1 ? 's' : ''}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Candidat</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Contact</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Programme</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Statut</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredInscriptions.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-800">{item.nom} {item.prenom}</p>
                    <p className="text-xs text-gray-500">ID: #{item.id}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail size={14} />
                        {item.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone size={14} />
                        {item.telephone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-afas-green/10 text-afas-green rounded-full text-sm font-medium">
                      {item.programme}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatutColor(item.statut)}`}>
                      {getStatutIcon(item.statut)}
                      {item.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600"
                        title="Voir les détails"
                      >
                        <Eye size={18} />
                      </button>
                      <a
                        href={`mailto:${item.email}`}
                        className="p-2 hover:bg-afas-green/10 rounded-lg transition-colors text-afas-green"
                        title="Envoyer un email"
                      >
                        <Mail size={18} />
                      </a>
                      <a
                        href={`tel:${item.telephone}`}
                        className="p-2 hover:bg-afas-orange/10 rounded-lg transition-colors text-afas-orange"
                        title="Appeler"
                      >
                        <Phone size={18} />
                      </a>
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
