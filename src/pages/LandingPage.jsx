import React, { useState, useRef } from 'react';
import { 
  Sparkles, Compass, MapPin, Calendar, Wallet, Users, 
  Map, Hotel, ClipboardList, CheckCircle2, ArrowRight, 
  Star, Landmark, Utensils, Navigation, Info, Shield, BrainCircuit, Database
} from 'lucide-react';

// Predefined Mock Itineraries for Tokyo, Paris, New York, and Rome
const MOCK_ITINERARIES = {
  Tokyo: {
    destination: "Tokyo, Japan",
    hotels: [
      { name: "The Ritz-Carlton, Tokyo", rating: 4.8, price: "$450/night", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=600&auto=format&fit=crop" },
      { name: "Shinjuku Granbell Hotel", rating: 4.3, price: "$150/night", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop" },
      { name: "Book and Bed Tokyo", rating: 4.1, price: "$50/night", image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=600&auto=format&fit=crop" }
    ],
    days: [
      {
        dayNum: 1,
        title: "Modern Tokyo & Neon Lights",
        activities: [
          { time: "09:00 AM", title: "Meiji Jingu Shrine", desc: "Start with a peaceful walk through the forested grounds of Tokyo's most famous Shinto shrine.", cost: "Free", duration: "2 hours" },
          { time: "12:30 PM", title: "Shibuya Crossing & Lunch", desc: "Experience the world's busiest pedestrian crossing, grab ramen at Ichiran Shinjuku.", cost: "$15", duration: "1.5 hours" },
          { time: "03:00 PM", title: "Harajuku Takeshita Street", desc: "Explore quirky fashion boutiques, colorful street art, and sample sweet crepes.", cost: "Varies", duration: "2 hours" },
          { time: "07:00 PM", title: "Shinjuku Omoide Yokocho", desc: "Dine on grilled yakitori skewers in atmospheric, retro narrow alleyways.", cost: "$25", duration: "3 hours" }
        ]
      },
      {
        dayNum: 2,
        title: "Traditional Asakusa & Akihabara Tech",
        activities: [
          { time: "09:30 AM", title: "Senso-ji Temple", desc: "Tokyo's oldest Buddhist temple, entered through the iconic Kaminarimon Gate.", cost: "Free", duration: "2 hours" },
          { time: "01:00 PM", title: "Sushi conveyor belt lunch", desc: "Eat fresh, high-quality sushi delivered on a high-speed conveyor belt.", cost: "$20", duration: "1 hour" },
          { time: "02:30 PM", title: "Akihabara Electric Town", desc: "Geek out over retro video games, anime figures, and multi-story electronic shops.", cost: "Varies", duration: "3.5 hours" },
          { time: "07:30 PM", title: "Tokyo Skytree Observatory", desc: "End the night with breathtaking panoramic views of the illuminated metropolis.", cost: "$22", duration: "2 hours" }
        ]
      }
    ],
    packing: ["Comfortable walking shoes", "Japan Rail Pass", "Pocket Wi-Fi device", "Light jacket (evenings)", "Cash (yen) as many small shops prefer cash"]
  },
  Paris: {
    destination: "Paris, France",
    hotels: [
      { name: "Hôtel Plaza Athénée", rating: 4.9, price: "$850/night", image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=600&auto=format&fit=crop" },
      { name: "Hôtel Caron de Beaumarchais", rating: 4.4, price: "$220/night", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop" },
      { name: "Les Piaules Hostel", rating: 4.2, price: "$60/night", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=600&auto=format&fit=crop" }
    ],
    days: [
      {
        dayNum: 1,
        title: "Iconic Landmarks & Seine Views",
        activities: [
          { time: "09:00 AM", title: "Eiffel Tower Climb", desc: "Rise early to ascend Paris's iconic landmark for sweeping views of the city.", cost: "$28", duration: "2.5 hours" },
          { time: "12:00 PM", title: "Seine River Cruise & Bistro Lunch", desc: "Enjoy a relaxed cruise down the river followed by lunch at a classic corner bistro.", cost: "$35", duration: "2 hours" },
          { time: "03:00 PM", title: "Arc de Triomphe & Champs-Élysées", desc: "Walk the historic avenue and climb the Arc for the best view down the historical axis.", cost: "$14", duration: "2 hours" },
          { time: "07:30 PM", title: "Dinner in Saint-Germain-des-Prés", desc: "Savor escargot and beef bourguignon in a cozy candlelight atmosphere.", cost: "$40", duration: "2.5 hours" }
        ]
      },
      {
        dayNum: 2,
        title: "Artistic Masterpieces & Montmartre",
        activities: [
          { time: "09:00 AM", title: "Louvre Museum", desc: "Skip the line to see the Mona Lisa, Venus de Milo, and Winged Victory.", cost: "$18", duration: "3.5 hours" },
          { time: "01:30 PM", title: "Jardin des Tuileries Café", desc: "Grab a fresh baguette sandwich, pastry, and espresso in the gardens.", cost: "$12", duration: "1 hour" },
          { time: "03:00 PM", title: "Montmartre & Sacré-Cœur", desc: "Climb the winding cobbled streets of the artists' quarter to the white basilica.", cost: "Free", duration: "2.5 hours" },
          { time: "07:00 PM", title: "Cabaret Show / French Fondue", desc: "Dine on melted cheese fondue in Montmartre with live accordion music.", cost: "$35", duration: "3 hours" }
        ]
      }
    ],
    packing: ["Chic dressy casual outfits", "Universal adapter", "Anti-theft bag", "Comfortable walking sneakers", "French phrasebook app"]
  },
  NewYork: {
    destination: "New York, USA",
    hotels: [
      { name: "The Plaza Hotel", rating: 4.8, price: "$750/night", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop" },
      { name: "Arlo NoMad", rating: 4.4, price: "$240/night", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop" },
      { name: "Freehand New York", rating: 4.2, price: "$110/night", image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=600&auto=format&fit=crop" }
    ],
    days: [
      {
        dayNum: 1,
        title: "Manhattan Heights & Central Park",
        activities: [
          { time: "09:00 AM", title: "Summit One Vanderbilt", desc: "Multi-sensory observation deck with mirror floors and sky-high perspectives.", cost: "$43", duration: "2 hours" },
          { time: "11:30 AM", title: "Central Park Bike Ride", desc: "Rent a bike and explore Bethesda Fountain, Strawberry Fields, and the reservoir.", cost: "$20", duration: "2 hours" },
          { time: "02:00 PM", title: "Museum of Modern Art (MoMA)", desc: "See Van Gogh's Starry Night, Warhol's Soup Cans, and Dali's masterpieces.", cost: "$25", duration: "2.5 hours" },
          { time: "07:00 PM", title: "Broadway Musical & Times Square", desc: "Enjoy a world-class theatrical performance, followed by the bright lights of Times Square.", cost: "$90+", duration: "3 hours" }
        ]
      },
      {
        dayNum: 2,
        title: "Downtown Vibes & Brooklyn Bridge",
        activities: [
          { time: "09:30 AM", title: "Statue of Liberty & Ellis Island", desc: "Take the ferry from Battery Park to inspect Lady Liberty up close.", cost: "$24", duration: "3 hours" },
          { time: "01:30 PM", title: "Chelsea Market & The High Line", desc: "Lunch on tacos or lobster rolls, then walk the elevated park built on historical train tracks.", cost: "$20", duration: "2 hours" },
          { time: "04:30 PM", title: "Brooklyn Bridge Sunset Walk", desc: "Walk across the majestic wooden suspension bridge towards Brooklyn at sunset.", cost: "Free", duration: "1.5 hours" },
          { time: "07:00 PM", title: "DUMBO Dinner & Skyline Views", desc: "Grab New York style pizza in Brooklyn and admire the Manhattan skyline view.", cost: "$25", duration: "2 hours" }
        ]
      }
    ],
    packing: ["Sturdy walking boots", "MetroCard or contactless card", "Reusable water bottle", "Camera", "Adaptive layers for changing weather"]
  },
  Rome: {
    destination: "Rome, Italy",
    hotels: [
      { name: "Hotel Artemide", rating: 4.8, price: "$320/night", image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=600&auto=format&fit=crop" },
      { name: "iQ Hotel Roma", rating: 4.5, price: "$160/night", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop" },
      { name: "The Beehive Hostel", rating: 4.1, price: "$45/night", image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=600&auto=format&fit=crop" }
    ],
    days: [
      {
        dayNum: 1,
        title: "Gladiators & Ancient History",
        activities: [
          { time: "08:30 AM", title: "Colosseum & Roman Forum", desc: "Beat the crowds to see the iconic amphitheater and walk the center of the Roman Empire.", cost: "$22", duration: "3.5 hours" },
          { time: "01:00 PM", title: "Cacio e Pepe Lunch at Trattoria", desc: "Dine on authentic, creamy Roman pasta in a quiet side street.", cost: "$18", duration: "1 hour" },
          { time: "02:30 PM", title: "Pantheon & Piazza Navona", desc: "Marvel at the architectural miracle of the Pantheon dome and explore Navona's fountains.", cost: "$5", duration: "2 hours" },
          { time: "07:30 PM", title: "Trevi Fountain Wish & Dinner", desc: "Toss a coin into the Trevi Fountain, then feast on thin-crust Roman pizza.", cost: "$25", duration: "2 hours" }
        ]
      },
      {
        dayNum: 2,
        title: "Vatican Treasures & Trastevere",
        activities: [
          { time: "08:00 AM", title: "Vatican Museums & Sistine Chapel", desc: "View Michelangelo's frescoes and climb St. Peter's Basilica dome.", cost: "$20", duration: "4 hours" },
          { time: "01:00 PM", title: "Panini & Gelato Break", desc: "Pick up fresh porchetta paninis and a double scoop of artisanal pistachio gelato.", cost: "$10", duration: "1 hour" },
          { time: "03:00 PM", title: "Castel Sant'Angelo", desc: "Walk the historic fortress and enjoy beautiful views across the Tiber River.", cost: "$15", duration: "2 hours" },
          { time: "07:00 PM", title: "Night out in Trastevere", desc: "Explore Rome's trendiest neighborhood, packed with lively bars and open-air cafés.", cost: "$30", duration: "3 hours" }
        ]
      }
    ],
    packing: ["Shoulder coverings for churches", "Refillable water bottle for public fountains", "Comfortable walking shoes (cobblestones!)", "Sunglasses & sunscreen", "Euros cash"]
  }
};

export default function LandingPage() {
  // Input states
  const [destination, setDestination] = useState('Tokyo');
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState('Moderate');
  const [companion, setCompanion] = useState('Couple');

  // Interactive app states
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [showItinerary, setShowItinerary] = useState(false);
  const [activeTab, setActiveTab] = useState('itinerary');
  const [generatedData, setGeneratedData] = useState(null);

  const plannerRef = useRef(null);
  const resultRef = useRef(null);

  const destinationsList = [
    { key: 'Tokyo', name: 'Tokyo, Japan', desc: 'Futuristic streets & shrines', icon: '🌸', image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=400&auto=format&fit=crop' },
    { key: 'Paris', name: 'Paris, France', desc: 'Art, romance & pastries', icon: '🗼', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=400&auto=format&fit=crop' },
    { key: 'NewYork', name: 'New York, USA', desc: 'Skyscrapers & Broadway', icon: '🗽', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=400&auto=format&fit=crop' },
    { key: 'Rome', name: 'Rome, Italy', desc: 'Colosseum & rich pasta', icon: '🍝', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=400&auto=format&fit=crop' }
  ];

  const budgetOptions = [
    { key: 'Cheap', title: 'Economy', desc: 'Budget-friendly travel & hostels', icon: '💰' },
    { key: 'Moderate', title: 'Mid-range', desc: 'Comfort hotels & top bistros', icon: '💸' },
    { key: 'Luxury', title: 'Luxury', desc: 'High-end suites & fine dining', icon: '💎' }
  ];

  const companionOptions = [
    { key: 'Solo', title: 'Solo', desc: 'Self discovery & adventure', icon: '🙋' },
    { key: 'Couple', title: 'Couple', desc: 'Romantic and relaxing', icon: '💑' },
    { key: 'Family', title: 'Family', desc: 'Kid friendly activities', icon: '👨‍👩‍👧‍👦' },
    { key: 'Friends', title: 'Friends', desc: 'Group hangouts & night out', icon: '👥' }
  ];

  const scrollToPlanner = () => {
    plannerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGenerate = () => {
    setLoading(true);
    setShowItinerary(false);
    setLoadingStep(0);

    const steps = [
      "Consulting RoamAI recommendation engine...",
      "Mapping local routes and calculating travel durations...",
      "Searching high-rated hotels matching budget requirements...",
      "Curating customized day-by-day itineraries...",
      "Generating packing recommendations..."
    ];

    // Simulate progress updates
    const interval = setInterval(() => {
      setLoadingStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setLoading(false);
          const rawItinerary = MOCK_ITINERARIES[destination];
          
          // Tailor mock data slightly based on budget/days chosen
          const customized = {
            ...rawItinerary,
            daysCount: days,
            budgetType: budget,
            companionType: companion,
            // Only show days matches the selected slider
            days: rawItinerary.days.slice(0, Math.min(days, rawItinerary.days.length))
          };
          setGeneratedData(customized);
          setShowItinerary(true);
          
          setTimeout(() => {
            resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
          
          return prev;
        }
      });
    }, 1200);
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-36 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-950/40 via-slate-950 to-slate-950">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 px-4 py-1.5 rounded-full text-violet-300 text-xs sm:text-sm font-semibold tracking-wide shadow-inner">
            <Sparkles className="h-4 w-4 text-violet-400" />
            AI-Powered Smart Travel Planning
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-none">
            Your Next Journey,<br />
            <span className="gradient-text font-black">Co-Created by AI.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-405 leading-relaxed">
            Enter your destination, select your travel style, and watch RoamAI craft a hyper-customized itinerary with hotels, sightseeing routes, and local secrets in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button 
              onClick={scrollToPlanner}
              className="gradient-btn w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold hover:scale-105 active:scale-95"
            >
              Start Planning Free <ArrowRight className="h-5 w-5" />
            </button>
            <a 
              href="#features" 
              className="w-full sm:w-auto text-center border border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900/60 backdrop-blur text-slate-200 px-8 py-4 rounded-2xl text-base font-bold transition-all"
            >
              Explore Features
            </a>
          </div>

          {/* Quick Mock Stat Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-16 border-t border-slate-900/80">
            <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl">
              <div className="text-2xl sm:text-3xl font-bold text-white">99.4%</div>
              <div className="text-xs text-slate-500">Itinerary Accuracy</div>
            </div>
            <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl">
              <div className="text-2xl sm:text-3xl font-bold text-white">100k+</div>
              <div className="text-xs text-slate-500">Trips Planned</div>
            </div>
            <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl">
              <div className="text-2xl sm:text-3xl font-bold text-white">1.2s</div>
              <div className="text-xs text-slate-500">Generation Speed</div>
            </div>
            <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl">
              <div className="text-2xl sm:text-3xl font-bold text-white">180+</div>
              <div className="text-xs text-slate-500">Global Cities Supported</div>
            </div>
          </div>
        </div>
      </section>

      {/* PLANNER INTERACTION SECTION */}
      <section ref={plannerRef} className="py-20 bg-slate-950 border-t border-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Configure Your Trip</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              Customize your choices. Our generative model will immediately process the optimal configurations.
            </p>
          </div>

          {/* PLANNER FORM CARD */}
          <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-650/10 rounded-full blur-3xl -z-10"></div>
            
            {/* Step 1: Destination Selection */}
            <div className="space-y-4">
              <label className="text-lg font-bold text-white flex items-center gap-2">
                <span className="flex items-center justify-center h-7 w-7 rounded-full bg-violet-500/20 text-violet-450 text-xs font-black">1</span>
                Where is your next destination?
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {destinationsList.map((dest) => (
                  <button
                    key={dest.key}
                    onClick={() => setDestination(dest.key)}
                    className={`relative overflow-hidden text-left p-4 rounded-2xl border transition-all duration-300 group ${
                      destination === dest.key 
                        ? 'border-violet-500 bg-violet-950/20 ring-1 ring-violet-500/50' 
                        : 'border-slate-800 bg-slate-900/30 hover:border-slate-700'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent opacity-60 z-10"></div>
                    <img 
                      src={dest.image} 
                      alt={dest.name} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 -z-10"
                    />
                    <div className="relative z-10 flex flex-col justify-end h-24">
                      <span className="text-2xl mb-1">{dest.icon}</span>
                      <span className="font-bold text-white text-sm tracking-wide">{dest.name}</span>
                      <span className="text-[10px] text-slate-355 font-medium">{dest.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Duration Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="flex items-center justify-center h-7 w-7 rounded-full bg-violet-500/20 text-violet-450 text-xs font-black">2</span>
                  How many days will you travel?
                </label>
                <span className="px-3.5 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-xl text-violet-450 font-bold text-sm">
                  {days} {days === 1 ? 'Day' : 'Days'}
                </span>
              </div>
              <div className="px-2">
                <input 
                  type="range" 
                  min="1" 
                  max="7" 
                  value={days}
                  onChange={(e) => setDays(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
                />
                <div className="flex justify-between text-xs text-slate-500 font-bold mt-2 px-1">
                  <span>1 Day</span>
                  <span>3 Days</span>
                  <span>5 Days</span>
                  <span>7 Days</span>
                </div>
              </div>
            </div>

            {/* Step 3: Budget Selection */}
            <div className="space-y-4">
              <label className="text-lg font-bold text-white flex items-center gap-2">
                <span className="flex items-center justify-center h-7 w-7 rounded-full bg-violet-500/20 text-violet-450 text-xs font-black">3</span>
                Select your budget style
              </label>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {budgetOptions.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setBudget(opt.key)}
                    className={`flex items-start gap-4 p-4 rounded-2xl border text-left transition-all ${
                      budget === opt.key 
                        ? 'border-violet-500 bg-violet-950/20 ring-1 ring-violet-500/50' 
                        : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                    }`}
                  >
                    <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xl">
                      {opt.icon}
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">{opt.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{opt.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Companion Selection */}
            <div className="space-y-4">
              <label className="text-lg font-bold text-white flex items-center gap-2">
                <span className="flex items-center justify-center h-7 w-7 rounded-full bg-violet-500/20 text-violet-450 text-xs font-black">4</span>
                Who is traveling with you?
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {companionOptions.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setCompanion(opt.key)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      companion === opt.key 
                        ? 'border-violet-500 bg-violet-950/20 ring-1 ring-violet-500/50' 
                        : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-2xl mb-2">{opt.icon}</div>
                    <div className="font-bold text-white text-sm">{opt.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5 leading-snug">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Trigger Button */}
            <div className="pt-4 flex justify-center">
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="gradient-btn flex items-center gap-2 px-10 py-5 rounded-2xl font-bold text-lg disabled:opacity-50 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="h-5 w-5 text-white animate-pulse" />
                Generate Dream Itinerary
              </button>
            </div>
          </div>

          {/* LOADING STATE SIMULATION */}
          {loading && (
            <div className="mt-12 glass-panel rounded-3xl p-8 sm:p-10 text-center space-y-6 flex flex-col items-center justify-center">
              <div className="relative h-16 w-16 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-violet-500/20 border-t-violet-500 animate-spin"></div>
                <Compass className="h-7 w-7 text-violet-450 animate-bounce" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">RoamAI is working its magic</h3>
                <p className="text-sm text-slate-400 transition-all duration-300 italic">
                  "{[
                    "Consulting RoamAI recommendation engine...",
                    "Mapping local routes and calculating travel durations...",
                    "Searching high-rated hotels matching budget requirements...",
                    "Curating customized day-by-day itineraries...",
                    "Generating packing recommendations..."
                  ][loadingStep]}"
                </p>
              </div>
              {/* Progress bar */}
              <div className="w-full max-w-md h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-600 transition-all duration-500 ease-out" 
                  style={{ width: `${(loadingStep + 1) * 20}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* ITINERARY RESULT VIEW */}
          {showItinerary && generatedData && (
            <div ref={resultRef} className="mt-12 space-y-8 scroll-mt-24">
              
              {/* Output Header */}
              <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Itinerary successfully generated
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
                    Trip to {generatedData.destination}
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Configured for: <strong className="text-white">{generatedData.daysCount} Days</strong> • Budget: <strong className="text-white">{generatedData.budgetType}</strong> • Travel style: <strong className="text-white">{generatedData.companionType}</strong>
                  </p>
                </div>
                
                <div className="inline-flex gap-2 p-1 bg-slate-900 border border-slate-800 rounded-xl self-stretch md:self-auto">
                  <button 
                    onClick={() => setActiveTab('itinerary')}
                    className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                      activeTab === 'itinerary' ? 'bg-violet-600 text-white shadow-md shadow-violet-600/10' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Map className="h-4 w-4" /> Itinerary
                  </button>
                  <button 
                    onClick={() => setActiveTab('hotels')}
                    className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                      activeTab === 'hotels' ? 'bg-violet-600 text-white shadow-md shadow-violet-600/10' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Hotel className="h-4 w-4" /> Hotels
                  </button>
                  <button 
                    onClick={() => setActiveTab('packing')}
                    className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                      activeTab === 'packing' ? 'bg-violet-600 text-white shadow-md shadow-violet-600/10' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <ClipboardList className="h-4 w-4" /> Packing List
                  </button>
                </div>
              </div>

              {/* Tab 1: Day-by-Day Itinerary */}
              {activeTab === 'itinerary' && (
                <div className="space-y-6">
                  {generatedData.days.map((day) => (
                    <div key={day.dayNum} className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
                      <h4 className="text-xl font-bold text-white flex items-center gap-2.5 border-b border-slate-800 pb-3">
                        <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-violet-600 text-white text-sm font-black shadow-md">
                          D{day.dayNum}
                        </span>
                        {day.title}
                      </h4>
                      
                      <div className="relative border-l border-slate-800/80 ml-4 pl-6 sm:pl-8 space-y-8">
                        {day.activities.map((act, index) => (
                          <div key={index} className="relative group">
                            {/* timeline dot */}
                            <span className="absolute -left-[31px] sm:-left-[39px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-violet-500 bg-slate-950 group-hover:scale-125 transition-transform duration-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-violet-500"></span>
                            </span>
                            
                            <div className="space-y-1">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                <span className="text-xs font-bold text-violet-400 tracking-wider uppercase flex items-center gap-1">
                                  <Navigation className="h-3 w-3" /> {act.time}
                                </span>
                                <span className="text-xs bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-slate-400 w-fit">
                                  Est. cost: <strong className="text-slate-300 font-semibold">{act.cost}</strong>
                                </span>
                              </div>
                              <h5 className="text-base sm:text-lg font-bold text-white leading-snug">{act.title}</h5>
                              <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">{act.desc}</p>
                              <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                                <span>🕒 Time Needed: <strong>{act.duration}</strong></span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 2: Hotels Recommended */}
              {activeTab === 'hotels' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {generatedData.hotels.map((hotel, idx) => (
                    <div key={idx} className="glass-panel overflow-hidden rounded-3xl flex flex-col group hover:scale-[1.01] transition-transform">
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={hotel.image} 
                          alt={hotel.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-bold text-white flex items-center gap-1 border border-slate-800">
                          <Star className="h-3 w-3 text-amber-400 fill-amber-400" /> {hotel.rating}
                        </span>
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <h4 className="text-lg font-bold text-white line-clamp-1">{hotel.name}</h4>
                          <p className="text-xs text-slate-405 mt-1">Prime tourist location matching your trip companion style.</p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Price Estimate</span>
                          <span className="text-base font-bold text-emerald-400">{hotel.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Packing Checklist */}
              {activeTab === 'packing' && (
                <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
                  <h4 className="text-xl font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                    <ClipboardList className="h-5 w-5 text-violet-400" />
                    Recommended Packing Checklist
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {generatedData.packing.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 bg-slate-900/40 border border-slate-900 rounded-xl hover:border-slate-800 transition-colors">
                        <CheckCircle2 className="h-5 w-5 text-violet-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-300">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-violet-950/15 border border-violet-900/30 rounded-2xl flex gap-3 text-xs text-slate-400 leading-relaxed mt-4">
                    <Info className="h-5 w-5 text-violet-400 shrink-0" />
                    <span>This checklist is dynamically calculated based on {generatedData.destination}'s climate forecasts, your companion profile, and chosen budget. Add or remove items once you build and save your profile.</span>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      </section>

      {/* WHY CHOOSE ROAMAI (FEATURES) */}
      <section id="features" className="py-20 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-slate-950 via-slate-950 to-violet-950/10 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-405">Features</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Smart Engine. Sleek Interface.</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-base">
              A comprehensive toolkit for modern travelers looking to optimize their schedules and budgets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass-card rounded-3xl p-8 space-y-4">
              <div className="h-12 w-12 bg-violet-500/10 border border-violet-500/20 rounded-2xl flex items-center justify-center shadow-lg">
                <BrainCircuit className="h-6 w-6 text-violet-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Gemini Flash AI</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Connects directly to Google's fast Flash 1.5 model to deliver instant, structured, and context-aware itineraries in markdown and JSON format.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card rounded-3xl p-8 space-y-4">
              <div className="h-12 w-12 bg-violet-500/10 border border-violet-500/20 rounded-2xl flex items-center justify-center shadow-lg">
                <Database className="h-6 w-6 text-violet-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Cloud Firestore</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Save and recall your itineraries on any device. The database handles complex nested trip objects, tags, and coordinates.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card rounded-3xl p-8 space-y-4">
              <div className="h-12 w-12 bg-violet-500/10 border border-violet-500/20 rounded-2xl flex items-center justify-center shadow-lg">
                <Shield className="h-6 w-6 text-violet-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Firebase Auth</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                OAuth Google credentials ensure your data is secure. Users can sign in in one tap without remembering separate user credentials.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-405">Workflow</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Get a Custom Plan in 3 Steps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {/* Step 1 */}
            <div className="space-y-4 text-center md:text-left relative z-10">
              <div className="h-14 w-14 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-xl shadow-purple-500/10 mx-auto md:mx-0">
                1
              </div>
              <h3 className="text-lg font-bold text-white">Input Details</h3>
              <p className="text-sm text-slate-400 max-w-sm mx-auto md:mx-0">
                Provide your travel destination, duration of stay, companionship configuration, and target budget.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-4 text-center md:text-left relative z-10">
              <div className="h-14 w-14 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-xl shadow-purple-500/10 mx-auto md:mx-0">
                2
              </div>
              <h3 className="text-lg font-bold text-white">AI Compiling</h3>
              <p className="text-sm text-slate-400 max-w-sm mx-auto md:mx-0">
                Gemini processes the location data, compares budget guidelines, and builds structured hotel and sightseeing points.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-4 text-center md:text-left relative z-10">
              <div className="h-14 w-14 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-xl shadow-purple-500/10 mx-auto md:mx-0">
                3
              </div>
              <h3 className="text-lg font-bold text-white">Save & Share</h3>
              <p className="text-sm text-slate-400 max-w-sm mx-auto md:mx-0">
                Access your plan, modify custom items, see estimated costs, and save to your account for access during travel.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="testimonials" className="py-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-950/20 via-slate-950 to-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-405">Feedback</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Loved by Developers & Adventurers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-1 text-amber-405">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4.5 w-4.5 fill-current" />)}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                "RoamAI saved me hours of research for my trip to Tokyo! The conveyor belt sushi recommendations were spot-on, and the budget configuration matching was incredibly accurate."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=alex" alt="Alex" className="h-9 w-9 rounded-full bg-violet-650/20 border border-violet-500/30" />
                <div>
                  <h4 className="text-sm font-bold text-white">Alex Mercer</h4>
                  <span className="text-xs text-slate-500">Full-Stack Engineer</span>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-1 text-amber-405">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4.5 w-4.5 fill-current" />)}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                "I was skeptical about AI-generated schedules, but the pacing here is brilliant. It structures enough time between sights so you don't feel rushed. A gorgeous UI to match too!"
              </p>
              <div className="flex items-center gap-3 pt-2">
                <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=sarah" alt="Sarah" className="h-9 w-9 rounded-full bg-violet-650/20 border border-violet-500/30" />
                <div>
                  <h4 className="text-sm font-bold text-white">Sarah Jenkins</h4>
                  <span className="text-xs text-slate-500">Travel Blogger</span>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-1 text-amber-405">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4.5 w-4.5 fill-current" />)}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                "The React 19 architecture is so responsive, and Tailwind's glassmorphism works perfectly on mobile. The mock generator makes it so easy to review prior to hooking up my keys."
              </p>
              <div className="flex items-center gap-3 pt-2">
                <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=marcus" alt="Marcus" className="h-9 w-9 rounded-full bg-violet-650/20 border border-violet-500/30" />
                <div>
                  <h4 className="text-sm font-bold text-white">Marcus Vance</h4>
                  <span className="text-xs text-slate-500">Vite Contributor</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-20 bg-slate-950 border-t border-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden glass-panel rounded-[2rem] p-10 sm:p-16 text-center space-y-6">
            <div className="absolute top-0 right-0 w-80 h-80 bg-fuchsia-600/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-650/10 rounded-full blur-3xl -z-10"></div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Ready for your next adventure?</h2>
            <p className="text-slate-400 max-w-md mx-auto text-sm sm:text-base">
              Try out the interactive trip builder above, or log in to save your history of destinations.
            </p>
            <div className="pt-2">
              <button 
                onClick={scrollToPlanner}
                className="gradient-btn px-8 py-4 rounded-xl font-bold text-base hover:scale-105 active:scale-95 inline-flex items-center gap-2 cursor-pointer"
              >
                Go to Trip Configurator <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
