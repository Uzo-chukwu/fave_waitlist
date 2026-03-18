'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';

interface JoinWaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Role = 'fan' | 'artist' | null;

export default function JoinWaitlistModal({ isOpen, onClose }: JoinWaitlistModalProps) {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<Role>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    governmentName: '',
    artistName: '',
    linktree: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleRoleSelect = (selectedRole: Role) => {
    setRole(selectedRole);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const supabase = createClient();
      
      if (role === 'fan') {
        // Insert into fans table
        const { error } = await supabase.from('fans').insert([{
          name: formData.name,
          email: formData.email,
        }]);

        if (error) throw error;
      } else {
        // Insert into artists table
        const { error } = await supabase.from('artists').insert([{
          government_name: formData.governmentName,
          artist_name: formData.artistName,
          email: formData.email,
          linktree: formData.linktree || null,
        }]);

        if (error) throw error;
      }
      
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setStep(1);
        setRole(null);
        setFormData({ name: '', email: '', phone: '', governmentName: '', artistName: '', linktree: '' });
        setSubmitted(false);
      }, 2000);
    } catch (error) {
      console.error('Error submitting to waitlist:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl max-w-md w-full p-8 relative shadow-2xl animate-modal-slide"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {submitted ? (
          <div className="text-center py-12 animate-fade-in">
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold text-[var(--foreground)] mb-2">You&apos;re on the list</h3>
            <p className="text-[var(--muted)]">Welcome to Fave!</p>
          </div>
        ) : step === 1 ? (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-[var(--foreground)] mb-2">Join the Waitlist</h2>
            <p className="text-[var(--muted)] mb-8">Are you a fan or an artist?</p>
            
            <div className="space-y-4">
              <button
                onClick={() => handleRoleSelect('fan')}
                className="w-full py-4 px-6 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[var(--accent)]/25"
              >
                I&apos;m a Fan
              </button>
              <button
                onClick={() => handleRoleSelect('artist')}
                className="w-full py-4 px-6 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[var(--accent)]/25"
              >
                I&apos;m an Artist
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="animate-fade-in">
            <h2 className="text-2xl font-bold text-[var(--foreground)] mb-2">
              {role === 'fan' ? 'Fan Registration' : 'Artist Registration'}
            </h2>
            <p className="text-[var(--muted)] mb-6">Let&apos;s get you signed up</p>
            
            <div className="space-y-4">
              {role === 'artist' && (
                <>
                  <div>
                    <label className="block text-sm text-[var(--muted)] mb-2">Government Name</label>
                    <input
                      type="text"
                      name="governmentName"
                      value={formData.governmentName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-xl text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      placeholder="Your legal name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[var(--muted)] mb-2">Artist Name</label>
                    <input
                      type="text"
                      name="artistName"
                      value={formData.artistName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-xl text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                      placeholder="Your stage name"
                    />
                  </div>
                </>
              )}
              
              {role === 'fan' && (
                <div>
                  <label className="block text-sm text-[var(--muted)] mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-xl text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm text-[var(--muted)] mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-xl text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              {role === 'artist' && (
                <div>
                  <label className="block text-sm text-[var(--muted)] mb-2">
                    Linktree <span className="text-[var(--muted)] opacity-60">(optional)</span>
                  </label>
                  <input
                    type="url"
                    name="linktree"
                    value={formData.linktree}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-xl text-[var(--foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    placeholder="https://linktr.ee/yourname"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full mt-8 py-4 px-6 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[var(--accent)]/25"
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
