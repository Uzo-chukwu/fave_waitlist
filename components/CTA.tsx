'use client';

import { useState } from 'react';
import JoinWaitlistModal from './JoinWaitlistModal';

export default function CTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="px-6 md:px-20 py-32 relative overflow-hidden bg-[var(--background)]">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent)]/5 via-transparent to-[var(--accent)]/5"></div>
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-[var(--accent)]/15 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-in-up">
          <h2 className="text-5xl md:text-7xl font-bold text-[var(--foreground)] mb-8 leading-tight">
            Be among the first to<br />
            <span className="text-[var(--accent)]">
              experience Fave
            </span>
          </h2>

          <button
            onClick={() => setIsModalOpen(true)}
            className="group inline-flex items-center px-10 py-5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[var(--accent)]/30 text-xl mt-8"
          >
            Join Waitlist
            <svg 
              className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </section>

      <JoinWaitlistModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
