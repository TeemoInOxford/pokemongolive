"use client";

export default function HeroSection() {
  return (
    <section className="pt-16 lg:pt-20 bg-gradient-to-br from-[#0f0f23] via-[#1a1a2e] to-[#16213e]">
      <div className="max-w-5xl mx-auto px-4 py-8 lg:py-16">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
          <iframe
            src="https://www.youtube.com/embed/cc1Bwp58emA?autoplay=0&rel=0"
            title="Pokémon GO Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      </div>
    </section>
  );
}
