
import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProjectsSection } from './components/ProjectsSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminModal } from './components/AdminModal';
import { AdminDashboard } from './components/AdminDashboard';
import { supabase } from './supabaseClient';
import type { Project, Profile } from './types';
import bgImage from './648026ab078b1f50c7f292965bb7e01.jpg';

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [profile, setProfile] = useState<Profile>({ about_text: '', profile_image_url: '' });
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Fix: Changed ref types from HTMLElement to HTMLDivElement to match the elements they are attached to.
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch initial data
    const fetchInitialData = async () => {
      // Fetch projects
      const { data: projectsData } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (projectsData) setProjects(projectsData);
      
      // Fetch profile info (assuming single profile row with id=1)
      const { data: profileData } = await supabase.from('profile').select('*').eq('id', 1).single();
      if (profileData) setProfile(profileData);
    };

    fetchInitialData();

    // Set up real-time subscriptions
    const projectsChannel = supabase.channel('custom-projects-channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'projects' }, (payload) => {
        fetchInitialData(); // Refetch all data on change to keep it simple
      })
      .subscribe();

    const profileChannel = supabase.channel('custom-profile-channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profile' }, (payload) => {
        fetchInitialData();
      })
      .subscribe();
      
    // Cleanup subscriptions on component unmount
    return () => {
      supabase.removeChannel(projectsChannel);
      supabase.removeChannel(profileChannel);
    };
  }, []);

  const scrollTo = (section: 'home' | 'about' | 'projects' | 'contact') => {
    const refs = { home: homeRef, about: aboutRef, projects: projectsRef, contact: contactRef };
    refs[section].current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddProject = async (project: Omit<Project, 'id' | 'created_at'>) => {
    await supabase.from('projects').insert([project]);
  };

  const handleUpdateProject = async (project: Project) => {
    await supabase.from('projects').update(project).eq('id', project.id);
  }

  const handleDeleteProject = async (id: string) => {
    await supabase.from('projects').delete().eq('id', id);
  };
    
  const handleUpdateProfile = async (updatedProfile: Partial<Profile>) => {
      await supabase.from('profile').update(updatedProfile).eq('id', 1);
  }

  return (
    <div className="min-h-screen bg-transparent text-gray-200" style={{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      <Header scrollTo={scrollTo} />
      <main>
        <div ref={homeRef}>
          <Hero projectCount={projects.length} scrollToProjects={() => scrollTo('projects')} />
        </div>
        <div ref={aboutRef}>
          <About aboutText={profile.about_text} profileImageUrl={profile.profile_image_url} />
        </div>
        <div ref={projectsRef}>
          <ProjectsSection projects={projects} />
        </div>
        <div ref={contactRef}>
          <Contact />
        </div>
        {isAdminAuthenticated && (
          <AdminDashboard
            projects={projects}
            profile={profile}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            onUpdateProfile={handleUpdateProfile}
            onLogout={() => setIsAdminAuthenticated(false)}
          />
        )}
      </main>
      <Footer onAdminClick={() => setIsAdminModalOpen(true)} />
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onSuccess={() => {
            setIsAdminAuthenticated(true);
            setIsAdminModalOpen(false);
        }}
      />
    </div>
  );
};

export default App;