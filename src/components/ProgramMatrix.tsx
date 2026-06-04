import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const ProgramMatrix: React.FC = () => {
  const programs = [
    {
      name: "NEET",
      focus: "Medical Entrance (MBBS/BDS)",
      eligibility: "Class 11, 12 & Droppers",
      accent: "Admissions Open",
    },
    {
      name: "JEE (Main + Adv)",
      focus: "Engineering Entrance (IIT/NIT)",
      eligibility: "Class 11, 12 & Droppers",
      accent: "Limited Seats",
    },
    {
      name: "MHT-CET",
      focus: "State Level Engineering/Pharmacy",
      eligibility: "Class 12 Students",
      accent: "Top Result Track",
    },
    {
      name: "Foundation",
      focus: "Strong Base for Future Exams",
      eligibility: "Class 8, 9, 10 Students",
      accent: "Batch Starting Soon",
    },
  ];

  return (
    <section id="programs" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-deep-trust-blue mb-4">Academic Portfolio</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Expert-led programs designed to bridge the gap between your potential and your dream college.</p>
        </div>

        <div className="space-y-6">
          {programs.map((program, idx) => (
            <motion.div
              key={program.name}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-2xl p-6 md:p-8 border border-slate-200 hover:border-indigo-600 transition-all shadow-sm hover:shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 rounded-xl bg-deep-trust-blue text-white flex items-center justify-center font-bold text-xl shrink-0">
                    {program.name[0]}
                 </div>
                 <div>
                    <h3 className="text-2xl font-bold text-deep-trust-blue mb-1">{program.name}</h3>
                    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{program.focus}</p>
                 </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
                 <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Eligibility</span>
                    <span className="text-slate-700 font-semibold">{program.eligibility}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-green-500" size={18} />
                    <span className="text-indigo-600 font-bold px-3 py-1 bg-indigo-50 rounded-full text-xs uppercase tracking-tight">
                       {program.accent}
                    </span>
                 </div>
                 <button className="px-6 py-2 border-2 border-slate-200 text-slate-600 font-bold rounded-full hover:bg-deep-trust-blue hover:text-white hover:border-deep-trust-blue transition-all">
                    View Details
                 </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramMatrix;
