import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronDown, 
  ChevronUp, 
  Layout, 
  Server, 
  Settings, 
  BarChart3 
} from "lucide-react";

const Skills = () => {
  const [showAll, setShowAll] = useState(false);

  const skillCategories = [
    {
      title: "Front-End",
      subtitle: "UI & User Experience",
      icon: <Layout className="text-blue-500" size={24} />,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5/CSS3", "Redux", "Framer Motion"]
    },
    {
      title: "Back-End",
      subtitle: "Server & Architecture",
      icon: <Server className="text-emerald-500" size={24} />,
      skills: ["Node.js", "Express", "Python", "PostgreSQL", "MongoDB", "Prisma ORM", "RESTful APIs", "Authentication (NextAuth/JWT)"]
    },
    {
      title: "DevOps & Tools",
      subtitle: "Deployment & Workflow",
      icon: <Settings className="text-orange-500" size={24} />,
      skills: ["Git/GitHub", "Docker", "AWS", "Vercel/Netlify", "Postman", "Linux"]
    },
    {
      title: "Marketing Tech",
      subtitle: "Growth & Analytics",
      icon: <BarChart3 className="text-purple-500" size={24} />,
      skills: ["Google Analytics 4", "CRM Automation", "GTM", "Conversion Tracking", "A/B Testing Tools"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-slate-50/50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technical Proficiency</h2>
          <p className="text-slate-500 max-w-2xl mx-auto italic">
            "A holistic approach to building digital products, from pixel-perfect interfaces to scalable cloud infrastructure."
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((cat, idx) => (
            <div 
              key={idx} 
              className="flex flex-col p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">{cat.title}</h3>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{cat.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {(showAll ? cat.skills : cat.skills.slice(0, 5)).map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="bg-slate-50/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-[11px] font-medium"
                  >
                    {skill}
                  </Badge>
                ))}
                {!showAll && cat.skills.length > 5 && (
                  <span className="text-[10px] text-slate-400 mt-1">+{cat.skills.length - 5} more</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-slate-300 dark:border-slate-700 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            {showAll ? (
              <>Show Less <ChevronUp size={16} /></>
            ) : (
              <>View Full Tech Stack <ChevronDown size={16} /></>
            )}
          </button>
        </div>

        {/* Pro Tip/Highlight Box */}
        <div className="mt-20 p-8 rounded-3xl bg-blue-600 text-white overflow-hidden relative">
          <div className="relative z-10 md:flex items-center justify-between gap-8">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold mb-2">Beyond the Code</h3>
              <p className="text-blue-100 opacity-90">
                My background in marketing allows me to communicate effectively with stakeholders and ensure that every technical decision aligns with the company's growth objectives and user retention strategies.
              </p>
            </div>
            <div className="mt-6 md:mt-0 flex flex-wrap gap-3">
              <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Focus</p>
                <p className="text-lg font-bold italic">Performance</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Priority</p>
                <p className="text-lg font-bold italic">Scalability</p>
              </div>
            </div>
          </div>
          {/* Abstract background shape */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};

export default Skills;