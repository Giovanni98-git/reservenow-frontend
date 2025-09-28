import { Link } from "react-router-dom";

export const Home = () => (
  <div>
    {/* Section Hero */}
    <div
      className="relative h-[80vh] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      {/* Overlay pour assombrir l'image de fond */}
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      {/* Contenu de la Hero */}
      <div className="relative z-10 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Bienvenue au Restaurant</h1>
        <p className="text-xl md:text-2xl mb-6">Découvrez des plats savoureux et réservez votre table dès maintenant !</p>
        <Link
          to="/reservations"
          className="inline-block bg-amber-400 text-black font-semibold py-3 px-6 rounded-lg hover:bg-amber-500 transition-colors"
        >
          reserver maintenant
        </Link>
      </div>
    </div>
  </div>
);