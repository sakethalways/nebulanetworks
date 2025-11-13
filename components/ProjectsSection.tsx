
import React from 'react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/10 flex flex-col h-full">
      <div className="p-6 flex-grow">
        <h3 className="text-xl font-bold text-white mb-2">{project.website_name}</h3>
        <p className="text-sm text-purple-400 font-semibold mb-3">{project.client_name}</p>
        <blockquote className="text-gray-400 italic border-l-4 border-purple-500 pl-4 mb-4">
          "{project.review}"
        </blockquote>
        <p className="text-gray-300 text-sm">{project.about}</p>
      </div>
      <div className="p-6 bg-transparent mt-auto">
        <a 
          href={project.website_url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="block w-full text-center bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-300 shadow-md hover:shadow-lg shadow-purple-600/20 hover:shadow-purple-600/40"
        >
          Visit Live Site
        </a>
      </div>
    </div>
  );
};

interface ProjectsSectionProps {
  projects: Project[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl text-glow">Websites I've Built</h2>
        </div>
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400">No projects to display yet.</p>
        )}
      </div>
    </section>
  );
};