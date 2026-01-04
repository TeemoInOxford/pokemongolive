"use client";

export default function ItemsSection() {
  const items = [
    {
      name: "Poké Ball",
      gradient: "from-red-500 via-red-500 to-white",
      innerStyle: "relative before:absolute before:inset-x-0 before:top-1/2 before:-translate-y-1/2 before:h-3 before:bg-gray-800 after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-6 after:h-6 after:bg-white after:rounded-full after:border-4 after:border-gray-800",
    },
    {
      name: "10K Egg",
      gradient: "from-purple-400 via-purple-600 to-purple-400",
      innerStyle: "rounded-[50%_50%_50%_50%/60%_60%_40%_40%]",
    },
    {
      name: "Nanab Berry",
      gradient: "from-pink-300 to-pink-500",
      innerStyle: "rounded-[40%_40%_50%_50%]",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-green-100 to-green-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Items Grid */}
          <div className="flex-1 flex flex-wrap justify-center gap-6">
            {items.map((item) => (
              <div
                key={item.name}
                className="bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:-translate-y-3 transition-transform cursor-pointer"
              >
                <div
                  className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-b ${item.gradient} overflow-hidden ${item.innerStyle}`}
                />
                <p className="text-center font-semibold text-gray-700">{item.name}</p>
              </div>
            ))}
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-black text-[#1a1a2e] mb-6 drop-shadow-sm">
              Items for Your Adventure
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Spinning Photo Discs at PokéStops and Gyms yields rewards including Poké Balls, Berries, Evolution items, and more!
            </p>
            <a
              href="#"
              className="inline-block px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-[#1a1a2e] font-bold text-sm uppercase tracking-wider rounded-full shadow-lg shadow-orange-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/50 transition-all"
            >
              Explore Items
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
