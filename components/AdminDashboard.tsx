import React, { useState, useEffect } from 'react';
import type { Project, Profile } from '../types';
import { supabase } from '../supabaseClient';

const INPUT_STYLES = "w-full bg-white/5 text-white rounded-md px-4 py-2 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all";

interface AdminDashboardProps {
  projects: Project[];
  profile: Profile;
  onAddProject: (project: Omit<Project, 'id' | 'created_at'>) => Promise<void>;
  onUpdateProject: (project: Project) => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
  onUpdateProfile: (updatedProfile: Partial<Profile>) => Promise<void>;
  onLogout: () => void;
}

const isValidUrl = (url: string): boolean => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

const ProjectForm: React.FC<{
    currentProject: Project | null;
    onAddProject: (project: Omit<Project, 'id' | 'created_at'>) => Promise<void>;
    onUpdateProject: (project: Project) => Promise<void>;
    clearSelection: () => void;
}> = ({ currentProject, onAddProject, onUpdateProject, clearSelection }) => {
    const [formData, setFormData] = useState({
        website_name: '', website_url: '', client_name: '', review: '', about: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [urlError, setUrlError] = useState('');

    useEffect(() => {
        if (currentProject) {
            setFormData({
                website_name: currentProject.website_name,
                website_url: currentProject.website_url,
                client_name: currentProject.client_name,
                review: currentProject.review,
                about: currentProject.about,
            });
        } else {
             setFormData({ website_name: '', website_url: '', client_name: '', review: '', about: '' });
        }
        setUrlError('');
    }, [currentProject]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (name === 'website_url') setUrlError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isValidUrl(formData.website_url)) {
            setUrlError('Please enter a valid URL (e.g. https://example.com)');
            return;
        }

        setIsSubmitting(true);
        if (currentProject) {
            await onUpdateProject({ ...currentProject, ...formData });
        } else {
            await onAddProject(formData);
        }
        setFormData({ website_name: '', website_url: '', client_name: '', review: '', about: '' });
        clearSelection();
        setIsSubmitting(false);
    };

    return (
        <div className="bg-black/30 backdrop-blur-md border border-white/10 p-4 sm:p-8 rounded-lg shadow-lg mb-12">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 text-glow">{currentProject ? 'Edit Project' : 'Add New Project'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input name="website_name" placeholder="Website Name" value={formData.website_name} onChange={handleChange} className={INPUT_STYLES} required />
                    <div>
                        <input name="website_url" placeholder="Website URL (https://...)" value={formData.website_url} onChange={handleChange} className={`${INPUT_STYLES} ${urlError ? 'border-red-500 focus:ring-red-500' : ''}`} required />
                        {urlError && <p className="text-red-400 text-xs mt-1">{urlError}</p>}
                    </div>
                    <input name="client_name" placeholder="Client Name" value={formData.client_name} onChange={handleChange} className={INPUT_STYLES} required />
                </div>
                <textarea name="review" placeholder="Review" value={formData.review} onChange={handleChange} className={INPUT_STYLES} rows={3} required></textarea>
                <textarea name="about" placeholder="About Project" value={formData.about} onChange={handleChange} className={INPUT_STYLES} rows={3} required></textarea>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                    <button type="submit" disabled={isSubmitting} className="flex-grow bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        {isSubmitting ? 'Saving...' : (currentProject ? 'Update Project' : 'Add Project')}
                    </button>
                    {currentProject && <button type="button" onClick={clearSelection} className="flex-grow bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors">Cancel Edit</button>}
                </div>
            </form>
        </div>
    );
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ projects, profile, onAddProject, onUpdateProject, onDeleteProject, onUpdateProfile, onLogout }) => {
    const [currentProject, setCurrentProject] = useState<Project | null>(null);
    const [aboutText, setAboutText] = useState('');
    const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        setAboutText(profile.about_text);
    }, [profile]);

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUploading(true);
        let imageUrl = profile.profile_image_url;

        if (profileImageFile) {
            if (profile.profile_image_url) {
                const oldFileName = profile.profile_image_url.split('/').pop();
                if(oldFileName) await supabase.storage.from('profile-images').remove([oldFileName]);
            }
            const filePath = `${Date.now()}-${profileImageFile.name}`;
            const { error: uploadError } = await supabase.storage.from('profile-images').upload(filePath, profileImageFile);
            if (!uploadError) {
                const { data } = supabase.storage.from('profile-images').getPublicUrl(filePath);
                imageUrl = data.publicUrl;
            } else {
                console.error("Image upload failed:", uploadError);
                setIsUploading(false);
                return;
            }
        }

        await onUpdateProfile({ about_text: aboutText, profile_image_url: imageUrl });
        setProfileImageFile(null);
        setIsUploading(false);
    }

    const handleDeleteWithConfirm = (id: string, name: string) => {
        if (window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
            onDeleteProject(id);
        }
    };

    return (
        <section className="py-20 bg-transparent" id="dashboard">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white sm:text-4xl text-glow">Admin Dashboard</h2>
                    <button onClick={onLogout} className="bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">Logout</button>
                </div>

                {/* Profile Management */}
                <div className="bg-black/30 backdrop-blur-md border border-white/10 p-4 sm:p-8 rounded-lg shadow-lg mb-12">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 text-glow">Manage Profile</h3>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <textarea placeholder="About Me" value={aboutText} onChange={e => setAboutText(e.target.value)} className={INPUT_STYLES} rows={5}></textarea>
                        <div>
                             <label className="block text-sm font-medium text-gray-300 mb-2">Profile Picture</label>
                             <input type="file" onChange={e => e.target.files && setProfileImageFile(e.target.files[0])} accept="image/*" className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"/>
                        </div>
                        <button type="submit" className="w-full bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled={isUploading}>
                            {isUploading ? 'Uploading...' : 'Update Profile'}
                        </button>
                    </form>
                </div>

                <ProjectForm currentProject={currentProject} onAddProject={onAddProject} onUpdateProject={onUpdateProject} clearSelection={() => setCurrentProject(null)} />

                {/* Project List */}
                <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 text-glow">Manage Projects</h3>
                    <div className="space-y-4">
                        {projects.map(p => (
                            <div key={p.id} className="bg-black/30 backdrop-blur-md border border-white/10 p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                <div className="min-w-0 flex-1">
                                    <p className="font-bold text-white truncate">{p.website_name}</p>
                                    <p className="text-sm text-gray-400 truncate">{p.client_name}</p>
                                </div>
                                <div className="flex space-x-2 flex-shrink-0 w-full sm:w-auto">
                                    <button onClick={() => setCurrentProject(p)} className="flex-1 sm:flex-initial bg-blue-600 text-white font-semibold py-1 px-3 rounded-lg hover:bg-blue-700 transition-colors text-sm">Edit</button>
                                    <button onClick={() => handleDeleteWithConfirm(p.id, p.website_name)} className="flex-1 sm:flex-initial bg-red-600 text-white font-semibold py-1 px-3 rounded-lg hover:bg-red-700 transition-colors text-sm">Delete</button>
                                </div>
                            </div>
                        ))}
                        {projects.length === 0 && (
                            <p className="text-gray-400 text-center py-8">No projects yet. Add your first project above.</p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
