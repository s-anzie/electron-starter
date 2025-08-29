'use client';

import { useEffect } from 'react';

export default function AboutPage() {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.electronAPI) {
      window.electronAPI.sendMessage('log', 'About page loaded');
    }
  }, []);

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold">À propos</h1>
      <p>Cette page présente l’application.</p>
    </main>
  );
}
