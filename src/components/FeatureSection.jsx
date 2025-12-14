import React from "react";
import { Building, BookOpen, University, FileCheck } from "lucide-react";
import CountUp from "react-countup";

const FeatureSection = () => {
  return (
    <section className="bg-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-white text-center">
          Why Choose Us?
        </h2>
        <p className="text-gray-400 text-center mt-3 max-w-2xl mx-auto">
          Your trusted gateway to studying at top colleges and universities
          across India.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16">

          {/* CARD 1 */}
          <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-blue-500 transition-all duration-300">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-6">
              <Building className="w-8 h-8" />
            </div>

            <h3 className="text-4xl font-bold text-white">
              <CountUp end={350} />+
            </h3>

            <p className="text-blue-400 font-semibold text-lg mt-1">
              Partner Colleges
            </p>

            <p className="text-gray-400 text-sm mt-3">
              Collaborations with top accredited colleges across India.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-green-500 transition-all duration-300">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400 mb-6">
              <BookOpen className="w-8 h-8" />
            </div>

            <h3 className="text-4xl font-bold text-white">
              <CountUp end={1200} />+
            </h3>

            <p className="text-green-400 font-semibold text-lg mt-1">
              Courses Offered
            </p>

            <p className="text-gray-400 text-sm mt-3">
              Wide academic programs across all majors and streams.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-purple-500 transition-all duration-300">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-6">
              <University className="w-8 h-8" />
            </div>

            <h3 className="text-4xl font-bold text-white">
              <CountUp end={50} />+
            </h3>

            <p className="text-purple-400 font-semibold text-lg mt-1">
              Partner Universities
            </p>

            <p className="text-gray-400 text-sm mt-3">
              Work with India’s top globally recognized universities.
            </p>
          </div>

          {/* CARD 4 — VISA ASSISTANCE */}
          <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-cyan-500 transition-all duration-300">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-6">
              <FileCheck className="w-8 h-8" />
            </div>

            <h3 className="text-4xl font-bold text-white">
              <CountUp end={98} />%
            </h3>

            <p className="text-cyan-400 font-semibold text-lg mt-1">
              Visa Success Rate
            </p>

            <p className="text-gray-400 text-sm mt-3">
              Complete visa assistance ensuring a smooth transition to India.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
