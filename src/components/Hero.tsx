import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight, Star, TrendingUp, Users } from "lucide-react";

const Hero: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gray-50">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-100/50 -skew-x-12 translate-x-1/2 z-0" />
      <div className="absolute top-1/4 left-10 w-4 h-4 rounded-full bg-electric-amber/20 animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-[60%_40%] gap-12 items-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/50 border border-slate-300/50 mb-6">
            <Star className="text-electric-amber" size={14} fill="currentColor" />
            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">
              Top-Tier Results Since 2004
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold text-deep-trust-blue leading-[1.15] mb-6 tracking-tight">
            Your Dream Medical or <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              College
            </span>{" "}
            is Closer Than You Think.
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
            Specialized Coaching for NEET, JEE, MHT-CET & Foundation Courses. 
            Empowering student success in Bhiwandi & Mumbai since 2004.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6">
            <a href="#contact" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(245, 158, 11, 0.2)" }}
                whileTap={{ scale: 0.98 }}
                className="group w-full px-8 py-4 bg-amber-500 text-slate-950 font-bold rounded-xl shadow-2xl flex items-center justify-center gap-2 transition-all hover:bg-amber-600"
              >
                Start Your Journey
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </motion.button>
            </a>
            <a href="#programs" className="relative group w-full sm:w-auto text-center px-4 py-2 text-slate-600 font-bold hover:text-deep-trust-blue transition-colors">
              Explore Programs
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-deep-trust-blue transition-all duration-300 group-hover:w-full" />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[
                "from-blue-400 to-indigo-500",
                "from-amber-400 to-orange-500",
                "from-emerald-400 to-teal-500",
                "from-purple-400 to-pink-500"
              ].map((gradient, i) => (
                <div key={i} className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradient} border-2 border-white flex items-center justify-center shadow-sm`}>
                   <Users size={16} className="text-white/80" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium text-slate-500">
              <span className="text-deep-trust-blue font-bold">10,000+</span> Students Mentored
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          {/* Elite Background Glow */}
          <div className="bg-gradient-to-tr from-blue-400/10 to-transparent blur-3xl w-72 h-72 rounded-full absolute -z-10 top-10 right-10" />

          {/* High-Fidelity Mock Dashboard Visual */}
          <div className="relative aspect-[4/5] bg-white rounded-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] border border-slate-100 p-8 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent z-0" />
             
             <div className="relative z-10 space-y-8">
                {/* Topper Batch Tracker */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 shadow-sm">
                   <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                            <TrendingUp size={16} />
                         </div>
                         <span className="text-sm font-bold text-slate-800">Topper Batch 2026</span>
                      </div>
                      <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full uppercase">Live</span>
                   </div>
                   <div className="flex items-end gap-1.5 h-16">
                      {[40, 60, 45, 80, 55, 90, 75].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                          className={`flex-1 rounded-t-sm ${i === 5 ? 'bg-indigo-600' : 'bg-slate-200'}`}
                        />
                      ))}
                   </div>
                </div>

                {/* Performance Graph Mock */}
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                      <div className="w-24 h-2 bg-slate-100 rounded-full" />
                      <div className="w-12 h-2 bg-slate-50 rounded-full" />
                   </div>
                   <div className="w-full h-32 bg-indigo-950 rounded-2xl p-4 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(63,63,255,0.3),transparent)]" />
                      <div className="relative z-10 h-full flex flex-col justify-between">
                         <div className="flex items-center justify-between">
                            <div className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">Prep Score</div>
                            <div className="text-xl font-bold text-white">98.4</div>
                         </div>
                         <div className="w-full h-[1px] bg-white/10" />
                         <div className="flex items-center justify-between">
                            <div className="flex -space-x-1">
                               {[1, 2, 3].map(i => <div key={i} className="w-4 h-4 rounded-full border border-indigo-900 bg-slate-700" />)}
                            </div>
                            <div className="text-[10px] text-indigo-400 font-medium">Rank #1 in Mumbai</div>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="h-20 bg-slate-50 rounded-xl border border-slate-100 p-3">
                      <div className="w-8 h-1.5 bg-slate-200 rounded-full mb-2" />
                      <div className="w-12 h-4 bg-indigo-100 rounded-md" />
                   </div>
                   <div className="h-20 bg-slate-50 rounded-xl border border-slate-100 p-3">
                      <div className="w-8 h-1.5 bg-slate-200 rounded-full mb-2" />
                      <div className="w-12 h-4 bg-amber-100 rounded-md" />
                   </div>
                </div>
             </div>

             {/* Vivid Floating Badge */}
             <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-[-20px] bg-emerald-500 p-4 rounded-2xl shadow-xl shadow-emerald-500/20 flex items-center gap-3 border border-emerald-400/20"
             >
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-bold backdrop-blur-sm">
                   99%
                </div>
                <div>
                   <p className="text-[10px] text-emerald-100 uppercase font-bold tracking-wider leading-tight">Success Rate</p>
                   <p className="text-sm text-white font-bold">NEET/JEE 2025</p>
                </div>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
