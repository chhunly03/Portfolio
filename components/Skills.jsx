import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const SkillCard = ({ title, skills, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.02,
      }}
      style={{
        borderColor: isInView ? '#3b82f6' : '#e5e7eb'
      }}
    >
      <h3 className={`text-xl font-bold mb-4 ${
        index === 0 ? 'text-blue-600' : 
        index === 1 ? 'text-purple-600' : 'text-green-600'
      }`}>
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, skillIndex) => (
          <motion.span
            key={skill}
            className="px-3 py-1.5 bg-gray-100 rounded-full text-sm font-medium text-gray-700 transition-colors duration-300 cursor-default"
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
            transition={{ 
              duration: 0.4, 
              delay: (index * 0.1) + (skillIndex * 0.05) 
            }}
            whileHover={{ 
              scale: 1.1,
              backgroundColor: index === 0 ? '#dbeafe' : index === 1 ? '#f3e8ff' : '#dcfce7',
              color: index === 0 ? '#1d4ed8' : index === 1 ? '#7e22ce' : '#166534'
            }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default function Skills() {
  const backend = [
    'Java (17-21)', 'Spring Boot', 'Spring Data JPA', 'Spring Security', 
    'Microservices', 'PostgreSQL', 'MariaDB', 'SOAP & REST', 'Docker', 'Maven'
  ];

  const frontend = [
    'React', 'Next.js', 'Tailwind CSS', 'MUI', 'NextUI', 'TypeScript',
    'JavaScript', 'HTML5', 'CSS3', 'Framer Motion'
  ];

  const tools = [
    'Git', 'Docker', 'Postman', 'IntelliJ', 'VS Code', 'Linux',
    'AWS', 'JUnit', 'Mockito'
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Skills & Technologies</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications from backend to frontend
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <SkillCard 
            title="Backend Development" 
            skills={backend} 
            index={0}
          />
          
          <SkillCard 
            title="Frontend & UI" 
            skills={frontend} 
            index={1}
          />
          
          <SkillCard 
            title="Tools & Platforms" 
            skills={tools} 
            index={2}
          />
        </div>

        {/* Progress bars for key skills */}
        <motion.div 
          className="mt-16 max-w-4xl mx-auto grid md:grid-cols-2 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {[
            { skill: 'Spring Boot', level: 90, color: '#10b981' },
            { skill: 'Next.js', level: 85, color: '#3b82f6' },
            { skill: 'React', level: 80, color: '#06b6d4' },
            { skill: 'PostgreSQL', level: 75, color: '#6366f1' },
          ].map((item, index) => (
            <div key={item.skill} className="bg-white/70 rounded-xl p-4 shadow-lg">
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-700">{item.skill}</span>
                <span className="text-gray-500">{item.level}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div 
                  className="h-3 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.level}%` }}
                  transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                  viewport={{ once: true }}
                  style={{ backgroundColor: item.color }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}