import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer"; 

const allProjects = [
  { title: "Gaming Thumnail", image: "/images/gta thumb-1.webp" },
  { title: "Tech review", image: "/images/DRONE-review.png" },
  { title: "I Investigated Island", image: "/images/tom vs tobbey2.webp" },
  { title: "I Investigated Island", image: "/images/market collapse.webp" },
  { title: "Explainer", image: "/images/pep guardiola cups.webp" },
  { title: "Explainer", image: "/images/altman.png" },
  { title: "News", image: "/images/vison quest.webp" },
  { title: "News", image: "/images/trump-target.png" },
  { title: "Editing", image: "/images/final remake.webp" },
  { title: "Editing", image: "/images/robot employee.png" },
  { title: "Editing", image: "/images/thumbnail editing.png" },
  { title: "Editing", image: "/images/iman-documentry.png" },
  { title: "Self Growth", image: "/images/olag-remake.jpeg" },
  { title: "Unique Identity", image: "/images/golden state killer.png" },
  { title: "Unique Identity", image: "/images/millionare.webp" },
  { title: "Unique Identity", image: "/images/sample revised.webp" },
  { title: "F1", image: "/images/f1-max.png" },
  { title: "Airbnb", image: "/images/remake.jpg" },
  { title: "Case Study", image: "/images/charles.jpg" },
  { title: "FC26", image: "/images/thumb gta 2.webp" },
  { title: "FC26", image: "/images/FC26.png" },
  { title: "Space", image: "/images/black hole.png" },
  { title: "Space", image: "/images/camera.png" },
  { title: "Doomsday Secret", image: "/images/doomsday.webp" },
  { title: "Personal Growth", image: "/images/golden-product.png" },
  { title: "I Investigated Island", image: "/images/content guide thumbnail_.png" },
  { title: "Explainer", image: "/images/charles-2.png" },
  { title: "Food Review", image: "/images/hanta.webp" },
  { title: "AI comparison", image: "/images/ai-compare.webp" },
  { title: "GTA V", image: "/images/secret-island.webp" },
  { title: "AI comparison", image: "/images/course-charles.png" },
  { title: "AI comparison", image: "/images/ferncopy.webp" },
  { title: "Historical", image: "/images/Hitler-downfall-thumbnail.png" },
  { title: "Case Study", image: "/images/aesthetic.png" },
  { title: "Rewire Brain", image: "/images/brain.webp" },
  { title: "Technical Documentary", image: "/images/elon-evolution.png" },
  { title: "Lifestyle", image: "/images/Secret serum.png" },
  { title: "GTA V", image: "/images/gta-fails.webp" },
  { title: "Comparison", image: "/images/remake2.png" },
  { title: "Case Study", image: "/images/cleo-abram.png" },
  { title: "Heist", image: "/images/hiest-thumbnail.png" },
  // { title: "Hidden Feature", image: "/images/gemini.webp" },
  // { title: "Mystery", image: "/images/control.webp" },
  { title: "Space Thumbnail", image: "/images/saturn.webp" },
];

export default function AllWork() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <main className="min-h-screen bg-black text-white pt-24 pb-20 px-4 sm:px-6 md:px-12 font-onest">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Block */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-900 pb-6 mb-10 gap-6">
            <div>
              <Link
                to="/"
                className="text-xs text-orange-500 px-4 py-2 uppercase tracking-widest hover:bg-orange-500 hover:text-black transition-all duration-300 rounded-full border border-orange-500/30 mb-4 inline-block font-medium"
              >
                ← Back to Home
              </Link>
              <h1 className="text-4xl pt-1 md:text-6xl font-prata tracking-tight text-white mt-1">
                Thumbnail{" "}
                <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent font-light">
                  Archive
                </span>
              </h1>
            </div>
            <p className="text-zinc-500 max-w-sm text-sm md:text-base leading-relaxed">
              A complete collection of visual designs, high-click thumbnails,
              and digital assets engineered for creator growth.
            </p>
          </div>

          {/* Clean Floating Image Grid (No text, cards, or borders) */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 w-full">
            {allProjects.map((project, index) => (
              <div
                key={index}
                className="w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer group shadow-[0_4px_30px_rgba(0,0,0,0.8)] relative"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            ))}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}