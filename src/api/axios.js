import axios from "axios";

// URLs de l'API
export const API_BASE_URL =
  import.meta.env.RESERVENOW_API_URL || "http://localhost:8000/api/";
const TOKEN_REFRESH_URL = `${API_BASE_URL}token/refresh/`;

// Créer une instance Axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Fonctions utilitaires
export const handleLogout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  window.location.href = "/login";
};

export const setAuthTokens = (accessToken, refreshToken) => {
  localStorage.setItem("access_token", accessToken);
  localStorage.setItem("refresh_token", refreshToken);
};

const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const expirationTime = payload.exp * 1000;
    return Date.now() >= expirationTime;
  } catch (error) {
    console.error("Erreur lors du décodage du token :", error);
    return true;
  }
};

export const isAuthenticated = () => {
  const token = localStorage.getItem("access_token");
  return !!token && !isTokenExpired(token);
};

// Intercepteur de requêtes : ajoute le token d'accès
api.interceptors.request.use(
  (config) => {
    // Ne pas ajouter le token si l'option skipAuth est activée
    if (config.skipAuth) {
      return config;
    }

    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur de réponses : gère le rafraîchissement des tokens
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Gérer les erreurs 401 si la requête n'a pas déjà été relancée
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem("refresh_token");

      // Si le refresh token est manquant, déconnecter l'utilisateur
      if (!refreshToken) {
        handleLogout();
        return Promise.reject(error);
      }

      try {
        // Tenter de rafraîchir le token
        const response = await axios.post(TOKEN_REFRESH_URL, {
          refresh: refreshToken,
        });
        const newAccessToken = response.data.access;
        localStorage.setItem("access_token", newAccessToken);

        // Mettre à jour l'en-tête de la requête originale et la relancer
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // En cas d'échec du rafraîchissement, déconnecter l'utilisateur
        console.error("Échec du rafraîchissement du token :", refreshError);
        handleLogout();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
