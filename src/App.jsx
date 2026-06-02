import React from 'react';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col selection:bg-purple-500/30 selection:text-purple-200">
      <Header />
      <main className="flex-1">
        <LandingPage />
      </main>
      <Footer />
    </div>
  );
}

export default App;
