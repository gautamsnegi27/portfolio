import { useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { ImpactHighlights } from './components/ImpactHighlights';
import { Navbar } from './components/Navbar';
import { ProjectsAndCreds } from './components/ProjectsAndCreds';
import { Skills } from './components/Skills';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <Hero />
        <ImpactHighlights />
        <Experience />
        <Skills />
        <ProjectsAndCreds />
      </main>
      <ContactFooter />
    </div>
  );
}
