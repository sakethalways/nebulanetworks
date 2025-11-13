import React, { useState } from 'react';
import logoImage from '../WhatsApp Image 2025-11-13 at 11.36.16_686e6794.jpg';

interface HeaderProps {
  scrollTo: (section: 'home' | 'about' | 'projects' | 'contact') => void;
}

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const Header: React.FC<HeaderProps> = ({ scrollTo }) => {
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  
  const navLinks = [
    { label: 'Home', section: 'home' as const },
    { label: 'About', section: 'about' as const },
    { label: 'Projects', section: 'projects' as const },
    { label: 'Contact', section: 'contact' as const },
  ];

  const handleNavClick = (section: 'home' | 'about' | 'projects' | 'contact') => {
    scrollTo(section);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {isBannerVisible && (
        <div className="bg-purple-600/80 text-center py-2 px-4 text-sm text-white relative backdrop-blur-sm">
          <span>Clients must submit full project documentation, feature list, and timeline before deal confirmation.</span>
          <button onClick={() => setIsBannerVisible(false)} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-purple-700/80 rounded-full">
            <XIcon/>
          </button>
        </div>
      )}
      <nav className="bg-black/30 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className="flex items-center space-x-3 text-2xl font-bold text-white">
                <img src={logoImage} alt="Logo" className="h-10 w-10 object-contain" />
                <span>Nebula<span className="text-purple-400">Networks</span></span>
              </a>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navLinks.map((link) => (
                  <button key={link.label} onClick={() => handleNavClick(link.section)} className="text-gray-300 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    {link.label}
                  </button>
                ))}
                <button onClick={() => setIsTermsModalOpen(true)} className="text-gray-300 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Terms & Conditions
                </button>
              </div>
            </div>
            <div className="-mr-2 flex md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} type="button" className="bg-white/10 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white" aria-controls="mobile-menu" aria-expanded="false">
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? <CloseIcon/> : <MenuIcon/>}
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-black/50 backdrop-blur-lg" id="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button key={link.label} onClick={() => handleNavClick(link.section)} className="text-gray-300 hover:bg-white/10 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors">
                  {link.label}
                </button>
              ))}
              <button onClick={() => { setIsTermsModalOpen(true); setIsMenuOpen(false); }} className="text-gray-300 hover:bg-white/10 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors">
                Terms & Conditions
              </button>
            </div>
          </div>
        )}
      </nav>

      {isTermsModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white">Terms & Conditions</h2>
              <button onClick={() => setIsTermsModalOpen(false)} className="text-gray-400 hover:text-white">
                <XIcon />
              </button>
            </div>
            <div className="text-gray-200 space-y-4">
              <ul className="list-disc list-inside space-y-2">
                <li>For large-scale websites with extensive features, an advance payment (as agreed upon) is required to initiate the project. For smaller projects, full payment can be made before delivery.</li>
                <li>Complete project access will be provided only after payment confirmation. Without payment, access will not be granted.</li>
                <li>We maintain complete transparency and do not engage in any deceptive practices.</li>
                <li>A detailed project documentation, including feature lists and deadlines, must be submitted to us upon deal confirmation.</li>
                <li>If the project scope is larger than anticipated, we will inform you in advance about potential timeline extensions.</li>
                <li>We provide comprehensive technical support throughout the development process.</li>
                <li>A one-year warranty is included for any technical glitches arising from our development work.</li>
                <li>Monthly payments for backend services and deployment platforms (such as Supabase or Vercel) are the client's responsibility, separate from our development fees.</li>
                <li>We will provide regular project updates and demonstrations to gather feedback and implement modifications as needed.</li>
                <li>The one-year warranty applies exclusively to technical issues in code developed by us.</li>
                <li>We value your trust and are committed to delivering high-quality service.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
