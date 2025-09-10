import React from 'react';
import { Code2, Palette, Zap } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const About = ({ darkMode }: AboutProps) => {
  const highlights = [
    {
      icon: Code2,
      title: 'Código Limpo',
      description: 'Escrevo código legível, maintível e seguindo as melhores práticas da indústria.'
    },
    {
      icon: Palette,
      title: 'Design Responsivo',
      description: 'Crio interfaces que funcionam perfeitamente em qualquer dispositivo ou tela.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Otimizo aplicações para carregar rapidamente e oferecer a melhor experiência.'
    }
  ];

  return (
    <section id="about" className={`py-20 ${
      darkMode ? 'bg-gray-900' : 'bg-white'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl lg:text-5xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Sobre Mim
          </h2>
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto leading-relaxed`}>
            Estudante de Engenharia de Software com foco em desenvolvimento front-end e construção de experiências digitais intuitivas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="animate-in slide-in-from-left duration-700">
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 leading-relaxed`}>
              Sou apaixonado por transformar ideias em realidade através do código. 
              Especializado em <strong>React</strong> e <strong>JavaScript moderno</strong>, 
              tenho experiência em criar desde landing pages elegantes até aplicações 
              web complexas e interativas.
            </p>
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 leading-relaxed`}>
              Minha abordagem combina <strong>design thinking</strong> com 
              <strong> desenvolvimento técnico</strong>, garantindo que cada projeto 
              não apenas funcione perfeitamente, mas também ofereça uma experiência 
              excepcional para o usuário.
            </p>
            <div className="flex flex-wrap gap-3">
              {['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Git', 'Figma'].map((tech) => (
                <span 
                  key={tech}
                  className={`px-4 py-2 ${
                    darkMode 
                      ? 'bg-blue-900/30 text-blue-300 hover:bg-blue-900/50' 
                      : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                  } rounded-full text-sm font-medium transition-colors duration-200`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-6 animate-in slide-in-from-right duration-700">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <div 
                key={title}
                className={`p-6 ${
                  darkMode 
                    ? 'bg-gradient-to-br from-gray-800 to-gray-700' 
                    : 'bg-gradient-to-br from-gray-50 to-blue-50'
                } rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>{title}</h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;