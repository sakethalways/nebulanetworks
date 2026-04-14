import React from 'react';
import { SKILLS } from '../constants';

const SkillCard: React.FC<{ title: string; skills: string[] }> = ({ title, skills }) => (
  <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-xl shadow-lg h-full">
    <h3 className="text-xl font-bold text-purple-400 mb-4 text-glow">{title}</h3>
    <ul className="space-y-2">
      {skills.map((skill, index) => (
        <li key={index} className="flex items-center">
          <svg className="w-4 h-4 mr-3 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span className="text-gray-300">{skill}</span>
        </li>
      ))}
    </ul>
  </div>
);

interface AboutProps {
    aboutText: string;
    profileImageUrl: string;
}

export const About: React.FC<AboutProps> = ({ aboutText, profileImageUrl }) => {
  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl text-glow">About Me</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center mb-20">
            <div className="md:col-span-1 flex justify-center">
                 <div className="relative">
                    {profileImageUrl ? (
                        <img
                            src={profileImageUrl}
                            alt="Saketh Muthyapuwar"
                            className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-purple-500 shadow-2xl relative z-10"
                        />
                    ) : (
                        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-purple-500 shadow-2xl relative z-10 bg-purple-900/50 flex items-center justify-center">
                            <span className="text-5xl md:text-6xl font-bold text-purple-300">SM</span>
                        </div>
                    )}
                 </div>
            </div>
            <div className="md:col-span-2 bg-black/60 backdrop-blur-md p-6 rounded-lg">
                <p className="text-lg text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {aboutText || 'Passionate full-stack developer building scalable, modern web applications.'}
                </p>
            </div>
        </div>

        <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl text-glow">Technical Skills</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(SKILLS).map(([category, skills]) => (
            <SkillCard key={category} title={category} skills={skills} />
          ))}
        </div>
      </div>
    </section>
  );
};