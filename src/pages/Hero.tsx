import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden 
                 bg-gradient-to-br from-blue-100 via-white to-blue-50 
                 dark:from-slate-900 dark:to-slate-950 pt-16"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl opacity-50" />

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* LEFT CONTENT - 8 Columns */}
        <div className="lg:col-span-8 space-y-6 text-center lg:text-left order-2 lg:order-1">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider animate-fade-in">
              <Sparkles size={14} />
              <span>Available for New Projects</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Engineering <span className="text-blue-600">Growth</span> Through Code.
            </h1>

            <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Hi, I'm <span className="font-bold text-slate-900 dark:text-white">Ranny</span>. I merge marketing strategy with fullstack development to craft web applications that not only look amazing but drive real business growth.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#portfolio"
              className="group px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl transition-all hover:scale-105 flex items-center gap-2 shadow-xl shadow-slate-200 dark:shadow-none"
            >
              View Portfolio
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-10 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* RIGHT CONTENT - 4 Columns */}
        <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center relative lg:justify-end">
          <div className="relative w-full max-w-[160px] sm:max-w-[180px]">
            <div className="relative z-10 rounded-full overflow-hidden border-4 border-white dark:border-slate-900 shadow-2xl aspect-square">
              <img
                src="/profile.jpg"
                alt="Ranny Rahmania"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}