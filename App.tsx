
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProjectsSection } from './components/ProjectsSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminModal } from './components/AdminModal';
import { AdminDashboard } from './components/AdminDashboard';
import { ToastContainer, type ToastMessage } from './components/Toast';
import { supabase } from './supabaseClient';
import type { Project, Profile } from './types';
import bgImage from './648026ab078b1f50c7f292965bb7e01.jpg';

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [profile, setProfile] = useState<Profile>({ about_text: '', profile_image_url: '' });
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = Date.now().toString() + Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, type, message }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoading(true);
      const [projectsRes, profileRes] = await Promise.all([
        supabase.from('projects').select('*').order('created_at', { ascending: false }),
        supabase.from('profile').select('*').eq('id', 1).single(),
      ]);

      if (projectsRes.data) setProjects(projectsRes.data);
      if (profileRes.data) setProfile(profileRes.data);
      setIsLoading(false);
    };

    fetchInitialData();

    // Optimized real-time: use payload instead of refetching everything
    const projectsChannel = supabase.channel('custom-projects-channel')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'projects' }, (payload) => {
        setProjects(prev => [payload.new as Project, ...prev]);
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'projects' }, (payload) => {
        setProjects(prev => prev.map(p => p.id === (payload.new as Project).id ? payload.new as Project : p));
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'projects' }, (payload) => {
        setProjects(prev => prev.filter(p => p.id !== (payload.old as Project).id));
      })
      .subscribe();

    const profileChannel = supabase.channel('custom-profile-channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profile' }, (payload) => {
        if (payload.new) setProfile(payload.new as Profile);
      })
      .subscribe();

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
    const { data, error } = await supabase.from('projects').insert([project]).select().single();
    if (error) {
      showToast('error', 'Failed to add project: ' + error.message);
      return;
    }
    if (data) {
      setProjects(prev => [data, ...prev]);
    }
    showToast('success', 'Project added successfully!');
  };

  const handleUpdateProject = async (project: Project) => {
    const { error } = await supabase.from('projects').update(project).eq('id', project.id);
    if (error) {
      showToast('error', 'Failed to update project: ' + error.message);
      return;
    }
    setProjects(prev => prev.map(p => p.id === project.id ? project : p));
    showToast('success', 'Project updated successfully!');
  };

  const handleDeleteProject = async (id: string) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      showToast('error', 'Failed to delete project: ' + error.message);
      return;
    }
    setProjects(prev => prev.filter(p => p.id !== id));
    showToast('success', 'Project deleted successfully!');
  };

  const handleUpdateProfile = async (updatedProfile: Partial<Profile>) => {
    const { error } = await supabase.from('profile').update(updatedProfile).eq('id', 1);
    if (error) {
      showToast('error', 'Failed to update profile: ' + error.message);
      return;
    }
    setProfile(prev => ({ ...prev, ...updatedProfile }));
    showToast('success', 'Profile updated successfully!');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-gray-200" style={{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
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
