import React, { useState, useEffect, useRef } from 'react';

interface HeroProps {
  projectCount: number;
  scrollToProjects: () => void;
}

export const Hero: React.FC<HeroProps> = ({ projectCount, scrollToProjects }) => {
  const [animate, setAnimate] = useState(false);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 600); // Corresponds to new animation duration

    return () => clearTimeout(timer);
  }, [projectCount]);

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-grid-purple-400/[0.1]"></div>
        
        <div className="z-10 relative flex flex-col items-center">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Turning Ideas into <span className="text-purple-400 text-glow">High-Performance</span> Web Experiences
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
                Next.js • React • Node.js • AI-Powered Solutions
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button 
                  onClick={scrollToProjects} 
                  className="bg-purple-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 w-full sm:w-auto"
                >
                    View My Work
                </button>
                <a 
                  href="https://wa.me/919550574212" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-transparent border-2 border-purple-400 text-purple-400 font-semibold py-3 px-8 rounded-lg hover:bg-purple-400 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-400/20 hover:shadow-purple-400/40 w-full sm:w-auto"
                >
                    Hire Me
                </a>
            </div>

            <div className="mt-16 text-center">
                <p className="text-lg text-gray-400 tracking-wider">Websites Delivered</p>
                <div className={`text-6xl font-bold text-purple-400 mt-2 text-glow ${animate ? 'count-animate' : ''}`}>
                    {projectCount}
                </div>
            </div>
        </div>
    </section>
  );
};