import React, { useState, useEffect } from 'react';
import { Compass, Menu, X, ArrowRight, User, Key, Settings } from 'lucide-react';

export default function Header({ apiKey, setApiKey }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mockUser, setMockUser] = useState(null);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);

  useEffect(() => {
    setTempKey(apiKey);
  }, [apiKey]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMockSignIn = () => {
    // Simulated sign in for functionality
    setMockUser({
      name: 'Traveler Jane',
      email: 'jane@example.com',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Jane'
    });
  };

  const handleMockSignOut = () => {
    setMockUser(null);
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 w-full ${
      scrolled 
        ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 shadow-lg' 
        : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="p-2 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-xl shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform duration-300">
              <Compass className="h-6 w-6 text-white animate-spin-slow" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
              Roam<span className="text-violet-400">AI</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
              How It Works
            </a>
            <a href="#testimonials" className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200">
              Reviews
            </a>
            
            {/* API Key Status Badge */}
            <button
              onClick={() => setShowKeyModal(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all duration-300 ${
                apiKey 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20' 
                  : 'bg-amber-500/10 border-amber-500/20 text-amber-400 hover:bg-amber-500/20'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${apiKey ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
              {apiKey ? 'Gemini Live' : 'Simulated AI'}
            </button>

            <span className="h-4 w-px bg-slate-850"></span>
            
            {mockUser ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <img 
                    src={mockUser.avatar} 
                    alt={mockUser.name} 
                    className="h-8 w-8 rounded-full border border-violet-500/40 bg-slate-900"
                  />
                  <span className="text-sm font-medium text-slate-200">{mockUser.name}</span>
                </div>
                <button 
                  onClick={handleMockSignOut}
                  className="text-xs font-semibold text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-lg transition-all"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button 
                onClick={handleMockSignIn}
                className="gradient-btn flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold hover:scale-[1.02] active:scale-[0.98]"
              >
                Sign In <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg focus:outline-none hover:bg-slate-900"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-900 bg-slate-950/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-4">
          <a 
            href="#features" 
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg"
          >
            Features
          </a>
          <a 
            href="#how-it-works" 
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg"
          >
            How It Works
          </a>
          <a 
            href="#testimonials" 
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg"
          >
            Reviews
          </a>

          {/* API Key Status for Mobile */}
          <div className="px-3 py-1">
            <button
              onClick={() => {
                setShowKeyModal(true);
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-bold transition-all duration-300 ${
                apiKey 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                  : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${apiKey ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
                <span>{apiKey ? 'Live Gemini AI Connected' : 'Simulated AI Mode'}</span>
              </div>
              <span className="text-xs text-slate-400 font-normal underline hover:text-white">Settings</span>
            </button>
          </div>

          <hr className="border-slate-900" />
          
          {mockUser ? (
            <div className="flex flex-col gap-4 px-3">
              <div className="flex items-center gap-3">
                <img 
                  src={mockUser.avatar} 
                  alt={mockUser.name} 
                  className="h-9 w-9 rounded-full border border-violet-500/40 bg-slate-900"
                />
                <div>
                  <div className="text-sm font-semibold text-slate-200">{mockUser.name}</div>
                  <div className="text-xs text-slate-400">{mockUser.email}</div>
                </div>
              </div>
              <button 
                onClick={() => {
                  handleMockSignOut();
                  setIsOpen(false);
                }}
                className="w-full text-center text-sm font-semibold text-slate-400 hover:text-white border border-slate-800 py-2.5 rounded-xl"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="px-3">
              <button 
                onClick={() => {
                  handleMockSignIn();
                  setIsOpen(false);
                }}
                className="gradient-btn w-full flex items-center justify-center gap-1.5 py-3 rounded-xl text-sm font-semibold"
              >
                Sign In <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* API Key Settings Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setShowKeyModal(false)}
          ></div>
          
          {/* Modal Container */}
          <div className="relative glass-panel rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-800 animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShowKeyModal(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Compass className="h-5 w-5 text-violet-400 animate-pulse" />
                Gemini API Key Settings
              </h3>
              <p className="text-xs text-slate-450 leading-relaxed">
                To generate real, unlimited itineraries for any destination globally, enter a Gemini API Key from Google AI Studio.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-slate-200">
                    Gemini API Key
                  </label>
                  <a 
                    href="https://aistudio.google.com/" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-xs text-violet-400 hover:underline"
                  >
                    Get a free key
                  </a>
                </div>
                <input 
                  type="password" 
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-sm focus:border-violet-500 focus:outline-none transition-colors"
                />
              </div>

              {apiKey ? (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex gap-2 text-xs text-emerald-400 leading-normal">
                  <span className="font-bold">✓</span>
                  <span>Your API key is saved locally in this browser. You are now using live Gemini 1.5 Flash AI!</span>
                </div>
              ) : (
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex gap-2 text-xs text-amber-405 leading-normal">
                  <span>ℹ</span>
                  <span>No key saved. The app will run in simulated fallback mode, generating realistic pre-configured mock itineraries.</span>
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  setApiKey('');
                  setTempKey('');
                  setShowKeyModal(false);
                }}
                disabled={!apiKey}
                className="flex-1 py-3 border border-slate-850 hover:border-slate-800 bg-slate-900/40 hover:bg-slate-900/60 rounded-xl text-xs font-bold text-slate-300 transition-colors disabled:opacity-40 cursor-pointer"
              >
                Clear Key
              </button>
              <button
                onClick={() => {
                  setApiKey(tempKey.trim());
                  setShowKeyModal(false);
                }}
                className="flex-1 gradient-btn py-3 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
