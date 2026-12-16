import React from 'react';
import Landing from './pages/Landing';
import { scrollToSection } from './landing/scrollToSection';

export default function App() {
  return (
    <Landing
      onOpenApp={() => scrollToSection('workflow')}
      onStartConversion={() => scrollToSection('editions')}
    />
  );
}
