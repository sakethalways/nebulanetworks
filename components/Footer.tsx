import React from 'react';
import { CONTACT_INFO } from '../constants';
import { LinkedInIcon, InstagramIcon, WhatsAppIcon } from './Icons';

interface FooterProps {
  onAdminClick: () => void;
}
export const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  const socialLinks = [
    { href: CONTACT_INFO.linkedin, icon: <LinkedInIcon /> },
    { href: CONTACT_INFO.instagram, icon: <InstagramIcon /> },
    { href: CONTACT_INFO.whatsapp, icon: <WhatsAppIcon /> },
  ];

  return (
    <footer className="bg-black/20 backdrop-blur-lg text-gray-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        <p className="text-sm">&copy; {new Date().getFullYear()} Saketh Muthyapuwar. All rights reserved.</p>
        <div className="flex items-center space-x-6">
          {socialLinks.map((link, index) => (
            <a key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
              {link.icon}
            </a>
          ))}
        </div>
        <button onClick={onAdminClick} className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Orion</button>
      </div>
    </footer>
  );
};
