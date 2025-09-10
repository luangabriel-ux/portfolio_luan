import React from 'react';

interface SkillsProps {
  darkMode: boolean;
}

const Skills = ({ darkMode }: SkillsProps) => {
  const skills = [
    { name: 'HTML5', level: 95, color: 'bg-orange-500' },
    { name: 'CSS3 & Sass', level: 90, color: 'bg-blue-500' },
    { name: 'JavaScript ES6+', level: 88, color: 'bg-yellow-500' },
    { name: 'React & Hooks', level: 92, color: 'bg-cyan-500' },
    { name: 'TypeScript', level: 85, color: 'bg-blue-600' },
    { name: 'Tailwind CSS', level: 90, color: 'bg-teal-500' }
  ];

  const tools = [
    'Git & GitHub',
    'Webpack & Vite',
    'Figma & Adobe XD',
    'Chrome DevTools',
    'Postman',
    'VS Code'
  ];

  return (
    <section id="skills" className={`py-20 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-gray-50 to-blue-50'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl lg:text-5xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Habilidades Técnicas
          </h2>
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto leading-relaxed`}>
            Domínio das tecnologias essenciais para desenvolvimento front-end moderno
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="animate-in slide-in-from-left duration-700">
            <h3 className={`text-2xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} mb-8`}>Linguagens & Frameworks</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div 
                  key={skill.name}
                  className="animate-in fade-in duration-700"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-between mb-2">
                    <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{skill.name}</span>
                    <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{skill.level}%</span>
                  </div>
                  <div className={`h-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full overflow-hidden`}>
                    <div 
                      className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-in slide-in-from-right duration-700">
            <h3 className={`text-2xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} mb-8`}>Ferramentas & Tecnologias</h3>
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, index) => (
                <div 
                  key={tool}
                  className={`p-4 ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  } rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in duration-700`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{tool}</span>
                </div>
              ))}
            </div>
            
            <div className={`mt-8 p-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white`}>
              <h4 className="font-semibold text-lg mb-2">Sempre Aprendendo</h4>
              <p className={`${darkMode ? 'text-blue-200' : 'text-blue-100'} leading-relaxed`}>
                Mantenho-me atualizado com as últimas tendências e tecnologias do 
                desenvolvimento web para entregar sempre o melhor resultado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;