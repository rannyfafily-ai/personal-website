import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    title: "Fullstack Developer",
    company: "Freelance / Projects",
    duration: "2023 - Present",
    responsibilities: [
      "Architecting and deploying end-to-end web applications using React, Next.js, and Node.js.",
      "Developing RESTful APIs and integrating third-party services like Stripe for secure payment processing.",
      "Optimizing database schemas in PostgreSQL and MongoDB for high-performance data retrieval.",
      "Implementing responsive UI/UX designs with Tailwind CSS, ensuring accessibility and mobile-first compatibility."
    ],
    isCurrent: true
  },
  {
    title: "Marketing Manager",
    company: "Previous Tech Firm / Agency",
    duration: "2020 - 2023",
    responsibilities: [
      "Led digital transformation initiatives by collaborating with engineering teams to implement advanced tracking and analytics.",
      "Managed full-funnel marketing campaigns, achieving a significant increase in user acquisition and ROI.",
      "Analyzed user behavior data to provide actionable insights for product development and UX improvements.",
      "Coordinated cross-functional teams to align marketing technology (MarTech) with overall business objectives."
    ],
    isCurrent: false
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 bg-white dark:bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Professional Experience</h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
          
          {experiences.map((exp, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              {/* Timeline Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 dark:bg-slate-800 dark:border-slate-700 text-blue-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 transform">
                <Briefcase size={18} />
              </div>

              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[45%] p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-bold text-xl text-slate-900 dark:text-white">{exp.title}</h3>
                  <div className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                    <Calendar size={12} />
                    {exp.duration}
                  </div>
                </div>
                
                <p className="text-sm font-medium text-slate-500 mb-4">{exp.company}</p>
                
                <ul className="space-y-3">
                  {exp.responsibilities.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <CheckCircle2 size={16} className="mt-0.5 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experience;