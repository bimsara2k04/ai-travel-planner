import React, { useState } from 'react';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import Footer from './components/Footer';

function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gemini_api_key') || '');

  const handleUpdateApiKey = (newKey) => {
    localStorage.setItem('gemini_api_key', newKey);
    setApiKey(newKey);
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col selection:bg-purple-500/30 selection:text-purple-200">
      <Header apiKey={apiKey} setApiKey={handleUpdateApiKey} />
      <main className="flex-1">
        <LandingPage apiKey={apiKey} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
