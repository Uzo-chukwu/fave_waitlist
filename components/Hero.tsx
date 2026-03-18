'use client';

import JoinWaitlistModal from './JoinWaitlistModal';
import ThemeToggle from './ThemeToggle';
import { useState } from 'react';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-6 md:px-20 py-6 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-wider text-[var(--foreground)]">FAVE</h1>
          <ThemeToggle />
        </div>
      </nav>

      <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-20 pt-32 relative overflow-hidden bg-[var(--background)]">
        {/* Background gradient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--accent)]/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--accent)]/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Main content */}
          <div className="space-y-8 animate-fade-in-up">
            <h2 className="text-5xl md:text-7xl font-bold text-[var(--foreground)] leading-tight">
              Connect with artists<br />
              <span className="text-[var(--accent)]">
                like never before
              </span>
            </h2>

            <p className="text-xl text-[var(--muted)] max-w-2xl leading-relaxed">
              Discover artists early, support their journey, and be part of their rise.
            </p>

            <button
              onClick={() => setIsModalOpen(true)}
              className="group inline-flex items-center px-8 py-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[var(--accent)]/30 text-lg"
            >
              Join Waitlist
              <svg 
                className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <JoinWaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
