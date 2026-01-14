import React, { useState } from 'react';
import logo_1 from '../assets/logo-1.png';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = useNavigate()
  const handleAskClick = () => {
      navigate("/chat")
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Blurred background */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-xl border-b border-gray-200"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          
          {/* Logo and Brand */}
          <Link to="/">
            <div className="flex items-center space-x-3">
              {/* Logo Container */}
              <div className="w-14 h-14 rounded-2xl bg-white shadow-lg shadow-gray-300/30 border border-gray-100 flex items-center justify-center">
                {!logoError ? (
                  <img 
                    src={logo_1} 
                    alt="Logo"
                    className="w-12 h-12 object-contain"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-xl">M</span>
                  </div>
                )}
              </div>
              
              {/* Brand Name */}
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Evangadi Math</h1>
                <p className="text-sm text-gray-600">ለ 5ኛ ክፍል ተማሪዎች</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={scrollToTop}
              className="text-gray-700 hover:text-blue-600 font-medium text-lg px-4 py-2 rounded-xl hover:bg-gray-50/50 transition-all"
            >
              መነሻ 🔝
            </button>

            <Link 
              className="text-gray-700 hover:text-blue-600 font-medium text-lg px-4 py-2 rounded-xl hover:bg-gray-50/50 transition-all"
              to="/about"
            >
              ስለ እኛ
            </Link>
            
            <button
              onClick={handleAskClick}
              className="bg-gradient-to-b from-blue-700 to-blue-800 text-white text-lg font-semibold px-8 py-3 rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
            >
              ጠይቅ
            </button>
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-12 h-12 rounded-xl bg-gray-50/80 flex items-center justify-center"
          >
            <span className="text-2xl">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
        
        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-200/50">
            <div className="space-y-2">
              <button 
                onClick={scrollToTop}
                className="w-full text-gray-700 text-lg font-medium px-4 py-3 rounded-xl hover:bg-gray-50/50 transition-all text-left"
              >
                መነሻ
              </button>
              <Link 
                to="/about"
                className="block text-gray-700 text-lg font-medium px-4 py-3 rounded-xl hover:bg-gray-50/50 transition-all"
              >
                ስለ እኛ
              </Link>
              <button
                onClick={handleAskClick}
                className="w-full bg-gradient-to-b from-blue-700 to-blue-800 text-white text-lg font-semibold py-4 rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 active:scale-95 transition-all duration-200 mt-2"
              >
                ጠይቅ
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
