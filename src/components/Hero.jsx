import React from "react";
import { Button } from "./ui/button";
import { Search, Building2, GraduationCap } from "lucide-react";
import HeroImg from "../assets/hero.png";
import CountUp from "react-countup";

const Hero = () => {
  return (
    <section className="pt-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-gray-100 leading-tight">
            Study in India with Confidence
            <span className="block text-amber-400 mt-2">
              Expert Guidance for 1400+ Colleges
            </span>
          </h1>

          <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto md:mx-0">
            Personalized counseling, verified colleges, and complete admission
            support — all in one trusted platform.
          </p>

          {/* MODERN SEARCH BAR */}
          <div className="relative max-w-xl mx-auto md:mx-0">
            <input
              type="text"
              placeholder="Search colleges, courses, locations..."
              className="
      w-full h-14
      pl-5 pr-24
      rounded-2xl
      bg-white/10 backdrop-blur-lg
      border border-white/20
      text-gray-100 placeholder-gray-400
      focus:outline-none focus:ring-2 focus:ring-blue-500
    "
            />

            <Button
              className="
      absolute top-1 right-1
      h-12
      px-6
      rounded-xl
      bg-blue-600 hover:bg-blue-500
      text-white
      flex items-center justify-center gap-2
      transition-all duration-200
    "
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
            </Button>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col items-center gap-8">
          {/* IMAGE */}
          <div className="relative">
  <img
    src={HeroImg}
    alt="Hero"
    className="
      w-[240px] sm:w-[320px] md:w-[420px]
      object-contain
      relative z-10
      [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]
      [-webkit-mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]
    "
  />
</div>


          {/* BADGES — BELOW IMAGE (NO OVERLAP) */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* BADGE 1 */}
            <div
              className="
              flex items-center gap-3
              bg-white/10 backdrop-blur-lg
              border border-white/20
              px-5 py-4 rounded-2xl
              shadow-lg
            "
            >
              <div className="p-2 rounded-full bg-blue-600 text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  <CountUp end={350} />+
                </h3>
                <p className="text-sm text-gray-300">Partnered Colleges</p>
              </div>
            </div>

            {/* BADGE 2 */}
            <div
              className="
              flex items-center gap-3
              bg-white/10 backdrop-blur-lg
              border border-white/20
              px-5 py-4 rounded-2xl
              shadow-lg
            "
            >
              <div className="p-2 rounded-full bg-emerald-600 text-white">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  <CountUp end={1200} />+
                </h3>
                <p className="text-sm text-gray-300">Students Guided</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
