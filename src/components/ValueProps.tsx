import React from "react";
import { motion } from "framer-motion";
import { Award, Users, MapPin, Target } from "lucide-react";

const ValueProps: React.FC = () => {
  const props = [
    {
      title: "Proven Legacy",
      desc: "Shaping bright futures and delivering top ranks since 2004.",
      icon: <Award className="text-electric-amber" size={28} />,
    },
    {
      title: "Expert Faculty",
      desc: "Learn from highly experienced educators who simplify complex concepts.",
      icon: <Users className="text-electric-amber" size={28} />,
    },
    {
      title: "Local Presence",
      desc: "Bhiwandi & Mumbai presence. Local, accessible, and high-quality coaching.",
      icon: <MapPin className="text-electric-amber" size={28} />,
    },
    {
      title: "Personalized Attention",
      desc: "Small batch sizes to ensure no student is left behind.",
      icon: <Target className="text-electric-amber" size={28} />,
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-deep-trust-blue mb-16"
        >
          Why 20+ Years of Parents & Students <br /> Trust Get Grades
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {props.map((prop, idx) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6, scale: 1.02, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05)" }}
              className="group p-8 bg-white rounded-3xl border border-slate-200/60 text-left transition-all hover:border-indigo-100"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-indigo-50 transition-colors">
                {prop.icon}
              </div>
              <h3 className="text-xl font-bold text-deep-trust-blue mb-4">{prop.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {prop.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
