"use client";

import { useState } from "react";

export default function TeamRocket() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const characters = [
    {
      name: "Arlo",
      role: "Team GO Rocket Leader",
      gradient: "from-red-500 to-red-900",
    },
    {
      name: "Cliff",
      role: "Team GO Rocket Leader",
      gradient: "from-blue-500 to-blue-900",
    },
    {
      name: "Sierra",
      role: "Team GO Rocket Leader",
      gradient: "from-purple-500 to-purple-900",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % characters.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + characters.length) % characters.length);
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-[#1a1a2e] via-[#2d1f3d] to-[#1a1a2e] text-white">
      {/* Background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/5 w-96 h-96 bg-purple-800/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/5 w-96 h-96 bg-purple-800/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl lg:text-4xl font-black mb-12 drop-shadow-[0_0_20px_rgba(128,0,128,0.5)]">
          Team GO Rocket has invaded the world of Pokémon GO!
        </h2>

        {/* Carousel */}
        <div className="flex items-center justify-center gap-4 lg:gap-8 mb-8">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center text-white hover:bg-white/20 hover:border-yellow-400 hover:text-yellow-400 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="relative overflow-hidden w-72">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {characters.map((char) => (
                <div key={char.name} className="min-w-full flex flex-col items-center p-6">
                  <div
                    className={`w-48 h-48 rounded-full bg-gradient-to-br ${char.gradient} border-4 border-purple-700 shadow-[0_0_30px_rgba(139,0,139,0.5)] mb-6`}
                  />
                  <h3 className="text-2xl font-bold text-yellow-400 mb-2">{char.name}</h3>
                  <p className="text-gray-400">{char.role}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center text-white hover:bg-white/20 hover:border-yellow-400 hover:text-yellow-400 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3">
          {characters.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index ? "bg-yellow-400 scale-125" : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
