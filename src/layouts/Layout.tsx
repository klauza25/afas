import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Handshake, Mail, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Accueil', icon: null },
    { path: '/about', label: 'À propos', icon: null },
    { path: '/programmes', label: 'Programmes', icon: null },
    { path: '/formations', label: 'Formations', icon: null },
    { path: '/action-sociale', label: 'Action sociale', icon: null },
    { path: '/actualites', label: 'Actualités', icon: null },
    { path: '/partenariats', label: 'Partenariats', icon: null },
    { path: '/contact', label: 'Contact', icon: null },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col  ">
      {/* Navbar */}
      <div className=" navbar bg-base-100/95 backdrop-blur-md shadow-xl sticky top-0 z-50 border-b border-afas-green/10">
        <div className="navbar-start ">
          <button
            className="btn btn-ghost btn-circle lg:hidden hover:bg-afas-green/10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} className="text-afas-green" /> : <Menu size={24} className="text-afas-green" />}
          </button>

          <Link to="/" className="btn btn-ghost flex items- group hover:bg-transparent">
          
              <img 
              src="/AFAS SVG.svg" 
              alt="AFAS Logo" 
              className="h-32 mr-40 sm:h-32 md:h-32 lg:h-32 mx-auto lg:mx-0 transition-transform duration-300 group-hover:scale-105" 

            />
          
          </Link>

        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-base-100 shadow-2xl border-b border-afas-green/10 z-40">
            <ul className="menu menu-sm p-3">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`${
                      isActive(item.path)
                        ? 'text-afas-orange font-semibold bg-afas-orange/10'
                        : 'hover:text-afas-green hover:bg-afas-green/5'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-2 gap-1 bg-base-100/50 rounded-xl">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`relative px-4 py-2 transition-all duration-200 rounded-lg ${
                    isActive(item.path)
                      ? 'text-afas-orange font-semibold bg-afas-orange/10'
                      : 'text-gray-700 hover:text-afas-green hover:bg-afas-green/5'
                  }`}
                >
                  {item.label}
                  {isActive(item.path) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-0.5 bg-afas-orange rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar-end gap-2">
          <Link 
            to="/inscription" 
            className="btn btn-primary btn-sm md:btn-md gap-2 shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <User size={18} />
            <span className="hidden sm:inline">S'inscrire</span>
          </Link>
          <Link 
            to="/partenariats" 
            className="btn btn-secondary btn-sm md:btn-md gap-2 shadow-lg hover:shadow-xl transition-all duration-200 hidden sm:flex"
          >
            <Handshake size={18} />
            <span className="hidden md:inline">Devenir partenaire</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="footer p-10 bg-afas-green text-base-content footer-center">
        <aside className="text-white">
          <img src="/AFAS SVG.svg" alt="AFAS Logo" className="h-20 w-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">AFAS</h3>
          <p className="font-light">
            Action pour la Formation et l'Autonomisation Sociale
          </p>
          <p className="italic mt-2">
            Révéler les talents - Éveiller les consciences
          </p>
        </aside>

        <nav className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          <div>
            <h4 className="footer-title text-white mb-3">Navigation</h4>
            <Link to="/" className="link link-hover hover:text-afas-orange">Accueil</Link>
            <br />
            <Link to="/about" className="link link-hover hover:text-afas-orange">À propos</Link>
            <br />
            <Link to="/programmes" className="link link-hover hover:text-afas-orange">Programmes</Link>
            <br />
            <Link to="/formations" className="link link-hover hover:text-afas-orange">Formations</Link>
          </div>
          <div>
            <h4 className="footer-title text-white mb-3">Programmes</h4>
            <Link to="/programmes" className="link link-hover hover:text-afas-orange">PAIP</Link>
            <br />
            <Link to="/programmes" className="link link-hover hover:text-afas-orange">AFAS Kids</Link>
            <br />
            <Link to="/action-sociale" className="link link-hover hover:text-afas-orange">AFAS Elykia</Link>
          </div>
          <div>
            <h4 className="footer-title text-white mb-3">Contact</h4>
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+243 XX XXX XXXX</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <Mail size={16} />
              <span>contact@afas.org</span>
            </div>
          </div>
        </nav>

        <div className="w-full border-t border-white/20 pt-6 mt-6">
          <p className="text-white text-sm text-center">
            © {new Date().getFullYear()} AFAS. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
