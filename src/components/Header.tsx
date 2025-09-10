import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Header = ({ darkMode, toggleDarkMode }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? darkMode 
          ? 'bg-gray-900/90 backdrop-blur-md shadow-lg' 
          : 'bg-white/90 backdrop-blur-md shadow-lg'
        : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center py-4">
          <div className={`text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`}>
            LG
          </div>
          
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex space-x-8">
              {['Início', 'Sobre', 'Habilidades', 'Projetos', 'Contato'].map((item, index) => {
                const sectionIds = ['hero', 'about', 'skills', 'projects', 'contact'];
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionIds[index])}
                    className={`${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} transition-colors duration-200 font-medium`}
                  >
                    {item}
                  </button>
                );
              })}
            </nav>

            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                darkMode 
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              className={`md:hidden ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className={`md:hidden ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg mt-2 py-4 border animate-in slide-in-from-top duration-200`}>
            {['Início', 'Sobre', 'Habilidades', 'Projetos', 'Contato'].map((item, index) => {
              const sectionIds = ['hero', 'about', 'skills', 'projects', 'contact'];
              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(sectionIds[index])}
                  className={`block w-full text-left px-4 py-2 ${
                    darkMode 
                      ? 'text-gray-300 hover:text-blue-400 hover:bg-gray-700' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  } transition-colors duration-200`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;