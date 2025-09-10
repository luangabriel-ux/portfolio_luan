import React from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
}

const Hero = ({ darkMode }: HeroProps) => {
  return (
    <section id="hero" className={`pt-20 pb-16 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[80vh]">
          <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0 animate-in slide-in-from-left duration-700">
            <h1 className={`text-5xl lg:text-7xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6 leading-tight`}>
              Olá, eu sou
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                Luan Gabriel
              </span>
            </h1>
            <p className={`text-xl lg:text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-8 max-w-2xl leading-relaxed`}>
              Desenvolvedor Front-End apaixonado por criar experiências digitais 
              incríveis com <span className="font-semibold text-blue-600">React</span>, 
              <span className="font-semibold text-purple-600"> JavaScript</span> e 
              <span className="font-semibold text-green-600"> CSS moderno</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <button 
                onClick={() => {
                  const element = document.getElementById('projects');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Ver Projetos
              </button>
              <a 
                href="/curriculo_LuanGabriel (2) (1).pdf"
                download="Curriculo_LuanGabriel.pdf"
                className={`px-8 py-4 border-2 ${
                darkMode 
                  ? 'border-gray-600 text-gray-300 hover:border-blue-400 hover:text-blue-400' 
                  : 'border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'
              } rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2`}
              >
                <Download size={20} />
                Download CV
              </a>
            </div>

            <div className="flex gap-6 justify-center lg:justify-start">
              {[
                { icon: Github, href: 'https://github.com/luangabriel-ux', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/luangabrielcosta/', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:luangabrielmoraiscosta@gmail.com', label: 'Email' }
              ].map(({ icon: Icon, href, label }, index) => (
                <a
                  key={label}
                  href={href}
                  className={`w-12 h-12 ${
                    darkMode ? 'bg-gray-800 text-gray-400 hover:text-blue-400' : 'bg-white text-gray-600 hover:text-blue-600'
                  } rounded-full flex items-center justify-center hover:shadow-lg transform hover:scale-110 transition-all duration-200 animate-in fade-in duration-700`}
                  style={{ animationDelay: `${index * 100}ms` }}
                  aria-label={label}
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex-1 flex justify-center lg:justify-end animate-in slide-in-from-right duration-700">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-blue-400 via-purple-500 to-blue-600 rounded-3xl shadow-2xl transform rotate-6 hover:rotate-3 transition-transform duration-300"></div>
              <div className={`absolute inset-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl flex items-center justify-center shadow-xl`}>
                <img 
                  src="/94e7647d-f2ae-4465-a354-cd90a86fef6f.jpg"
                  alt="Desenvolvedor Front-End"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;