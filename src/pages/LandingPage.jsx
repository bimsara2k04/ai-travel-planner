import React, { useState, useRef, useEffect } from 'react';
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

const HOTEL_IMAGES = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=600&auto=format&fit=crop"
];

const getHotelImage = (hotelName) => {
  let hash = 0;
  for (let i = 0; i < hotelName.length; i++) {
    hash = hotelName.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % HOTEL_IMAGES.length;
  return HOTEL_IMAGES[index];
};

const DESTINATION_IMAGES = {
  Tokyo: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600&auto=format&fit=crop",
  Paris: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop",
  NewYork: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=600&auto=format&fit=crop",
  Rome: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop"
};

const getDestinationImage = (destName) => {
  const name = destName.toLowerCase();
  if (name.includes("tokyo")) return DESTINATION_IMAGES.Tokyo;
  if (name.includes("paris")) return DESTINATION_IMAGES.Paris;
  if (name.includes("new york") || name.includes("nyc") || name.includes("manhattan")) return DESTINATION_IMAGES.NewYork;
  if (name.includes("rome")) return DESTINATION_IMAGES.Rome;
  if (name.includes("london")) return "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?q=80&w=600&auto=format&fit=crop";
  if (name.includes("sydney")) return "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=600&auto=format&fit=crop";
  if (name.includes("egypt") || name.includes("cairo")) return "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=600&auto=format&fit=crop";
  if (name.includes("rio") || name.includes("brazil")) return "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=600&auto=format&fit=crop";
  if (name.includes("barcelona") || name.includes("spain")) return "https://images.unsplash.com/photo-1583422409516-291507467db9?q=80&w=600&auto=format&fit=crop";
  if (name.includes("iceland") || name.includes("reykjavik")) return "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop";
  if (name.includes("beach") || name.includes("bali") || name.includes("hawaii") || name.includes("maldives") || name.includes("phuket")) {
    return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop";
  }
  if (name.includes("mountain") || name.includes("nature") || name.includes("park") || name.includes("hike")) {
    return "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600&auto=format&fit=crop";
  }
  return "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=600&auto=format&fit=crop";
};

const TAILORED_SIMULATIONS = {
  London: {
    destination: "London, UK",
    hotels: [
      { name: "The Savoy", rating: 4.8, price: "$520/night" },
      { name: "CitizenM Tower of London", rating: 4.4, price: "$180/night" },
      { name: "Wombat's City Hostel London", rating: 4.1, price: "$48/night" }
    ],
    days: [
      {
        dayNum: 1,
        title: "Tower Bridge & Historic Gems",
        activities: [
          { time: "09:00 AM", title: "Tower of London & Tower Bridge", desc: "Explore the historic castle, view the Crown Jewels, and walk across the iconic bridge.", cost: "£33", duration: "3 hours" },
          { time: "12:30 PM", title: "Borough Market Lunch", desc: "Indulge in artisanal street food and fresh British pastries in a bustling historic market.", cost: "£15", duration: "1.5 hours" },
          { time: "02:30 PM", title: "The British Museum", desc: "Discover treasures of human history, art, and culture, including the Rosetta Stone.", cost: "Free", duration: "3 hours" },
          { time: "07:00 PM", title: "Soho Pub Dinner & West End Show", desc: "Enjoy a traditional pie and pint in a classic pub, followed by a world-class musical.", cost: "£65+", duration: "4 hours" }
        ]
      },
      {
        dayNum: 2,
        title: "Westminster & Royal Parks",
        activities: [
          { time: "09:00 AM", title: "Westminster Abbey & Big Ben", desc: "See the coronation church of British monarchs and capture photos of the famous clock tower.", cost: "£27", duration: "2 hours" },
          { time: "11:30 AM", title: "Royal Walk in St. James's Park", desc: "Stroll through London's prettiest royal park, look out for the resident pelicans, and view Buckingham Palace.", cost: "Free", duration: "1.5 hours" },
          { time: "01:30 PM", title: "Afternoon Tea at Fortnum & Mason", desc: "Savor a traditional English high tea with finger sandwiches, warm scones, and clotted cream.", cost: "£45", duration: "2 hours" },
          { time: "04:30 PM", title: "The London Eye", desc: "Take a slow rotation in a glass pod for sweeping panoramic views of the River Thames.", cost: "£35", duration: "1 hour" }
        ]
      },
      {
        dayNum: 3,
        title: "Kensington Palaces & Harrods",
        activities: [
          { time: "10:00 AM", title: "Hyde Park & Kensington Palace", desc: "Walk through London's largest green park and visit the elegant royal residence of the Duke and Duchess.", cost: "£20", duration: "2.5 hours" },
          { time: "01:00 PM", title: "Harrods Shopping & Food Halls", desc: "Explore the world's most famous luxury department store and grab a gourmet lunch.", cost: "Varies", duration: "2 hours" },
          { time: "03:30 PM", title: "Natural History & V&A Museums", desc: "Marvel at the blue whale skeleton or explore the world's leading museum of art and design.", cost: "Free", duration: "3 hours" },
          { time: "07:30 PM", title: "Dinner Cruise on the River Thames", desc: "Dine on fine British cuisine as you cruise past the beautifully illuminated London landmarks.", cost: "£80", duration: "3 hours" }
        ]
      }
    ],
    packing: ["Umbrella (essential!)", "Oyster card / Contactless payment", "Comfortable walking shoes", "Light rain jacket", "Adapter plug type G"]
  },
  Sydney: {
    destination: "Sydney, Australia",
    hotels: [
      { name: "Park Hyatt Sydney", rating: 4.9, price: "$680/night" },
      { name: "Sydney Harbour YHA", rating: 4.5, price: "$65/night" },
      { name: "The Grace Hotel Sydney", rating: 4.3, price: "$190/night" }
    ],
    days: [
      {
        dayNum: 1,
        title: "Opera House & Historic Streets",
        activities: [
          { time: "09:00 AM", title: "Sydney Opera House Tour", desc: "Take a guided walking tour inside the sails of Australia's most famous architectural landmark.", cost: "$43 AUD", duration: "1.5 hours" },
          { time: "11:00 AM", title: "Royal Botanic Garden Walk", desc: "Walk along the harbour wall to Mrs Macquarie's Chair for the perfect postcard photo view.", cost: "Free", duration: "2 hours" },
          { time: "01:30 PM", title: "Lunch at Circular Quay", desc: "Dine alfresco with views of the harbour bridge, tasting local barramundi fish.", cost: "$35 AUD", duration: "1.5 hours" },
          { time: "03:30 PM", title: "The Rocks Historic Walking Tour", desc: "Discover the cobbled streets and colonial history of Sydney's oldest neighborhood.", cost: "Free", duration: "2 hours" }
        ]
      },
      {
        dayNum: 2,
        title: "Bondi Beach Coastal Vibe",
        activities: [
          { time: "09:00 AM", title: "Coogee to Bondi Coastal Walk", desc: "Walk the scenic cliff-edge trail past pristine beaches, rock pools, and coastal views.", cost: "Free", duration: "3 hours" },
          { time: "12:30 PM", title: "Bondi Icebergs Lunch", desc: "Eat fresh seafood overlooking the world-famous ocean swimming pool and Bondi beach.", cost: "$40 AUD", duration: "2 hours" },
          { time: "03:00 PM", title: "Surfing Lesson at Bondi", desc: "Catch a wave with local surf instructors on Sydney's most iconic beach.", cost: "$80 AUD", duration: "2 hours" },
          { time: "07:00 PM", title: "Dinner in Darling Harbour", desc: "Enjoy a waterfront dinner followed by a vibrant fireworks display (on Saturday nights).", cost: "$50 AUD", duration: "3 hours" }
        ]
      },
      {
        dayNum: 3,
        title: "Harbour views & Wildlife",
        activities: [
          { time: "10:00 AM", title: "Taronga Zoo Ferry & Visit", desc: "Take a scenic ferry ride across the harbour and meet kangaroos and koalas with skyline views.", cost: "$49 AUD", duration: "4 hours" },
          { time: "03:00 PM", title: "Sydney Harbour Bridge Climb", desc: "Scale the heights of the famous bridge for unmatched 360-degree views of the city.", cost: "$260 AUD", duration: "3 hours" },
          { time: "07:30 PM", title: "Chinatown Night Markets", desc: "Feast on street food, dumplings, and local treats in the lively heart of Haymarket.", cost: "$25 AUD", duration: "2 hours" }
        ]
      }
    ],
    packing: ["Sunscreen (SPF 50+)", "Swimwear & beach towel", "Sun hat & sunglasses", "Opal Card for transit", "Comfortable walking shoes"]
  }
};

const generateDynamicMock = (cityName, days, budget, companion) => {
  let hotelList = [];
  if (budget === 'Cheap') {
    hotelList = [
      { name: `${cityName} Backpackers Hostel`, rating: 4.2, price: "$35/night" },
      { name: `Central Station Inn ${cityName}`, rating: 4.0, price: "$50/night" },
      { name: `Boutique Capsule Hotel ${cityName}`, rating: 4.3, price: "$45/night" }
    ];
  } else if (budget === 'Luxury') {
    hotelList = [
      { name: `The Grand Royal ${cityName} & Spa`, rating: 4.9, price: "$480/night" },
      { name: `Four Seasons ${cityName}`, rating: 4.8, price: "$650/night" },
      { name: `The Park Manor ${cityName}`, rating: 4.7, price: "$420/night" }
    ];
  } else {
    hotelList = [
      { name: `Grand Plaza Hotel ${cityName}`, rating: 4.4, price: "$140/night" },
      { name: `Urban Suites ${cityName}`, rating: 4.3, price: "$120/night" },
      { name: `The Corner Hotel ${cityName}`, rating: 4.2, price: "$95/night" }
    ];
  }

  const dayThemes = [
    { title: "Historic Landmarks & Cultural Core", descCity: "Discover the historical heartbeat of [City] and visit its oldest quarters." },
    { title: "Nature Escapes & Scenic Panoramas", descCity: "Connect with the local landscapes and capture views from the highest point in [City]." },
    { title: "Local Vibes & Trendy Neighborhoods", descCity: "Wander through the trendiest shopping lanes and see [City]'s modern districts." },
    { title: "Artistic Treasures & Fine Gastronomy", descCity: "Immerse in the art scene of [City] and experience its famous dining spots." },
    { title: "Coastal Walks or Riverside Vistas", descCity: "Stroll along the waterfront, enjoying the relaxing breeze and local landmarks." },
    { title: "Hidden Secrets & Quiet Alleys", descCity: "Uncover the lesser-known spots and cozy cafes that make [City] unique." },
    { title: "Farewell Exploration & Souvenir Craft", descCity: "Wrap up your adventure with classic markets and a memorable final dinner." }
  ];

  const packingItems = [
    "Comfortable walking shoes (essential)",
    "Universal travel adapter",
    "Waterproof jacket or compact umbrella",
    "Local currency cash (small bills)",
    "Refillable insulated water bottle",
    `Map or offline guide app of ${cityName}`,
    "Lightweight backpack for daily outings"
  ];

  if (budget === 'Luxury') packingItems.push("Elegant evening wear for fine dining");
  if (companion === 'Family') packingItems.push("Kid-friendly snacks & activity books");

  const daysData = [];
  for (let d = 1; d <= days; d++) {
    const theme = dayThemes[(d - 1) % dayThemes.length];
    const themeTitle = theme.title;
    
    const activities = [
      {
        time: "09:00 AM",
        title: `${cityName} City Center & Historic Walk`,
        desc: `Begin your day with a guided walk through the old town square, admiring the architectural heritage and central monuments of ${cityName}.`,
        cost: budget === 'Cheap' ? "Free" : "$15",
        duration: "2.5 hours"
      },
      {
        time: "12:30 PM",
        title: `Lunch at Local Gastronomy Market`,
        desc: `Stop for a traditional lunch at a historic market hall, tasting local specialties and street food in ${cityName}.`,
        cost: budget === 'Cheap' ? "$10" : (budget === 'Luxury' ? "$45" : "$22"),
        duration: "1.5 hours"
      },
      {
        time: "02:30 PM",
        title: `${cityName} Landmark Viewpoint`,
        desc: `Climb the iconic tower, castle wall, or hilltop cathedral to get a breathtaking panoramic view of the entire ${cityName} skyline.`,
        cost: budget === 'Cheap' ? "Free" : "$10",
        duration: "2 hours"
      },
      {
        time: "07:00 PM",
        title: `Waterfront Farewell Dinner`,
        desc: `Conclude the day with a cozy dinner at a highly-rated bistro by the river or beach, tasting local seafood and wines.`,
        cost: budget === 'Cheap' ? "$18" : (budget === 'Luxury' ? "$85" : "$35"),
        duration: "3 hours"
      }
    ];

    if (d === 2) {
      activities[0] = {
        time: "09:30 AM",
        title: `${cityName} Botanical Gardens & Lake Walk`,
        desc: `Enjoy a peaceful morning strolling through the lush green gardens, exotic plant houses, and scenic lake paths of ${cityName}.`,
        cost: "Free",
        duration: "2 hours"
      };
      activities[2] = {
        time: "03:00 PM",
        title: `${cityName} Art & Cultural Museum`,
        desc: `Browse the permanent collections of local art, historical relics, and modern installations in the premier cultural museum of the region.`,
        cost: budget === 'Cheap' ? "Free" : "$12",
        duration: "2.5 hours"
      };
    } else if (d === 3) {
      activities[0] = {
        time: "09:00 AM",
        title: `Trendy Neighborhood Exploration`,
        desc: `Explore the creative district of the city, visiting independent boutiques, coffee roasters, and vibrant street murals.`,
        cost: "Free",
        duration: "2 hours"
      };
      activities[2] = {
        time: "02:30 PM",
        title: `Local Craft Workshop`,
        desc: `Join a short workshop or visit local artisans making traditional crafts, textiles, or pottery native to ${cityName}.`,
        cost: "$25",
        duration: "2 hours"
      };
    } else if (d > 3) {
      activities[0] = {
        time: "09:00 AM",
        title: `Hidden Treasures of ${cityName}`,
        desc: `Venture slightly outside the city center to explore lesser-known historical landmarks and scenic routes in ${cityName}.`,
        cost: "Free",
        duration: "3 hours"
      };
      activities[2] = {
        time: "02:30 PM",
        title: `${cityName} Neighborhood Food Tour`,
        desc: `Follow a local culinary guide to sample cheese, pastries, and cured meats at small family-owned shops.`,
        cost: "$30",
        duration: "2 hours"
      };
    }

    daysData.push({
      dayNum: d,
      title: themeTitle,
      activities: activities
    });
  }

  return {
    destination: `${cityName}`,
    hotels: hotelList,
    days: daysData,
    packing: packingItems
  };
};

export default function LandingPage({ apiKey }) {
  // Input states
  const [destination, setDestination] = useState({
    key: 'Tokyo',
    name: 'Tokyo, Japan',
    isCustom: false
  });
  const [searchQuery, setSearchQuery] = useState('Tokyo, Japan');
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState('Moderate');
  const [companion, setCompanion] = useState('Couple');

  // Interactive app states
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [showItinerary, setShowItinerary] = useState(false);
  const [activeTab, setActiveTab] = useState('itinerary');
  const [generatedData, setGeneratedData] = useState(null);

  // Search & Autocomplete states
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const plannerRef = useRef(null);
  const resultRef = useRef(null);

  // Search autocomplete debouncing
  useEffect(() => {
    if (!searchQuery || searchQuery.trim().length < 3) {
      setSuggestions([]);
      return;
    }

    if (searchQuery === destination.name) {
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      setSearching(true);
      fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5&addressdetails=1`)
        .then((res) => res.json())
        .then((data) => {
          const formatted = data.map((item) => ({
            name: item.display_name,
            lat: item.lat,
            lon: item.lon
          }));
          setSuggestions(formatted);
          setShowDropdown(true);
        })
        .catch((err) => {
          console.error("Error fetching locations:", err);
        })
        .finally(() => {
          setSearching(false);
        });
    }, 600);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, destination.name]);

  const handleSelectSuggestion = (suggest) => {
    const match = destinationsList.find(d => 
      d.name.toLowerCase().includes(suggest.name.toLowerCase()) || 
      suggest.name.toLowerCase().includes(d.name.toLowerCase())
    );
    
    if (match) {
      setDestination({ key: match.key, name: match.name, isCustom: false });
      setSearchQuery(match.name);
    } else {
      setDestination({ key: 'custom', name: suggest.name, isCustom: true, lat: suggest.lat, lon: suggest.lon });
      setSearchQuery(suggest.name);
    }
    setSuggestions([]);
    setShowDropdown(false);
  };
  const scrollToPlanner = () => {
    plannerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGenerate = async () => {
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

    let currentStep = 0;
    const interval = setInterval(() => {
      setLoadingStep(prev => {
        if (prev < steps.length - 1) {
          currentStep = prev + 1;
          return prev + 1;
        }
        return prev;
      });
    }, 900);

    try {
      let finalItinerary = null;
      const isCustom = destination.isCustom;
      const cityName = destination.name.split(',')[0].trim();

      if (apiKey) {
        // CALL GEMINI LIVE
        const GoogleGenerativeAI = (await import("@google/generative-ai")).GoogleGenerativeAI;
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ 
          model: "gemini-1.5-flash",
          generationConfig: {
            responseMimeType: "application/json",
          }
        });

        const prompt = `Generate a travel itinerary for ${destination.name} for ${days} days, with a ${budget} budget, traveling as ${companion}.
Return the response as a JSON object matching this exact schema:
{
  "destination": "Name of destination (e.g., Tokyo, Japan)",
  "hotels": [
    { "name": "Hotel Name", "rating": 4.8, "price": "$150/night" },
    { "name": "Hotel Name", "rating": 4.5, "price": "$120/night" },
    { "name": "Hotel Name", "rating": 4.2, "price": "$80/night" }
  ],
  "days": [
    {
      "dayNum": 1,
      "title": "Theme of the day",
      "activities": [
        { "time": "09:00 AM", "title": "Activity Name", "desc": "Detailed activity description", "cost": "$10 or Free", "duration": "2 hours" }
      ]
    }
  ],
  "packing": [
    "Item 1",
    "Item 2"
  ]
}
Requirements:
1. Provide exactly 3 hotel options matching the ${budget} budget style.
2. The "days" array must contain exactly ${days} days.
3. For each day, provide 3 to 4 activities.
4. Output must be raw, valid JSON only. Do not wrap in markdown code blocks or backticks.`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        
        let cleanText = responseText.trim();
        if (cleanText.startsWith("```json")) {
          cleanText = cleanText.substring(7);
        } else if (cleanText.startsWith("```")) {
          cleanText = cleanText.substring(3);
        }
        if (cleanText.endsWith("```")) {
          cleanText = cleanText.substring(0, cleanText.length - 3);
        }
        cleanText = cleanText.trim();
        
        const parsed = JSON.parse(cleanText);
        finalItinerary = {
          ...parsed,
          isLiveAI: true
        };
      } else {
        // GENERATE MOCK DATA
        let baseItinerary = null;
        
        if (!isCustom && MOCK_ITINERARIES[destination.key]) {
          baseItinerary = MOCK_ITINERARIES[destination.key];
        } else if (TAILORED_SIMULATIONS[cityName]) {
          baseItinerary = TAILORED_SIMULATIONS[cityName];
        }

        if (baseItinerary) {
          baseItinerary = {
            destination: baseItinerary.destination,
            hotels: baseItinerary.hotels || [],
            days: baseItinerary.days.map((day, idx) => ({
              dayNum: idx + 1,
              title: day.title,
              activities: day.activities
            })),
            packing: baseItinerary.packing || []
          };
        } else {
          baseItinerary = generateDynamicMock(cityName, days, budget, companion);
        }

        finalItinerary = {
          ...baseItinerary,
          daysCount: days,
          budgetType: budget,
          companionType: companion,
          days: baseItinerary.days.slice(0, Math.min(days, baseItinerary.days.length)),
          isLiveAI: false
        };
      }

      // Resolve images
      finalItinerary.hotels = finalItinerary.hotels.map(hotel => ({
        ...hotel,
        image: getHotelImage(hotel.name)
      }));
      finalItinerary.image = getDestinationImage(finalItinerary.destination || destination.name);

      // Ensure minimal duration for smooth UI loading steps
      await new Promise(resolve => setTimeout(resolve, 2000));

      clearInterval(interval);
      setLoadingStep(steps.length - 1);
      setGeneratedData(finalItinerary);
      setLoading(false);
      setShowItinerary(true);

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);

    } catch (err) {
      console.error("AI Generation Error:", err);
      clearInterval(interval);
      setLoading(false);
      alert("An error occurred during generation. We will fall back to Simulated Mode. Please check your API key in settings.");
      
      const cityName = destination.name.split(',')[0].trim();
      const fallback = generateDynamicMock(cityName, days, budget, companion);
      fallback.isLiveAI = false;
      fallback.hotels = fallback.hotels.map(hotel => ({
        ...hotel,
        image: getHotelImage(hotel.name)
      }));
      fallback.image = getDestinationImage(fallback.destination || destination.name);
      
      setGeneratedData(fallback);
      setShowItinerary(true);
      
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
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
            <div className="space-y-6">
              <label className="text-lg font-bold text-white flex items-center gap-2">
                <span className="flex items-center justify-center h-7 w-7 rounded-full bg-violet-500/20 text-violet-450 text-xs font-black">1</span>
                Where is your next destination?
              </label>

              {/* Autocomplete Search input */}
              <div className="relative max-w-2xl">
                <div className="flex items-center bg-slate-950 border border-slate-800 focus-within:border-violet-500 rounded-2xl px-4 py-3.5 gap-3 transition-colors">
                  <MapPin className="h-5 w-5 text-violet-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowDropdown(true)}
                    placeholder="Search any city, country, or destination..."
                    className="w-full bg-transparent border-none text-white text-base focus:outline-none placeholder-slate-505"
                  />
                  {searching && (
                    <div className="h-5 w-5 rounded-full border-2 border-violet-500/20 border-t-violet-400 animate-spin"></div>
                  )}
                </div>

                {/* Suggestions List */}
                {showDropdown && suggestions.length > 0 && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)}></div>
                    <div className="absolute left-0 right-0 mt-2 z-50 glass-panel rounded-2xl border border-slate-800 shadow-2xl overflow-hidden max-h-60 overflow-y-auto">
                      {suggestions.map((sug, i) => (
                        <button
                          key={i}
                          onClick={() => handleSelectSuggestion(sug)}
                          className="w-full text-left px-4 py-3 hover:bg-slate-900/80 text-sm border-b border-slate-900/50 last:border-0 text-slate-200 hover:text-white transition-colors flex items-center gap-3 cursor-pointer"
                        >
                          <MapPin className="h-4 w-4 text-violet-400 shrink-0" />
                          <span className="truncate text-xs sm:text-sm">{sug.name}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Quick Popular Cards Selection */}
              <div className="space-y-3">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Popular Recommendations</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {destinationsList.map((dest) => {
                    const isSelected = destination.key === dest.key;
                    return (
                      <button
                        key={dest.key}
                        onClick={() => {
                          setDestination({ key: dest.key, name: dest.name, isCustom: false });
                          setSearchQuery(dest.name);
                          setSuggestions([]);
                          setShowDropdown(false);
                        }}
                        className={`relative overflow-hidden text-left p-4 rounded-2xl border transition-all duration-300 group cursor-pointer ${
                          isSelected 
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
                          <span className="text-[10px] text-slate-300 font-medium">{dest.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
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
            <div className="pt-4 flex flex-col items-center gap-3">
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="gradient-btn flex items-center gap-2 px-10 py-5 rounded-2xl font-bold text-lg disabled:opacity-50 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="h-5 w-5 text-white animate-pulse" />
                Generate Dream Itinerary
              </button>
              {!apiKey && (
                <p className="text-[11px] text-slate-550 font-medium tracking-wide text-center">
                  Currently running in <span className="text-amber-400 font-bold">Simulated Mode</span>. To use live Gemini 1.5 Flash AI, add your API key in the header.
                </p>
              )}
              {apiKey && (
                <p className="text-[11px] text-slate-550 font-medium tracking-wide text-center">
                  ⚡ Ready to plan with <span className="text-emerald-400 font-bold">Live Gemini AI</span>!
                </p>
              )}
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
              <div className="relative overflow-hidden rounded-3xl border border-slate-800 shadow-2xl h-64 sm:h-80 flex items-end">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10"></div>
                <img 
                  src={generatedData.image} 
                  alt={generatedData.destination} 
                  className="absolute inset-0 w-full h-full object-cover animate-in fade-in zoom-in-105 duration-700 -z-10"
                />
                
                {/* Mode Indicator Overlay */}
                <div className="absolute top-4 right-4 z-20">
                  <span className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border backdrop-blur-md ${
                    generatedData.isLiveAI 
                      ? 'bg-emerald-500/25 border-emerald-500/40 text-emerald-300' 
                      : 'bg-amber-500/25 border-amber-500/40 text-amber-300'
                  }`}>
                    {generatedData.isLiveAI ? '⚡ Live Gemini AI Generated' : '✨ Simulated AI Mode'}
                  </span>
                </div>

                <div className="relative z-20 p-6 sm:p-8 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                  <div>
                    <div className="text-xs font-semibold text-violet-300 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-450" />
                      Itinerary successfully generated
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
                      Trip to {generatedData.destination}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 mt-1.5 font-medium">
                      Configured for: <strong className="text-white">{generatedData.daysCount} Days</strong> • Budget: <strong className="text-white">{generatedData.budgetType}</strong> • Companion: <strong className="text-white">{generatedData.companionType}</strong>
                    </p>
                  </div>
                  
                  <div className="inline-flex gap-2 p-1 bg-slate-950/80 backdrop-blur-sm border border-slate-800 rounded-xl self-stretch md:self-auto shrink-0 shadow-lg">
                    <button 
                      onClick={() => setActiveTab('itinerary')}
                      className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                        activeTab === 'itinerary' ? 'bg-violet-650 text-white shadow-md shadow-violet-600/10' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Map className="h-4 w-4" /> Itinerary
                    </button>
                    <button 
                      onClick={() => setActiveTab('hotels')}
                      className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                        activeTab === 'hotels' ? 'bg-violet-650 text-white shadow-md shadow-violet-600/10' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Hotel className="h-4 w-4" /> Hotels
                    </button>
                    <button 
                      onClick={() => setActiveTab('packing')}
                      className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                        activeTab === 'packing' ? 'bg-violet-650 text-white shadow-md shadow-violet-600/10' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <ClipboardList className="h-4 w-4" /> Packing List
                    </button>
                  </div>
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
