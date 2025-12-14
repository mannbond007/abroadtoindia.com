import React from "react";
import { Button } from "./ui/button";
import {
  Search,
  User2,
  BookOpen,
  Building2,
  GraduationCap,
} from "lucide-react";
import HeroImg from "../assets/hero.png";
import CountUp from "react-countup";

const Hero = () => {
  return (
    <div className="bg-slate-800 pt-20 min-h-[calc(100vh-80px)] flex">
      <div className="max-w-7xl mx-auto flex md:flex-row flex-col items-center gap-16 w-full">
        {/* LEFT TEXT */}
        <div className="space-y-7 px-4 md:px-0 flex-1">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-200 leading-tight">
            Study in India with Confidence <br />
            <span className="text-amber-400">
              Expert Guidance for 1400+ Colleges
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl">
            Get personalized guidance, trusted support, and expert assistance at
            every step — from choosing the right college to securing your
            admission in India.
          </p>

          {/* Search Input */}
          <div className="flex items-center h-14 w-full max-w-[650px]">
            <input
              type="text"
              placeholder="Search your college here"
              className="bg-gray-200 flex-1 text-gray-800 h-full pl-5 rounded-l-xl
              placeholder:text-gray-500 focus:outline-none"
            />

            <Button className="rounded-l-none rounded-r-xl h-full px-6 flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
              <Search className="w-4 h-4" />
              Search
            </Button>
          </div>
        </div>

        {/* RIGHT IMAGE + BADGES */}
        <div className="relative flex justify-center flex-1 h-[380px] md:h-[550px] lg:h-[650px] w-full">
          {/* IMAGE */}
          <div className="absolute bottom-0 md:-bottom-[90px] w-full flex justify-center">
            <img
              src={HeroImg}
              alt="Hero"
              className="w-[280px] md:w-[450px] lg:w-[480px] object-contain 
              drop-shadow-[0_15px_35px_rgba(30,144,255,0.45)]"
            />
          </div>

          {/* BADGE 1 — move to TOP RIGHT */}
          <div
            className="
    absolute
    top-10 right-6 md:right-12 lg:right-0
    bg-white shadow-xl px-4 py-3 rounded-xl
    flex items-center gap-3
  "
          >
            <div className="rounded-full bg-blue-500 p-2 text-white">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-900">
                <CountUp end={350} className="text-gray-700" />+
              </h1>
              <p className="text-sm leading-none font-bold text-blue-600">
                Colleges Partnered
              </p>
            </div>
          </div>

          {/* BADGE 2 — move to BOTTOM RIGHT */}
          <div
            className="
    absolute
    bottom-10 right-6 md:right-14 
    bg-white shadow-xl px-4 py-3 rounded-xl
    flex items-center gap-3
  "
          >
            <div className="rounded-full bg-green-500 p-2 text-white">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-900">
                <CountUp end={1200} className="text-gray-700" />+
              </h1>
              <p className="text-gray-500 text-sm leading-none font-bold">
                Students Guided
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
