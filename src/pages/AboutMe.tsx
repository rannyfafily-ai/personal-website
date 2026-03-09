import { Card, CardContent } from "@/components/ui/card";
import { Code2, Target, Zap, MessageSquare, Clock, Search } from "lucide-react";

const AboutMe = () => {
  const coreSkills = [
    "JavaScript", "TypeScript", "React", "Next.js", 
    "Node.js", "Python", "Tailwind CSS", "PostgreSQL"
  ];

  const keyValues = [
    {
      title: "Timeliness",
      desc: "Reliable delivery aligned with business milestones.",
      icon: <Clock className="w-5 h-5 text-blue-500" />,
    },
    {
      title: "Detail Oriented",
      desc: "Pixel-perfect UI and clean, maintainable logic.",
      icon: <Search className="w-5 h-5 text-purple-500" />,
    },
    {
      title: "Communication",
      desc: "Bridging the gap between tech and stakeholders.",
      icon: <MessageSquare className="w-5 h-5 text-green-500" />,
    },
    {
      title: "Problem Solver",
      desc: "Focusing on solutions that drive actual revenue.",
      icon: <Target className="w-5 h-5 text-red-500" />,
    },
  ];

  return (
    <section id="aboutme" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            About Me
          </h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* LEFT: Brief Bio - Mengambil porsi lebih besar (7 kolom) */}
          <div className="lg:col-span-7 space-y-6">
            <Card className="border-none shadow-md bg-white dark:bg-slate-900 overflow-hidden h-full">
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center gap-3 text-blue-600">
                  <Zap className="w-6 h-6" />
                  <h3 className="text-2xl font-bold">My Journey</h3>
                </div>
                <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                  <p>
                    I started my career as a <span className="text-slate-900 dark:text-white font-medium text-blue-600">Marketing Manager</span>, 
                    where I learned how to drive growth and understand user behavior. 
                    However, I realized that to truly solve business problems, I needed to build the tools, not just market them.
                  </p>
                  <p>
                    This led me to transition into <span className="text-slate-900 dark:text-white font-medium">Fullstack Development</span>. 
                    Today, I use my strategic background to build applications that aren't just technically sound, but are 
                    designed to convert, scale, and deliver measurable impact.
                  </p>
                  <p>
                    When I'm not coding, I'm usually analyzing market trends or optimizing web performance to ensure 
                    maximum ROI for every project I touch.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT: Core Skills & Key Values (5 kolom) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Core Skills - Visual Badges */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Code2 className="w-5 h-5 text-blue-600" /> Core Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {coreSkills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium shadow-sm hover:border-blue-500 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Values - Grid List */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Key Values</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {keyValues.map((value) => (
                  <div key={value.title} className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                    <div className="mb-2">{value.icon}</div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{value.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-tight">
                      {value.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;