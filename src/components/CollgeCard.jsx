import React from "react";
import {
  MapPin,
  GraduationCap,
  IndianRupee,
  BadgeCheck,
  Star,
} from "lucide-react";

const CollegeCard = ({ college }) => {
  const [visible, setVisible] = React.useState(false);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const divRef = React.useRef(null);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - bounds.left,
      y: e.clientY - bounds.top,
    });
  };

  return (
    <div className="flex justify-center">
      <div
        ref={divRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        className="
          relative
          w-full max-w-[420px]
          min-h-[540px]
          rounded-2xl p-px
          bg-green-900/50
          backdrop-blur-md
          overflow-hidden
          shadow-xl
          cursor-pointer
        "
      >
        {/* GLOW */}
        <div
          className={`pointer-events-none blur-3xl rounded-full
            bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-400
            size-60 absolute z-0 transition-opacity duration-500
            ${visible ? "opacity-100" : "opacity-0"}
          `}
          style={{
            top: position.y - 120,
            left: position.x - 120,
          }}
        />

        {/* CARD CONTENT */}
        <div className="relative z-10 bg-gray-900/80 p-6 h-full w-full rounded-[15px] flex flex-col">
          
          {/* IMAGE */}
          <img
            src={college.image}
            alt={college.name}
            className="w-full h-[170px] object-cover rounded-xl mb-4"
          />

          {/* NAME */}
          <h2 className="text-[18px] font-semibold text-white mb-2">
            {college.name}
          </h2>

          {/* LOCATION */}
          <p className="flex items-center gap-2 text-[13px] text-blue-400 mb-3">
            <MapPin className="w-4 h-4" />
            {college.location}
          </p>

          {/* DESCRIPTION */}
          <p className="text-[14px] text-slate-300 leading-relaxed line-clamp-3 mb-4">
            {college.description}
          </p>

          {/* DETAILS */}
          <div className="grid grid-cols-2 gap-3 text-[13px] text-slate-300 mb-6">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              {college.courses}
            </div>

            <div className="flex items-center gap-2">
              <IndianRupee className="w-4 h-4 text-yellow-400" />
              {college.fees}
            </div>

            <div className="flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-blue-400" />
              {college.approval}
            </div>

            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400" />
              {college.rank}
            </div>
          </div>

          {/* BUTTONS */}
          <div className="mt-auto flex gap-3">
            <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-[14px] font-semibold py-2.5 rounded-xl">
              Apply Now
            </button>

            <button className="flex-1 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[14px] font-semibold py-2.5 rounded-xl">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeCard;
