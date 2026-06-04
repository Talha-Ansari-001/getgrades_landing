import React from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

const LeadCapture: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] p-8 md:p-16 border border-slate-100"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-deep-trust-blue mb-4">Secure Your Future Today</h2>
            <p className="text-slate-500">Fill out the form below and our career counsellors will get in touch with you shortly.</p>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all text-slate-700 font-medium placeholder:text-slate-300"
                />
              </div>
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Contact Number</label>
                <input
                  type="tel"
                  placeholder="+91 00000 00000"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all text-slate-700 font-medium placeholder:text-slate-300"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Interested Course</label>
                <select className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all text-slate-700 font-medium appearance-none">
                  <option>Select Course</option>
                  <option>NEET</option>
                  <option>JEE (Main + Adv)</option>
                  <option>MHT-CET</option>
                  <option>Foundation (8th-10th)</option>
                </select>
              </div>
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Current Class</label>
                <select className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all text-slate-700 font-medium appearance-none">
                  <option>Select Class</option>
                  <option>8th</option>
                  <option>9th</option>
                  <option>10th</option>
                  <option>11th</option>
                  <option>12th</option>
                  <option>Dropper</option>
                </select>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 bg-deep-trust-blue text-white font-extrabold rounded-2xl shadow-xl shadow-indigo-200 flex items-center justify-center gap-3 transition-all hover:bg-slate-800"
            >
              Request a Callback
              <Send size={20} />
            </motion.button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400 font-medium uppercase tracking-tight">
            No Spam. Only Expert Career Guidance.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default LeadCapture;
