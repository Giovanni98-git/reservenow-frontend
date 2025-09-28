import React, { useState } from "react";
import { Link } from "react-router-dom";

// Composant pour les liens de navigation (commun aux versions desktop et mobile)
const NavLinks = ({ isLoggedIn, handleLogout, closeMenu }) => (
  <>
    <ul className="flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-8">
      <li>
        <Link
          to="/"
          onClick={closeMenu}
          className="font-bold text-base xl:text-lg cursor-pointer hover:text-amber-400 transition-colors block py-2 lg:py-0"
        >
          Home
        </Link>
      </li>
      <li>
        <Link
          to="/reservations"
          onClick={closeMenu}
          className="font-bold text-base xl:text-lg cursor-pointer hover:text-amber-400 transition-colors block py-2 lg:py-0"
        >
          Reservations
        </Link>
      </li>
      {isLoggedIn && (
        <li>
          <Link
            to="/dashboard"
            onClick={closeMenu}
            className="font-bold text-base xl:text-lg cursor-pointer hover:text-amber-400 transition-colors block py-2 lg:py-0"
          >
            Dashboard
          </Link>
        </li>
      )}

      <li>
        <Link
          to="/contact"
          onClick={closeMenu}
          className="font-bold text-base xl:text-lg cursor-pointer hover:text-amber-400 transition-colors block py-2 lg:py-0"
        >
          Contact
        </Link>
      </li>
    </ul>

    <div className="pt-4 lg:pt-0 pb-3 border-t border-gray-700 lg:border-none lg:ml-8">
      {isLoggedIn ? (
        <button
          onClick={() => {
            handleLogout();
            closeMenu();
          }}
          className="w-full lg:w-auto bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors text-sm xl:text-base"
        >
          Se déconnecter
        </button>
      ) : (
        <Link
          to="/login"
          onClick={closeMenu}
          className="block w-full text-center lg:w-auto bg-amber-400 text-white py-2 px-4 rounded-lg font-medium hover:bg-amber-500 transition-colors text-sm xl:text-base"
        >
          Se connecter
        </Link>
      )}
    </div>
  </>
);

const Navbar = ({ isLoggedIn, handleLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-black text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h2 className="font-bold text-xl sm:text-2xl">Reservenow</h2>
          </div>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center">
            <NavLinks
              isLoggedIn={isLoggedIn}
              handleLogout={handleLogout}
              closeMenu={closeMenu}
            />
          </div>

          {/* Bouton du menu mobile */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-amber-400 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-colors"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">Ouvrir le menu principal</span>
              {isMenuOpen ? (
                <svg
                  className="block h-6 w-6"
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
              ) : (
                <svg
                  className="block h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      <div
        id="mobile-menu"
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-900 shadow-lg">
          <NavLinks
            isLoggedIn={isLoggedIn}
            handleLogout={handleLogout}
            closeMenu={closeMenu}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
