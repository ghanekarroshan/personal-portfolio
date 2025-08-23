import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const [isDownloaded, setIsDownloaded] = useState(false);

  const socialLinks = [
    { icon: Github, href: 'https://github.com/ghanekarroshan', label: 'GitHub', target: '_blank', rel: 'noopener noreferrer' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/roshan-ghanekar-401337314', label: 'LinkedIn', target: '_blank', rel: 'noopener noreferrer' },
    { icon: Mail, href: '#contact', label: 'Email' },
  ];

  const handleDownload = () => {
    try {
      // Create a temporary link element
      const link = document.createElement("a");
      // Set the file path (file should be in the public folder)
      link.href = "/ROSHAN JAYESH GHANEKAR Resume (1).pdf";
      // Set the download attribute with a clean filename
      link.download = "Roshan_Jayesh_Ghanekar_Resume.pdf";
      // Append to body, trigger click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Don't hide the button by not calling setIsDownloaded(true)
      // This keeps the button visible after download
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h2 className="text-lg md:text-xl text-blue-400 font-medium mb-4">
                Hello, I'm
              </h2>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
            >
              <span className="text-blue-400">Roshan Jayesh Ghanekar</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 mb-8"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Full Stack Developer
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              I create beautiful, functional, and user-centered digital experiences. 
              Passionate about clean code and innovative solutions that make a difference.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              {!isDownloaded && (
                <button 
                  onClick={handleDownload} 
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Download CV</span>
                </button>
              )}
              <button className="btn-secondary flex items-center justify-center space-x-2">
                <span>View Projects</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="flex justify-center lg:justify-start space-x-6 mt-8"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.target || '_self'}
                  rel={social.rel || ''}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-3 bg-white/10 backdrop-blur-md rounded-full text-gray-300 hover:text-white transition-all duration-300 hover:bg-white/20"
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, duration: 0.8, type: "spring", stiffness: 100 }}
                className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 animate-glow"
              >
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img src="/roshan.png" alt="Roshan Jayesh Ghanekar" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
