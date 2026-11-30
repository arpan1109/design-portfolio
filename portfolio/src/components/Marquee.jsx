import React from "react";

export default function Marquee() {
  const row1 = [
    // "/images/doomsday.webp",
    "/images/pep guadiola cups.webp",
    "/images/cleo-abram.png",
    "/images/content guide thumbnail_.png",
    "/images/f1-max.png",
    "/images/altman.png",
    "/images/vison quest.webp",
    // "/images/gta-car.webp",
    "/images/charles.jpg",
    "/images/ferncopy.webp",
    "/images/brain.webp",
    // "/images/aesthetic.png",
    "/images/trump-target.png",
    "/images/hanta.webp",
  ];
  
  const row2 = [
    "/images/olag-remake.jpeg",
    "/images/remake.jpg",
    "/images/final remake.webp",
    "/images/golden state killer.png",
    "/images/ai-compare.webp",
    "/images/millionare.webp",
    "/images/tom vs tobey2.webp",
    // "/images/gta-car.webp",
    "/images/course-charles.png",
    "/images/online-earning.png",
    "/images/elon-evolution.png",
    "/images/hiest-thumbnail.png",
    "/images/me-thumbnail.jpg",
    
  ];
  
  const row3 = [
    "/images/vison quest.webp",
    "/images/golden-product.png",
    "/images/remake2.png",
    "/images/gta thumb 1.webp",
    "/images/gta-fails.webp",
    "/images/Hitler-downfall-thumbnail.png",
    "/images/camera.png",
    // "/images/hotel-compare.webp",
    "/images/secret-island.webp",
    // "/images/gemini.webp",
    // "/images/paisa.webp",
    "/images/market collapse.webp",
    // "/images/thumb-importance.webp",
  ];

  return (
    <section className="bg-[#030303] py-5 overflow-hidden flex flex-col gap-4 md:gap-6">
      
      {/* ================= ROW 1: MOVING LEFT ================= */}
      <div className="relative w-full flex overflow-x-hidden pointer-events-none">
        <div className="flex gap-4 md:gap-6 animate-marquee whitespace-nowrap will-change-transform">
          {row1.concat(row1).map((src, index) => (
            <div
              key={index}
              /* Cleaned up to match standard numeric scaling across all layers */
              className="w-65 sm:w-90 md:w-105 aspect-video bg-zinc-950 border border-zinc-900/60 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"
            >
              <img
                src={src}
                alt="Showcase Thumbnail"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ================= ROW 2: MOVING RIGHT (REVERSE) ================= */}
      <div className="relative w-full flex overflow-x-hidden pointer-events-none">
        <div className="flex gap-4 md:gap-6 animate-marquee-reverse whitespace-nowrap will-change-transform">
          {row2.concat(row2).map((src, index) => (
            <div
              key={index}
              className="w-65 sm:w-90 md:w-105 aspect-video bg-zinc-950 border border-zinc-900/60 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"
            >
              <img
                src={src}
                alt="Showcase Thumbnail"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ================= ROW 3: MOVING LEFT ================= */}
      <div className="relative w-full flex overflow-x-hidden pointer-events-none">
        <div className="flex gap-4 md:gap-6 animate-marquee whitespace-nowrap will-change-transform">
          {row3.concat(row3).map((src, index) => (
            <div
              key={index}
              className="w-65 sm:w-90 md:w-105 aspect-video bg-zinc-950 border border-zinc-900/60 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"
            >
              <img
                src={src}
                alt="Showcase Thumbnail"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}