import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  // Données des réseaux sociaux pour un code plus propre
  const socialLinks = [
    {
      href: "https://facebook.com",
      label: "Facebook",
      path: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
    },
    {
      href: "https://instagram.com",
      label: "Instagram",
      path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.332.014 7.052.072 3.775.227 1.904 2.098.072 5.374.014 6.653 0 7.062 0 12s.014 5.347.072 6.627c.155 3.276 2.026 5.147 5.302 5.302C6.653 23.986 7.062 24 12 24s5.347-.014 6.627-.072c3.276-.155 5.147-2.026 5.302-5.302.058-1.28.072-1.689.072-6.627s-.014-5.347-.072-6.627c-.155-3.276-2.026-5.147-5.302-5.302C17.347.014 16.938 0 12 0zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"
    },
    {
      href: "https://twitter.com",
      label: "Twitter",
      path: "M23.643 4.937c-.835.37-1.732.62-2.675.733a4.67 4.67 0 002.048-2.578 9.3 9.3 0 01-2.958 1.13 4.66 4.66 0 00-7.938 4.25 13.229 13.229 0 01-9.602-4.868c-.4.69-.631 1.49-.631 2.342 0 1.616.823 3.043 2.072 3.878a4.647 4.647 0 01-2.11-.583v.06c0 2.257 1.605 4.138 3.737 4.566a4.647 4.647 0 01-2.103.08c.592 1.847 2.313 3.192 4.353 3.229A9.342 9.342 0 010 20.964a13.188 13.188 0 007.145 2.096c8.581 0 13.268-7.104 13.268-13.268 0-.202-.005-.403-.014-.602a9.5 9.5 0 002.323-2.413z"
    }
  ];

  return (
    <footer className="bg-black text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Section 1: Informations sur l'établissement */}
          <div>
            <h3 className="font-extrabold text-2xl mb-4 text-amber-400">Restaurant</h3>
            <address className="text-base text-gray-300 not-italic space-y-2">
              <p>123 Rue de l'Hospitalité</p>
              <p>75001 Paris, France</p>
              <p>Téléphone : <a href="tel:+33123456789" className="hover:text-amber-400 transition-colors">+33 1 23 45 67 89</a></p>
              <p>Email : <a href="mailto:contact@restaurant.fr" className="hover:text-amber-400 transition-colors">contact@restaurant.fr</a></p>
            </address>
          </div>

          {/* Section 2: Liens de navigation */}
          <div>
            <h3 className="font-bold text-lg mb-4">Liens utiles</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-amber-400 transition-colors font-medium">Home</Link></li>
              <li><Link to="/reservations" className="text-gray-300 hover:text-amber-400 transition-colors font-medium">Reservations</Link></li>
              <li><Link to="/dashboard" className="text-gray-300 hover:text-amber-400 transition-colors font-medium">Dashboard</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-amber-400 transition-colors font-medium">Contact</Link></li>
            </ul>
          </div>

          {/* Section 3: Réseaux sociaux */}
          <div>
            <h3 className="font-bold text-lg mb-4">Suivez-nous</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-amber-400 transition-colors"
                  aria-label={social.label}
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mention légale */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Restaurant. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
