"use client";

export default function NewsSection() {
  const news = [
    {
      date: "January 4, 2026",
      title: "New Year Event Coming Soon!",
      description: "Celebrate the new year with special Pokémon encounters and bonuses.",
      gradient: "from-yellow-400 to-red-400",
    },
    {
      date: "January 2, 2026",
      title: "Community Day Announcement",
      description: "Join Trainers around the world for the first Community Day of 2026!",
      gradient: "from-sky-400 to-blue-600",
    },
    {
      date: "December 28, 2025",
      title: "Winter Wonderland Event",
      description: "Ice-type Pokémon are appearing more frequently in the wild!",
      gradient: "from-green-300 to-green-600",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-black text-[#1a1a2e]">Latest News</h2>
          <a
            href="#"
            className="text-blue-600 font-semibold hover:text-blue-800 transition-colors flex items-center gap-1"
          >
            View All News
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <article
              key={item.title}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-3 hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className={`h-44 bg-gradient-to-br ${item.gradient}`} />
              <div className="p-6">
                <span className="text-xs text-gray-500 uppercase tracking-wider">
                  {item.date}
                </span>
                <h3 className="text-lg font-bold text-[#1a1a2e] mt-2 mb-3 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
