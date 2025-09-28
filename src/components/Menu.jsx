import { useState, useEffect } from 'react';
import axios from 'axios';
import Card from './Card';

const MenuList = () => {
  const [menus, setMenus] = useState([]);
  const [filteredMenus, setFilteredMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  //const [sizeFilter, setSizeFilter] = useState('');
  const [rateFilter, setRateFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');

  // États pour la pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // Nombre d'éléments par page

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/menus/');
        setMenus(response.data);
        setFilteredMenus(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMenus();
  }, []);

  // Extraire les valeurs uniques pour les filtres
  //const uniqueSizes = [...new Set(menus.map((menu) => menu.size))].sort();
  const uniqueCountries = [...new Set(menus.map((menu) => menu.country))].sort();
  const uniqueRates = [1, 2, 3, 4, 5]; // Valeurs possibles pour rate

  // Appliquer les filtres et réinitialiser la pagination
  useEffect(() => {
    let filtered = menus;

    // Réinitialiser la page courante à 1 à chaque changement de filtre
    setCurrentPage(1); 

    // Filtre par recherche textuelle
    if (search) {
      filtered = filtered.filter(
        (menu) =>
          menu.name.toLowerCase().includes(search.toLowerCase()) ||
          menu.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filtre par note
    if (rateFilter) {
      filtered = filtered.filter((menu) => menu.rate === Number(rateFilter));
    }

    // Filtre par pays
    if (countryFilter) {
      filtered = filtered.filter((menu) => menu.country === countryFilter);
    }

    setFilteredMenus(filtered);
  }, [search, rateFilter, countryFilter, menus]);

  // Calcul des éléments de la page actuelle pour la pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredMenus.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredMenus.length / itemsPerPage);

  // Fonction pour changer de page
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (loading) {
    return <div className="text-center text-gray-600 mt-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-600 mt-10">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Our Menu</h1>
      {/* Formulaire de filtres */}
      <div className="mb-8 p-4 bg-white rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-gray-600 font-medium mb-1">Search</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or description..."
              className="w-full p-2 border rounded-lg"
            />
          </div>
          {/* <div>
            <label className="block text-gray-600 font-medium mb-1">Size</label>
            <select
              value={sizeFilter}
              onChange={(e) => setSizeFilter(e.target.value)}
              className="w-full p-2 border rounded-lg"
            >
              <option value="">All Sizes</option>
              {uniqueSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div> */}
          <div>
            <label className="block text-gray-600 font-medium mb-1">Rating</label>
            <select
              value={rateFilter}
              onChange={(e) => setRateFilter(e.target.value)}
              className="w-full p-2 border rounded-lg"
            >
              <option value="">All Ratings</option>
              {uniqueRates.map((rate) => (
                <option key={rate} value={rate}>
                  {rate} Stars
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-1">Country</label>
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="w-full p-2 border rounded-lg"
            >
              <option value="">All Countries</option>
              {uniqueCountries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {/* Grille des menus */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {currentItems.length > 0 ? (
          currentItems.map((menu) => (
            <Card
              key={menu.id}
              name={menu.name}
              description={menu.description}
              price={menu.price}
              rate={menu.rate}
              country={menu.country}
              img={menu.img}
              size={menu.size}
            />
          ))
        ) : (
          <div className="text-center text-gray-600 col-span-full">
            No menus match the selected filters.
          </div>
        )}
      </div>
      {/* Boutons de pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-8 space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-4 py-2 border rounded-lg ${
              currentPage === 1
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Précédent
          </button>
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => handlePageChange(index + 1)}
              className={`px-4 py-2 border rounded-lg ${
                currentPage === index + 1
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 border rounded-lg ${
              currentPage === totalPages
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Suivant
          </button>
        </div>
      )}
    </div>
  );
};

export default MenuList;