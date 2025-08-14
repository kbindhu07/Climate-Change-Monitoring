import { WeatherWidget } from '@daniel-szulc/react-weather-widget';
import React, { useState } from 'react';
import Layout from '@/pages/Layout';
import Hero from '@/pages/Hero';
import Features from '@/pages/Features';
import About from '@/pages/About';

const Index: React.FC = () => {
  const [showWidget, setShowWidget] = useState(false);

  return (
    <Layout>
      <Hero />

      {/* Floating Button at Top-Right */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setShowWidget(true)}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md shadow-md border border-white/10 transition-all flex items-center justify-center"
          title="Show Weather"
        >
          🌦
        </button>
      </div>

      {/* Centered Weather Widget Popup */}
      {showWidget && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-40">
          <div className="relative bg-white/10 backdrop-blur-lg p-6 rounded-2xl w-[320px] h-auto flex flex-col items-center justify-center border border-white/10">
            {/* Close Button */}
            <button
              onClick={() => setShowWidget(false)}
              className="absolute top-2 right-2 p-1 rounded-full bg-white/20 hover:bg-white/30 transition flex items-center justify-center"
              title="Close"
            >
              ❌
            </button>

            {/* Weather Widget */}
            <div className="w-full">
              <WeatherWidget
                autoLocate="gps"
                provider="openWeather"
                apiKey="f84508308f2a564005caeb91d87b79a4"
                tempUnit="C"
                windSpeedUnit="mps"
                lang="en"
              />
            </div>
          </div>
        </div>
      )}

      <Features />
      <About />
    </Layout>
  );
};

export default Index;