import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { isAuthenticated, handleLogout } from '../api/axios.js';

const ReservationForm = ({ tableSaloon, onClose }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: '',
    start: '',
    end: '',
    people_count: 1,
  });
  const [errors, setErrors] = useState({});
  const [globalMessage, setGlobalMessage] = useState({ type: null, text: null });
  const [loading, setLoading] = useState(false);

  // Gérer l'état initial pour le cas où aucune table n'est sélectionnée
  if (!tableSaloon) {
    return (
      <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-white bg-opacity-90 border border-gray-400 rounded-xl p-8 max-w-sm w-full shadow-2xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Erreur</h2>
          <p className="text-red-600 mb-4">Aucune table ou salon sélectionné.</p>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 bg-gray-300 text-gray-800 rounded-xl font-medium hover:bg-gray-400 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
    setGlobalMessage({ type: null, text: null });
  };

  const validateForm = () => {
    const newErrors = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!formData.date) {
      newErrors.date = 'La date est requise.';
    } else {
      const selectedDate = new Date(formData.date);
      if (selectedDate < today) {
        newErrors.date = 'La date ne peut pas être dans le passé.';
      }
    }

    if (!formData.start) {
      newErrors.start = "L'heure de début est requise.";
    }
    if (!formData.end) {
      newErrors.end = "L'heure de fin est requise.";
    } else if (formData.start && formData.end) {
      const startTime = new Date(`1970-01-01T${formData.start}Z`);
      const endTime = new Date(`1970-01-01T${formData.end}Z`);
      if (endTime <= startTime) {
        newErrors.end = "L'heure de fin doit être postérieure à l'heure de début.";
      }
    }

    if (!formData.people_count) {
      newErrors.people_count = 'Le nombre de personnes est requis.';
    } else if (parseInt(formData.people_count) > tableSaloon.capacity) {
      newErrors.people_count = `Le nombre de personnes ne peut pas dépasser ${tableSaloon.capacity}.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGlobalMessage({ type: null, text: null });
    setLoading(true);

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    if (!isAuthenticated()) {
      setGlobalMessage({ type: 'error', text: 'Vous devez être connecté pour effectuer une réservation.' });
      handleLogout();
      navigate('/login');
      setLoading(false);
      return;
    }

    const payload = {
      date: formData.date,
      start: `${formData.start}:00`,
      end: `${formData.end}:00`,
      people_count: parseInt(formData.people_count),
      table_saloon_id: tableSaloon.id,
    };

    try {
      const response = await api.post('/reservations/', payload);
      
      // La modal affichera ce message de succès pendant 2 secondes avant de se fermer.
      setGlobalMessage({ type: 'success', text: `Réservation pour ${response.data.table_saloon.name} confirmée !` });
      
      // On retire l'appel à onSuccess() pour éviter que le parent ne ferme la modal
      // trop rapidement. Le setTimeout gère tout le processus de fermeture.
      setTimeout(onClose, 2000);
      
    } catch (err) {
      const errorData = err.response?.data || {};
      const newErrors = {};
      let messageText = 'Une erreur est survenue lors de la réservation.';

      // Gérer les erreurs de champ
      Object.keys(errorData).forEach(key => {
        if (typeof errorData[key] === 'string' || Array.isArray(errorData[key])) {
          newErrors[key] = Array.isArray(errorData[key]) ? errorData[key][0] : errorData[key];
        }
      });

      // Si des erreurs de champ sont trouvées, on les affiche. Sinon, on cherche une erreur globale.
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
      } else if (errorData.non_field_errors) {
        messageText = Array.isArray(errorData.non_field_errors) ? errorData.non_field_errors[0] : errorData.non_field_errors;
      } else if (errorData.detail) {
        messageText = errorData.detail;
      }

      setGlobalMessage({ type: 'error', text: messageText });
    } finally {
      setLoading(false);
    }
  };

  const todayString = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white bg-opacity-90 border border-gray-400 rounded-xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Réserver une table</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="bg-gray-100 rounded-lg p-4 mb-4">
          <h3 className="text-lg font-semibold text-gray-700">Détails de la réservation</h3>
          <p className="text-gray-600">
            Vous réservez <span className="font-bold">{tableSaloon.name}</span>
          </p>
          <p className="text-gray-600">
            Capacité maximale : <span className="font-bold">{tableSaloon.capacity}</span> personnes
          </p>
        </div>

        {globalMessage.text && (
          <div
            className={`p-3 rounded-lg text-sm mb-4 ${
              globalMessage.type === 'error'
                ? 'bg-red-100 text-red-700'
                : 'bg-green-100 text-green-700'
            }`}
          >
            {globalMessage.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 font-medium mb-1">Date de réservation</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              min={todayString}
            />
            {errors.date && (
              <p className="text-red-600 text-sm mt-1">{errors.date}</p>
            )}
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-1">Heure de début</label>
            <input
              type="time"
              name="start"
              value={formData.start}
              onChange={handleChange}
              required
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              min="09:00"
              max="21:00"
              step="60"
            />
            {errors.start && (
              <p className="text-red-600 text-sm mt-1">{errors.start}</p>
            )}
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-1">Heure de fin</label>
            <input
              type="time"
              name="end"
              value={formData.end}
              onChange={handleChange}
              required
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              min="09:00"
              max="21:00"
              step="60"
            />
            {errors.end && (
              <p className="text-red-600 text-sm mt-1">{errors.end}</p>
            )}
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-1">Nombre de personnes</label>
            <input
              type="number"
              name="people_count"
              value={formData.people_count}
              onChange={handleChange}
              min="1"
              max={tableSaloon.capacity}
              required
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 transition-shadow"
            />
            {errors.people_count && (
              <p className="text-red-600 text-sm mt-1">{errors.people_count}</p>
            )}
            <p className="text-gray-500 text-sm mt-1">Capacité max: {tableSaloon.capacity}</p>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className={`py-2 px-4 rounded-xl font-medium transition-colors ${
                loading
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-300 text-gray-800 hover:bg-gray-400'
              }`}
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`py-2 px-4 rounded-xl font-medium transition-colors ${
                loading
                  ? 'bg-blue-300 text-white cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {loading ? 'En cours...' : 'Réserver'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReservationForm;
