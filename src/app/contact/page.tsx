'use client';

import { useEffect } from 'react';

export default function ContactPage() {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.electronAPI) {
      window.electronAPI.sendMessage('log', 'Contact page visited');
    }
  }, []);

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold">Contact</h1>
      <p>Page de contact avec notre équipe.</p>
    </main>
  );
}
