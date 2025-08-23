import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Target } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, value: '3+', label: 'Years of Study' },
    { icon: Users, value: '3', label: 'Projects Built' },
    { icon: Clock, value: '1000+', label: 'Hours Coding' },
    { icon: Target, value: '100%', label: 'Degree Completed' },
  ];

  const skills = [
    'React.js', 'Node.js', 'TypeScript', 'Python', 'MongoDB', 'AWS'
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-white">
              Recent Computer Science Graduate
            </h3>
            
            <div className="space-y-4 text-gray-300">
              <p>
                I'm a recent graduate in Computer Science from Mumbai University with a passion 
                for creating innovative digital solutions. During my 3-year journey, I've built 
                various projects that showcase my skills in web development, mobile development, 
                and cybersecurity.
              </p>
              
              <p>
                My journey in technology started with a curiosity about how things work 
                on the web. Throughout my studies, I've learned modern technologies like React, 
                Node.js, Java, and encryption algorithms to build secure and user-friendly applications.
              </p>
              
              <p>
                When I'm not coding, you can find me exploring new technologies, 
                participating in hackathons, or collaborating with fellow developers on 
                exciting projects that solve real-world problems.
              </p>
            </div>

            {/* Skills Tags */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4 text-white">Technologies I work with:</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-sm text-gray-300 hover:text-white transition-all duration-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                className="glass-effect p-6 rounded-xl text-center card-hover"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-center mb-12 text-white">
            My Journey
          </h3>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-purple-600"></div>
            
            <div className="space-y-12">
              {[
                {
                  year: '2023 - Present',
                  title: 'Computer Science Graduate',
                  company: 'Mumbai University',
                  description: 'Successfully completed 3-year Computer Science degree with focus on web development, mobile development, and cybersecurity.'
                },
                {
                  year: '2022 - 2023',
                  title: 'Secure File Sharing Project',
                  company: 'Final Year Project',
                  description: 'Developed a secure file sharing application using encryption and decryption algorithms for data protection.'
                },
                {
                  year: '2021 - 2022',
                  title: 'Food Ordering Mobile App',
                  company: 'Second Year Project',
                  description: 'Built a comprehensive food delivery mobile application with restaurant listings, order tracking, and payment integration.'
                }
              ].map((experience, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="glass-effect p-6 rounded-xl card-hover">
                      <div className="text-blue-400 font-semibold mb-2">{experience.year}</div>
                      <h4 className="text-xl font-bold text-white mb-2">{experience.title}</h4>
                      <div className="text-purple-400 font-medium mb-3">{experience.company}</div>
                      <p className="text-gray-300 text-sm">{experience.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-gray-900"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 