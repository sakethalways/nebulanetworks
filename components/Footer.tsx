
import React from 'react';
import { CONTACT_INFO } from '../constants';

const LinkedInIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>;
const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266.058 1.644.07 4.85.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.058-1.689-.072-4.948-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z" /></svg>;
const WhatsAppIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.586-1.459l-6.554 1.73zM7.477 18.384c.338.139.718.22 1.107.22h.004c4.866 0 8.818-3.952 8.818-8.819 0-4.866-3.952-8.818-8.818-8.818-4.866 0-8.818 3.952-8.818 8.818 0 1.597.422 3.131 1.191 4.498l-1.312 4.793 4.832-1.276zm4.524-6.384c-.219-.11-.438-.179-.657-.179-.347 0-.66.13-1.011.411-.35.28-.74.9-1.025 1.23-.284.33-.568.39-.897.28-.328-.11-.99-.37-1.895-1.16-.714-.62-1.18-1.37-1.33-1.62-.15-.25-.03-.39.09-.51.1-.1.21-.25.32-.39s.15-.2.22-.33c.07-.13.04-.25-.02-.36-.06-.11-.57-1.37-.78-1.87-.21-.49-.42-.42-.58-.42-.15 0-.33.04-.51.22-.18.18-.69.66-.69 1.61s.71 1.87.81 2.01c.1.13 1.39 2.13 3.37 2.97.47.2.85.31 1.14.41.48.15.91.13 1.26.08.39-.06.99-.41 1.13-.82.14-.41.14-.76.1-.88-.04-.12-.15-.18-.33-.29z" /></svg>;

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
        <p className="text-sm">&copy; 2025 Saketh Muthyapuwar. All rights reserved.</p>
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