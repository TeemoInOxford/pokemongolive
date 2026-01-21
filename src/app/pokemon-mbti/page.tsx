"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function PokemonMBTI() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f23] relative overflow-hidden pt-20">
        {/* Animated particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full bg-yellow-400/60 animate-pulse"
              style={{
                left: `${10 + i * 10}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i % 3}s`,
                top: `${20 + (i * 7) % 60}%`,
              }}
            />
          ))}
        </div>

        <div className="text-center px-6 relative z-10">
          {/* Logo */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-yellow-400 via-orange-500 to-red-400 bg-clip-text text-transparent mb-12 drop-shadow-[0_0_30px_rgba(255,215,0,0.3)] animate-pulse">
            Pokémon GO
          </h1>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            你的宝可梦MBTI
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mb-10">
            Coming Soon
          </p>

          {/* Button */}
          <div className="inline-block px-10 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-[#1a1a2e] font-bold text-sm md:text-base uppercase tracking-[3px] rounded-full shadow-lg shadow-orange-500/40 animate-pulse mb-8">
            敬请期待
          </div>

          {/* Back to Home Button */}
          <div className="mt-8">
            <Link
              href="/"
              className="inline-block text-yellow-400 hover:text-yellow-300 transition-colors text-lg"
            >
              ← 返回首页
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
