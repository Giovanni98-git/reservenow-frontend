import React from 'react';

const TableCard = ({ table, onReserve }) => {
  const handleReserveClick = (e) => {
    e.stopPropagation(); // Empêche la propagation de l'événement
    if (table.status !== 'available') {
      return;
    }
    onReserve(table);
  };

  return (
    <div
      className={`rounded-2xl overflow-hidden shadow-lg bg-white transform transition-all duration-300 border ${
        table.status === 'available' 
          ? 'hover:shadow-xl hover:scale-105 border-gray-200' 
          : 'opacity-60 border-gray-300'
      }`}
    >
      <img
        className="w-full h-48 object-cover"
        src={table.img || 'https://via.placeholder.com/400x300?text=No+Image'}
        alt={table.name}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x300?text=Image+Failed';
        }}
      />
      <div className="p-5">
        <h2 className="font-bold text-xl mb-2 text-gray-800 truncate">{table.name}</h2>
        <div className="space-y-2 text-gray-600 text-sm">
          <p><span className="font-semibold">Type:</span> {table.type}</p>
          <p><span className="font-semibold">Capacité:</span> {table.capacity} personne(s)</p>
          <div className="flex items-center">
            <span className="font-semibold">Statut:</span>
            <span className={`ml-2 px-3 py-1 rounded-full text-xs font-bold ${
              table.status === 'available' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {table.status === 'available' ? 'Disponible' : 'Indisponible'}
            </span>
          </div>
        </div>
        {table.status === 'available' && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <button 
              onClick={handleReserveClick}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Réserver
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TableCard;