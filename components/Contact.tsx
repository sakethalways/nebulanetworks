import React from 'react';
import { CONTACT_INFO } from '../constants';
import { PhoneIcon, EmailIcon, LinkedInIcon, InstagramIcon } from './Icons';

const ContactItem: React.FC<{ icon: React.ReactNode; href: string; text: string; newTab?: boolean }> = ({ icon, href, text, newTab }) => (
  <a
    href={href}
    target={newTab ? "_blank" : "_self"}
    rel={newTab ? "noopener noreferrer" : ""}
    className="flex items-center space-x-4 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all group"
  >
    <div className="text-purple-400 group-hover:text-purple-300 transition-colors">{icon}</div>
    <span className="text-gray-300 group-hover:text-white transition-colors break-all">{text}</span>
  </a>
);

export const Contact: React.FC = () => {
  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl text-glow">Get In Touch</h2>
          <p className="mt-4 text-lg text-gray-400">
            Have a project in mind? Let's build something great together.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <ContactItem icon={<PhoneIcon />} href={CONTACT_INFO.whatsapp} text={CONTACT_INFO.phone} />
          <ContactItem icon={<EmailIcon />} href={`mailto:${CONTACT_INFO.email}`} text={CONTACT_INFO.email} />
          <ContactItem icon={<LinkedInIcon />} href={CONTACT_INFO.linkedin} text="LinkedIn" newTab />
          <ContactItem icon={<InstagramIcon />} href={CONTACT_INFO.instagram} text="Instagram" newTab />
        </div>
      </div>
    </section>
  );
};
