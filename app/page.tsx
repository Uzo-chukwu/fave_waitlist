import Image from "next/image";
import Hero from '@/components/Hero';
import CoreIdea from '@/components/CoreIdea';
import Value from '@/components/Value';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <main className="bg-[var(--background)] min-h-screen transition-colors duration-300">
      <Hero />
      <CoreIdea />
      <Value />
      <CTA />
      
      {/* Footer */}
      <footer className="px-6 md:px-20 py-12 border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-wider text-[var(--foreground)]">FAVE</div>
          <p className="text-[var(--muted)] text-sm">© 2024 Fave. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
