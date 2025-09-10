import React from 'react';
import { Heart } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

const Footer = ({ darkMode }: FooterProps) => {
  return (
    <footer className={`${darkMode ? 'bg-black' : 'bg-gray-900'} text-white py-12`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            LG
          </div>
          <p className={`${darkMode ? 'text-gray-500' : 'text-gray-400'} mb-6 leading-relaxed`}>
            Desenvolvedor Front-End dedicado a criar experiências web excepcionais
          </p>
          
          <div className={`flex justify-center items-center gap-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            <span>Feito com</span>
            <Heart size={16} className="text-red-500 fill-current" />
            <span>usando React e Tailwind CSS</span>
          </div>
          
          <div className={`mt-6 pt-6 border-t ${darkMode ? 'border-gray-800' : 'border-gray-800'} ${darkMode ? 'text-gray-600' : 'text-gray-500'} text-sm`}>
            © 2025 Luan Gabriel. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;