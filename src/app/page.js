import React from 'react';
// Import your components from the separate files
import Hero from './components/Hero';
import Services from './components/Services';

export default function Home() {
  return (
    <div>
      {/* Render the clean, structured modules in order */}
      <Hero />
      <Services />
    </div>
  );
}
