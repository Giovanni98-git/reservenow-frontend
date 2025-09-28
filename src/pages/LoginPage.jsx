import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { setAuthTokens} from '../api/axios';

const LoginPage = ({ setIsLoggedIn }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  // Suppression de la logique de redirection qui causait une boucle infinie.
  // Elle est gérée par le composant App.js.

  const handleToggle = () => {
    setIsRegister(!isRegister);
    setError(null);
    setSuccess(null);
    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    const endpoint = isRegister ? '/register/' : '/login/';
    const payload = isRegister
      ? { email, password, first_name: firstName, last_name: lastName }
      : { email, password };

    try {
      const response = await api.post(endpoint, payload, { skipAuth: true });

      if (!isRegister) {
        // Connexion réussie, sauvegarder les tokens et rediriger
        setAuthTokens(response.data.access, response.data.refresh);
        setSuccess('Connexion réussie ! Redirection...');
        
        // Appeler la fonction du parent pour mettre à jour l'état de connexion.
        // C'est cette mise à jour qui déclenchera la navigation dans App.js.
        setIsLoggedIn(true);

        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        // Inscription réussie
        setSuccess('Inscription réussie ! Vous pouvez maintenant vous connecter.');
        setIsRegister(false);
      }
    } catch (err) {
      console.error('Erreur:', err.response || err);
      let errorMessage = "Une erreur est survenue. Veuillez réessayer.";
      if (err.response?.data) {
        const errorData = err.response.data;
        if (errorData.email || errorData.password || errorData.non_field_errors || errorData.detail) {
          errorMessage = errorData.email?.[0] || errorData.password?.[0] || errorData.non_field_errors?.[0] || errorData.detail;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-8">
      <div className="container mx-auto p-6 max-w-md bg-white rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.01]">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          {isRegister ? 'Créer un compte' : 'Connexion'}
        </h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg flex items-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}
        
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
              placeholder="votre@email.com"
              required
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-2">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
              placeholder="Votre mot de passe"
              required
              disabled={loading}
              minLength={6}
            />
          </div>
          
          {isRegister && (
            <>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Prénom</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
                  placeholder="Votre prénom"
                  required
                  disabled={loading}
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-medium mb-2">Nom</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
                  placeholder="Votre nom"
                  required
                  disabled={loading}
                />
              </div>
            </>
          )}
          
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center ${
              loading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-amber-400 text-white hover:bg-amber-500'
            }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Chargement...
              </>
            ) : (isRegister ? "S'inscrire" : 'Se connecter')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={handleToggle}
            disabled={loading}
            className={`text-blue-600 hover:text-blue-800 underline transition-colors ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isRegister
              ? 'Déjà un compte ? Se connecter'
              : 'Pas encore de compte ? S\'inscrire'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
