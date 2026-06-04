import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const SocialProof: React.FC = () => {
  const students = [
    {
      name: "Rahul Sharma",
      achievement: "NEET Score: 685/720",
      subtext: "Admitted to GMC Mumbai",
      quote: "The personalized attention and continuous doubt-solving sessions at Get Grades completely changed my preparation strategy."
    },
    {
      name: "Priya Patil",
      achievement: "JEE Main: 99.4 Percentile",
      subtext: "Qualified for JEE Advanced",
      quote: "The faculty simplifies tough Physics concepts so easily. The mock tests exactly matched the actual exam pattern!"
    },
    {
      name: "Amit Mishra",
      achievement: "MHT-CET: 99.8%ile (PCM)",
      subtext: "Targeting Top Engineering Colleges",
      quote: "Balancing board exams and CET was stressful, but the structured micro-schedule here kept me on track every day."
    },
    {
      name: "Sneha Khan",
      achievement: "Foundation Topper",
      subtext: "10th Boards: 96.4%",
      quote: "Starting early in the 9th standard gave me an incredible conceptual foundation for future NEET preparation."
    }
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="success" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-deep-trust-blue rounded-[3rem] pt-20 pb-12 overflow-hidden shadow-3xl"
        >
          {/* Decorative background glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 z-0" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-electric-amber/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 z-0" />

          <div className="relative z-10 text-center px-6 md:px-12 mb-20">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl mb-8 border border-white/20"
            >
              <InstagramIcon className="text-white w-8 h-8" />
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white">
              See Our Success in Action!
            </h2>
            <p className="text-lg md:text-xl text-indigo-100/80 max-w-2xl mx-auto mb-12 leading-relaxed">
              Stay updated with daily batch activities, student achievements, 
              and expert tips from our faculty. Join our community of high-achievers.
            </p>

            <motion.a
              href="https://instagram.com/getgrades_"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-deep-trust-blue font-extrabold rounded-2xl shadow-xl transition-all hover:bg-slate-50"
            >
              Follow @getgrades_
              <ArrowUpRight size={20} />
            </motion.a>
          </div>

          {/* Interactive Success Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 md:px-12 pb-12 relative z-10"
          >
            {students.map((student, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -8, backgroundColor: "rgba(255, 255, 255, 0.1)", borderColor: "rgba(255, 255, 255, 0.2)" }}
                className="group p-6 bg-white/5 border border-white/10 backdrop-blur-sm rounded-[2rem] text-left transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-5">
                   <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 border border-white/10 flex items-center justify-center shrink-0 shadow-inner">
                      <span className="text-white/40 text-xs font-bold">{student.name[0]}</span>
                   </div>
                   <div>
                      <h3 className="text-white font-medium text-lg leading-tight">{student.name}</h3>
                      <p className="text-indigo-300/60 text-[10px] font-bold uppercase tracking-widest mt-1">{student.subtext}</p>
                   </div>
                </div>

                <div className="bg-emerald-500/10 text-emerald-400 text-xs px-3 py-1.5 rounded-full w-max mb-4 font-bold font-mono border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                   {student.achievement}
                </div>

                <div className="relative">
                   <Quote className="absolute -top-1 -left-1 text-white/5 w-8 h-8 -z-10" />
                   <p className="text-slate-300 text-sm italic line-clamp-4 leading-relaxed relative z-10">
                     "{student.quote}"
                   </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProof;
