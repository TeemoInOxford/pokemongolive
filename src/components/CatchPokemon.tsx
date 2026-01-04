"use client";

export default function CatchPokemon() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-sky-300 to-green-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-black text-[#1a1a2e] mb-6 drop-shadow-sm">
              Find your buddy!
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Catching Pokémon is one way to collect them! You can also collect them by hatching Eggs and trading with other Trainers.
            </p>
            <a
              href="#"
              className="inline-block px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-[#1a1a2e] font-bold text-sm uppercase tracking-wider rounded-full shadow-lg shadow-orange-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/50 transition-all"
            >
              Learn More
            </a>
          </div>

          {/* Pikachu Illustration */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-64 h-64 lg:w-80 lg:h-80 animate-[bounce_2s_ease-in-out_infinite]">
              {/* Pikachu Body */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-xl shadow-yellow-500/50">
                {/* Eyes */}
                <div className="absolute top-[30%] left-[25%] w-[15%] h-[18%] bg-black rounded-full">
                  <div className="absolute top-[20%] left-[30%] w-[35%] h-[35%] bg-white rounded-full" />
                </div>
                <div className="absolute top-[30%] right-[25%] w-[15%] h-[18%] bg-black rounded-full">
                  <div className="absolute top-[20%] left-[30%] w-[35%] h-[35%] bg-white rounded-full" />
                </div>
                {/* Cheeks */}
                <div className="absolute top-[45%] left-[10%] w-[18%] h-[12%] bg-red-400 rounded-full opacity-80" />
                <div className="absolute top-[45%] right-[10%] w-[18%] h-[12%] bg-red-400 rounded-full opacity-80" />
                {/* Nose */}
                <div className="absolute top-[42%] left-1/2 -translate-x-1/2 w-[5%] h-[5%] bg-black rounded-full" />
                {/* Mouth */}
                <div className="absolute top-[50%] left-1/2 -translate-x-1/2 w-[25%] h-[3%] border-b-4 border-black rounded-full" />
              </div>
              {/* Ears */}
              <div className="absolute -top-8 left-4 w-8 h-20 bg-gradient-to-t from-yellow-400 to-black rounded-t-full rotate-[-30deg] origin-bottom" />
              <div className="absolute -top-8 right-4 w-8 h-20 bg-gradient-to-t from-yellow-400 to-black rounded-t-full rotate-[30deg] origin-bottom" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
