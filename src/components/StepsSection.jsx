import React from "react";
import {
  Search,
  FileText,
  CheckCircle2,
  Wallet,
  FileCheck,
  PlaneTakeoff,
} from "lucide-react";

const StepsSection = () => {
  const steps = [
    {
      id: 1,
      title: "Choose Your Course & College",
      desc: "Explore accredited programs and top colleges across India that match your academic goals.",
      icon: <Search className="w-8 h-8" />,
      color: "text-blue-400",
      hoverBorder: "hover:border-blue-500",
      ring: "bg-blue-500/10 border-blue-500/30",
    },
    {
      id: 2,
      title: "Submit Application Documents",
      desc: "Upload transcripts, passport details, and required documents with our guided support.",
      icon: <FileText className="w-8 h-8" />,
      color: "text-amber-400",
      hoverBorder: "hover:border-amber-500",
      ring: "bg-amber-500/10 border-amber-500/30",
    },
    {
      id: 3,
      title: "Receive Admission Letter",
      desc: "Once your profile is evaluated, you will receive the official offer letter from the institution.",
      icon: <CheckCircle2 className="w-8 h-8" />,
      color: "text-green-400",
      hoverBorder: "hover:border-green-500",
      ring: "bg-green-500/10 border-green-500/30",
    },
    {
      id: 4,
      title: "Pay Registration / Tuition Fee",
      desc: "Confirm your admission by securely paying your registration or academic fee.",
      icon: <Wallet className="w-8 h-8" />,
      color: "text-purple-400",
      hoverBorder: "hover:border-purple-500",
      ring: "bg-purple-500/10 border-purple-500/30",
    },
    {
      id: 5,
      title: "Apply for Student Visa",
      desc: "Use your admission letter to apply for the Indian student visa with full documentation support.",
      icon: <FileCheck className="w-8 h-8" />,
      color: "text-cyan-400",
      hoverBorder: "hover:border-cyan-500",
      ring: "bg-cyan-500/10 border-cyan-500/30",
    },
    {
      id: 6,
      title: "Travel to India & Begin Your Journey",
      desc: "Fly to India, participate in college orientation, and start your academic journey.",
      icon: <PlaneTakeoff className="w-8 h-8" />,
      color: "text-red-400",
      hoverBorder: "hover:border-red-500",
      ring: "bg-red-500/10 border-red-500/30",
    },
  ];

  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-white text-center">
          Steps to Study in India
        </h2>
        <p className="text-slate-400 text-center mt-3 max-w-2xl mx-auto text-lg">
          A clear and guided pathway designed for international students.
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`
                bg-slate-900
                rounded-2xl p-8 border border-slate-800
                shadow-[0_0_25px_-5px_rgba(0,0,0,0.4)]
                transition-all duration-300
                hover:shadow-xl
                ${step.hoverBorder}
              `}
            >
              {/* ICON */}
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center border ${step.ring} mb-6 ${step.color}`}
              >
                {step.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-bold text-white">{step.title}</h3>

              {/* DESCRIPTION */}
              <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                {step.desc}
              </p>

              {/* STEP NUMBER */}
              <p className="mt-5 text-xs font-semibold text-slate-500">
                Step {step.id}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default StepsSection;
