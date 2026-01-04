"use client";

import Image from "next/image";

export default function DownloadSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-[#1a1a2e] to-[#2d1f3d] text-white text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl lg:text-5xl font-black mb-3 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          Get Up and GO!
        </h2>
        <p className="text-xl lg:text-2xl text-gray-400 mb-10">Download Today</p>

        {/* Store Badges */}
        <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
          <a
            href="#"
            className="hover:scale-105 transition-transform"
          >
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/200px-Download_on_the_App_Store_Badge.svg.png"
              alt="Download on App Store"
              width={160}
              height={48}
              className="h-12 w-auto"
            />
          </a>
          <a
            href="#"
            className="hover:scale-105 transition-transform"
          >
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/200px-Google_Play_Store_badge_EN.svg.png"
              alt="Get it on Google Play"
              width={160}
              height={48}
              className="h-12 w-auto"
            />
          </a>
          <a
            href="#"
            className="h-12 bg-black px-5 rounded-lg flex flex-col justify-center items-start hover:scale-105 transition-transform"
          >
            <span className="text-[10px] text-gray-400">Available on</span>
            <span className="text-sm font-semibold">Galaxy Store</span>
          </a>
        </div>
      </div>
    </section>
  );
}
