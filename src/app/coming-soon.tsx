"use client";

export default function ComingSoon() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f23] relative overflow-hidden">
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
          即将来到中国大陆
        </h2>
        <p className="text-lg md:text-xl text-gray-400 mb-10">
          Coming Soon to Mainland China
        </p>

        {/* Button */}
        <div className="inline-block px-10 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-[#1a1a2e] font-bold text-sm md:text-base uppercase tracking-[3px] rounded-full shadow-lg shadow-orange-500/40 animate-pulse">
          敬请期待
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center text-gray-500 text-[10px] md:text-xs px-4 leading-relaxed">
        <p className="mb-4">
          Pokémon GO is playable in English, French, German, Italian, Russian, Japanese, Spanish, Traditional Chinese, Korean, Thai, Brazillian Portuguese, Turkish, and Indonesian.
        </p>
        <p className="mb-2">
          ©2026 Niantic, Inc. ©2026 Pokémon. ©1995–2026 Nintendo / Creatures Inc. / GAME FREAK inc. Pokémon and Pokémon character names are trademarks of Nintendo. Apple and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries.
        </p>
        <p className="mb-4">
          App Store is a service mark of Apple Inc. Android, Google Play and the Google Play logo are trademarks of Google LLC. During gameplay, please be aware of your surroundings and play safely.
        </p>
        {/* 备案信息 */}
        <div className="pt-4 border-t border-gray-700/50 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
          <a
            href="https://beian.mps.gov.cn/#/query/webSearch?code=33011002018856"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-gray-400 hover:text-yellow-400 transition-colors"
          >
            <img
              src="https://pub-3a7bf207494a434e85542f309f1be09d.r2.dev/icons/%E5%A4%87%E6%A1%88%E5%9B%BE%E6%A0%87.png"
              alt="公安备案图标"
              className="w-4 h-4"
            />
            浙公网安备33011002018856号
          </a>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-yellow-400 transition-colors"
          >
            浙ICP备2026000882号-1
          </a>
        </div>
      </footer>
    </main>
  );
}
