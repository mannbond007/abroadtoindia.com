import React from "react";
import CollgeCard from "./CollgeCard";
import collegeData from "../constants/college";

const CollegeCardPage = () => {
  return (
    <section className="bg-slate-900 py-24" >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Top Colleges in India
          </h1>

          <div className="w-24 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
<p className="mt-8 max-w-4xl mx-auto text-lg text-slate-300 leading-relaxed">
  Explore India’s{" "}
  <span className="text-white font-semibold">
    most prestigious colleges
  </span>{" "}
  known for{" "}
  <span className="text-blue-400 font-medium">
    academic excellence
  </span>
  ,{" "}
  <span className="text-emerald-400 font-medium">
    world-class faculty
  </span>
  ,{" "}
  <span className="text-purple-400 font-medium">
    cutting-edge research
  </span>
  {" "}
 
    outstanding placement records.
</p>

        </div>

        {/* CARD GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {collegeData.map((college) => (
            <CollgeCard key={college.id} college={college} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default CollegeCardPage;
