import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ReservationForm from './ReservationForm.jsx';
import TableCard from './TableCard.jsx'; // Import du nouveau composant
import api, { isAuthenticated, handleLogout } from '../api/axios.js'; 

export const Reservations = () => {
  const [tables, setTables] = useState([]);
  const [filteredTables, setFilteredTables] = useState([]);
  const [paginatedTables, setPaginatedTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalMessage, setGlobalMessage] = useState({ type: null, text: null });
  const [filters, setFilters] = useState({
    name: '',
    capacity: '',
    type: '',
    status: '',
  });
  const [selectedTable, setSelectedTable] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const navigate = useNavigate();

  // Fonction de chargement des données depuis l'API
  const fetchTables = async () => {
    setLoading(true);
    setGlobalMessage({ type: null, text: null });
    try {
      const response = await api.get('/tablesaloons/');
      setTables(response.data);
    } catch (err) {
      console.error('Erreur lors du chargement des tables:', err);
      setGlobalMessage({ type: 'error', text: 'Erreur lors du chargement des tables. Veuillez réessayer.' });
    } finally {
      setLoading(false);
    }
  };

  // Charger les tables au montage initial du composant
  useEffect(() => {
    fetchTables();
  }, []);

  // Mettre à jour les tables filtrées à chaque changement de filtre ou de données
  useEffect(() => {
    const applyFilters = () => {
      let tempFiltered = tables.filter((table) => {
        // Filtrer par nom
        if (filters.name && !table.name.toLowerCase().includes(filters.name.toLowerCase())) {
          return false;
        }
        // Filtrer par capacité
        if (filters.capacity && table.capacity < parseInt(filters.capacity)) {
          return false;
        }
        // Filtrer par type
        if (filters.type && table.type !== filters.type) {
          return false;
        }
        // Filtrer par statut
        if (filters.status && table.status !== filters.status) {
          return false;
        }
        return true;
      });
      setFilteredTables(tempFiltered);
      setCurrentPage(1); // Réinitialiser la page à 1 lors de l'application des filtres
    };

    applyFilters();
  }, [filters, tables]);

  // Gérer la pagination après le filtrage
  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setPaginatedTables(filteredTables.slice(startIndex, endIndex));
  }, [filteredTables, currentPage]);

  // Gérer le changement des champs de filtre
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Gérer le clic sur le bouton Réserver
  const handleReserveClick = (table) => {
    if (table.status !== 'available') {
      setGlobalMessage({ type: 'info', text: 'Cette table est actuellement indisponible.' });
      return;
    }
    
    // Vérifier l'authentification avant d'ouvrir le formulaire
    if (!isAuthenticated()) {
      handleLogout();
      navigate('/login');
      return;
    }
    setSelectedTable(table);
  };

  // Gérer le succès d'une réservation pour rafraîchir la liste
  const handleReservationSuccess = () => {
    setSelectedTable(null);
    fetchTables();
  };

  // Réinitialiser les filtres
  const clearFilters = () => {
    setFilters({
      name: '',
      capacity: '',
      type: '',
      status: '',
    });
  };

  // Gérer le changement de page
  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= Math.ceil(filteredTables.length / itemsPerPage)) {
      setCurrentPage(newPage);
    }
  };

  const totalPages = Math.ceil(filteredTables.length / itemsPerPage);

  // Rendu conditionnel des états de chargement et d'erreur
  if (loading) {
    return <div className="flex justify-center items-center min-h-screen text-xl text-gray-600">Chargement...</div>;
  }

  return (
    <div className="container mx-auto p-4 sm:p-8">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8 sm:mb-12">
        Tables et Salons Disponibles
      </h1>
      
      {/* Section des filtres */}
      <div className="mb-8 p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-700">Filtrer les résultats</h2>
          <button
            onClick={clearFilters}
            className="text-sm bg-gray-200 text-gray-800 px-4 py-2 rounded-xl font-medium hover:bg-gray-300 transition-colors"
          >
            Effacer les filtres
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <label className="block text-gray-600 font-medium mb-1">Nom</label>
            <input
              type="text"
              name="name"
              value={filters.name}
              onChange={handleFilterChange}
              placeholder="Rechercher par nom..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-1">Capacité min</label>
            <input
              type="number"
              name="capacity"
              value={filters.capacity}
              onChange={handleFilterChange}
              min="1"
              placeholder="Capacité min"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-1">Type</label>
            <select
              name="type"
              value={filters.type}
              onChange={handleFilterChange}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">Tous les types</option>
              <option value="table">Table</option>
              <option value="saloon">Salon</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-1">Statut</label>
            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">Tous les statuts</option>
              <option value="available">Disponible</option>
              <option value="unavailable">Indisponible</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Message global (erreur ou info) */}
      {globalMessage.text && (
        <div className={`mb-6 p-4 rounded-lg text-center font-medium ${
          globalMessage.type === 'error' 
            ? 'bg-red-100 text-red-700' 
            : 'bg-blue-100 text-blue-700'
        }`}>
          {globalMessage.text}
        </div>
      )}

      {/* Résumé des résultats */}
      <div className="mb-6 text-center text-gray-600 font-medium">
        <p>
          {filteredTables.length} résultat(s) trouvé(s)
        </p>
      </div>

      {/* Grille des tables */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {paginatedTables.length > 0 ? (
          paginatedTables.map((table) => (
            <TableCard
              key={table.id}
              table={table}
              onReserve={handleReserveClick}
            />
          ))
        ) : (
          <div className="text-center text-gray-500 col-span-full py-16">
            <p className="text-4xl mb-4">😔</p>
            <p className="text-xl font-semibold mb-2">Aucune table ou salon ne correspond à vos critères.</p>
            <p className="text-gray-500">Essayez de réinitialiser les filtres pour voir plus d'options.</p>
            <button
              onClick={clearFilters}
              className="mt-4 bg-gray-300 text-gray-800 px-4 py-2 rounded-xl font-medium hover:bg-gray-400 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-4 mt-8">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-xl font-medium transition-colors ${
              currentPage === 1
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            Précédent
          </button>
          <span className="text-gray-700 font-medium">
            Page <span className="font-bold">{currentPage}</span> sur <span className="font-bold">{totalPages}</span>
          </span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-xl font-medium transition-colors ${
              currentPage === totalPages
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            Suivant
          </button>
        </div>
      )}

      {selectedTable && (
        <ReservationForm
          tableSaloon={selectedTable}
          onClose={() => setSelectedTable(null)}
          onSuccess={handleReservationSuccess}
        />
      )}
    </div>
  );
};