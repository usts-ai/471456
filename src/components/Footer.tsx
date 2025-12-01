import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Facebook', icon: 'F' },
    { name: 'Twitter', icon: 'T' },
    { name: 'Instagram', icon: 'I' },
    { name: 'YouTube', icon: 'Y' }
  ];

  const footerLinks = [
    { title: 'À propos', links: ['Notre histoire', 'Équipe', 'Carrières'] },
    { title: 'Support', links: ['FAQ', 'Contact', 'Aide'] },
    { title: 'Légal', links: ['Mentions légales', 'CGU', 'Confidentialité'] }
  ];

  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-[#0a0a0a]">V</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                StreamApp
              </span>
            </motion.div>
            <p className="text-gray-400 text-sm">
              Votre plateforme de streaming préférée pour le VOD et le Live
            </p>
          </div>

          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#00C9FF' }}
                      className="text-gray-400 hover:text-[#00C9FF] transition-colors text-sm block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 StreamApp. Tous droits réservés.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] flex items-center justify-center text-white font-bold hover:shadow-lg hover:shadow-[#007BFF]/50 transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
