
import React, { useState, useEffect } from 'react';
import { ADMIN_PASSWORD } from '../constants';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPassword('');
      setError('');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onSuccess();
    } else {
      setError('Incorrect password');
      setPassword('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50">
      <div className="bg-black/50 border border-white/10 rounded-lg shadow-xl p-8 w-full max-w-sm m-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white text-glow">Admin Access</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>
        <p className="text-gray-400 mb-6">Enter the password to access the dashboard.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full bg-white/5 text-white rounded-md px-4 py-2 mb-4 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            autoFocus
          />
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <button type="submit" className="w-full bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-300 shadow-lg hover:shadow-xl shadow-purple-600/30 hover:shadow-purple-600/50">
            Enter
          </button>
        </form>
      </div>
    </div>
  );
};