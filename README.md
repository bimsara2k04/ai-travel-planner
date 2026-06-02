# 🌐 AI Travel Planner: Smart Full-Stack Trip Planning Application

[![React](https://img.shields.io/badge/React-19.x-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Gemini AI](https://img.shields.io/badge/Gemini%20AI-Flash%201.5-gradient?style=for-the-badge&logo=google-gemini&logoColor=white)](https://deepmind.google/technologies/gemini/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-orange?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646cff?style=for-the-badge&logo=vite)](https://vite.dev/)

Welcome to the **AI Travel Planner** — a modern, state-of-the-art full-stack web application that takes the hassle out of vacation planning. Powered by Google's Gemini AI and backed by Firebase, this application curates custom day-by-day itineraries, hotel recommendations, and packing lists based on your preferences, budget, and travel companions.

Designed with an ultra-premium, interactive glassmorphic UI, smooth micro-animations, and a sleek dark/light theme, this project serves as a perfect showcase of combining modern AI APIs with a robust full-stack React architecture.

---

## 🌟 Key Features

*   **🤖 AI-Powered Itineraries:** Instantly generate complete day-by-day travel plans, including recommended times to visit, activity descriptions, ticket pricing, and travel times.
*   **🏨 Curated Hotel Recommendations:** Get budget-matched hotel options with name, address, price, image placeholders, and ratings.
*   **👤 Firebase Authentication:** Seamless Google Sign-In keeps user accounts secure and personalized.
*   **💾 Firestore Saved Trips Database:** View and manage your history of generated trips on your personal **My Trips** dashboard.
*   **🎨 Premium Glassmorphic Design:** Tailored color palette, subtle gradients, and micro-interactions built with Tailwind CSS.
*   **📱 Responsive & Fluid Layouts:** Optimized for everything from mobile phones to high-resolution desktop monitors.

---

## 🛠️ Tech Stack & Architecture

```mermaid
graph TD
    Client[React + Tailwind CSS Frontend] <-->|Authentication| FBAuth[Firebase Authentication]
    Client <-->|Save & Retrieve Trips| FStore[Firebase Firestore Database]
    Client -->|Generate Request| GeminiAPI[Google Gemini Developer API]
    GeminiAPI -->|Structured JSON Itinerary| Client
```

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | **React 19 (Vite)** | Superfast HMR and optimized asset bundling. |
| **Styling Engine** | **Tailwind CSS** | Custom HSL-tailored utilities, gradients, and layouts. |
| **Generative AI** | **Gemini 1.5 Flash** | Advanced LLM for generating rich, structured travel recommendations. |
| **Authentication** | **Firebase Auth** | Quick and secure authentication using Google Auth provider. |
| **Database** | **Cloud Firestore** | NoSQL real-time document storage for user configurations and generated plans. |

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### 📋 Prerequisites

Ensure you have the following installed on your system:
*   [Node.js](https://nodejs.org/) (v18.x or higher)
*   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
*   A Google AI Studio account (to obtain your free Gemini API Key)
*   A Firebase project (to configure authentication and firestore)

---

### 📦 Installation

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/yourusername/ai-travel-planner.git
    cd ai-travel-planner
    ```

2.  **Install Project Dependencies:**
    ```bash
    npm install
    ```

3.  **Install Tailwind CSS & Essential Packages:**
    *(If not already configured, run the following to install Tailwind CSS, React Router, Lucide Icons, and the Google AI/Firebase SDKs)*
    ```bash
    npm install -D tailwindcss postcss autoprefixer
    npx tailwindcss init -p
    npm install @google/generative-ai firebase react-router-dom lucide-react
    ```

---

### 🔑 Environment Variables Setup

Create a `.env.local` file in the root of your project directory and add your secret API keys and configurations:

```env
# Google Gemini API Configuration
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

> [!WARNING]
> Never commit your `.env.local` or `.env` files to public GitHub repositories! Make sure `.env.local` is added to your `.gitignore`.

---

### 💻 Running the Application

Start the Vite development server locally:

```bash
npm run dev
```

The application will start running at `http://localhost:5173`. Open this URL in your browser to explore the app!

---

## 📂 Project Structure

```text
ai-travel-planner/
├── public/                 # Static assets
├── src/
│   ├── assets/             # Images, SVGs, and brand files
│   ├── components/         # Reusable UI components (Navbar, Footer, Hero)
│   ├── context/            # Global state context (Auth, Theme)
│   ├── configs/            # Firebase SDK setup and Gemini AI client configs
│   ├── pages/              # Page routes (Home, CreateTrip, MyTrips, ViewTrip)
│   ├── App.jsx             # Main Router layout
│   ├── index.css           # Global Tailwind directives & custom CSS variables
│   └── main.jsx            # Application entrypoint
├── .env.local              # Local environment secrets (ignored by git)
├── tailwind.config.js      # Tailwind customization file
├── vite.config.js          # Vite server and bundle configuration
└── package.json            # Node.js dependencies and scripts
```

---

## 🎨 Styling & Design Aesthetics

The application follows strict guidelines to ensure a premium feel:
*   **Tailored Color Scheme:** Clean dark/light mode integration with custom CSS variables (`--bg`, `--accent`, `--border`).
*   **Dynamic Visuals:** Subtle hover transitions (`transition-all duration-300`), glassmorphic cards (`bg-white/10 backdrop-blur-md`), and interactive form inputs.
*   **Premium Typography:** Elegant system-ui fonts tailored for maximum legibility.
*   **No Placeholders:** Real-time feedback, interactive loading indicators, and dynamic icons using `lucide-react`.

---

## 🤝 Contributing

Contributions are welcome! If you have suggestions for improvements or new features:
1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
