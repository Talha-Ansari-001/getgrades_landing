import React from "react";
import { Phone, MapPin, Mail, Globe, MessageSquare } from "lucide-react";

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

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 md:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo_transparent.png" alt="Get Grades Logo" className="w-10 h-10 object-contain shrink-0" />
              <h2 className="text-xl sm:text-2xl font-black text-deep-trust-blue uppercase tracking-tighter leading-tight">
                Get Grades <span className="text-slate-400 font-medium tracking-normal text-base sm:text-lg block sm:inline">Career Institute</span>
              </h2>
            </div>
            <p className="text-slate-500 max-w-sm mb-8 leading-relaxed text-sm sm:text-base">
              Empowering students to excel in competitive exams through high-fidelity pedagogy, expert faculty, and personalized mentorship since 2004.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://instagram.com/getgrades_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-deep-trust-blue hover:bg-slate-100 transition-all"
                title="Follow us on Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-deep-trust-blue hover:bg-slate-100 transition-all">
                <Globe size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-deep-trust-blue hover:bg-slate-100 transition-all">
                <MessageSquare size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-widest">Connect with Us</h3>
            <div className="space-y-4">
              <a href="tel:+919823942543" className="flex items-center gap-3 text-slate-600 hover:text-deep-trust-blue transition-colors group text-sm sm:text-base">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 shrink-0">
                  <Phone size={16} />
                </div>
                <span className="font-semibold">+91 98239 42543</span>
              </a>
              <a href="tel:+919923942543" className="flex items-center gap-3 text-slate-600 hover:text-deep-trust-blue transition-colors group text-sm sm:text-base">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 shrink-0">
                  <Phone size={16} />
                </div>
                <span className="font-semibold">+91 99239 42543</span>
              </a>
              <a href="mailto:info@getgrades.in" className="flex items-center gap-3 text-slate-600 hover:text-deep-trust-blue transition-colors group text-sm sm:text-base">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 shrink-0">
                  <Mail size={16} />
                </div>
                <span className="font-semibold break-all">info@getgrades.in</span>
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-widest">Our Location</h3>
            <div className="flex gap-3 text-slate-600">
               <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center shrink-0">
                  <MapPin size={16} />
               </div>
               <p className="font-medium leading-relaxed text-sm">
                  Shop No. 9, B-Wing, Stone Flower Tower, Thana Road, opposite KMES School, Narpoli, Bhiwandi, Maharashtra.
               </p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-[0.2em] text-center md:text-left">
          <p>© 2026 Get Grades Career Institute. All Rights Reserved.</p>
          <div className="flex gap-6 sm:gap-8">
            <a href="#" className="hover:text-deep-trust-blue transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-deep-trust-blue transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
