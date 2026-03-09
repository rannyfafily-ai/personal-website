import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, ChevronLeft } from "lucide-react";

interface Project {
  title: string;
  brief: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  technologies: string[];
  image: string;
}

const projects: Project[] = [
  {
    title: "SaaS Performance Landing Page",
    brief: "A high-converting marketing hub designed for a fast-growing tech startup.",
    situation: "A seed-stage startup was struggling with a 1.5% lead conversion rate on their legacy site. The outdated design and slow mobile performance were causing high ad-spend waste.",
    task: "My goal was to overhaul the front-end architecture to optimize for Core Web Vitals and implement a data-driven UI that guides users toward the primary CTA.",
    action: "I developed a responsive landing page using React and Tailwind CSS. I integrated Framer Motion for subtle psychological triggers and implemented A/B testing blocks to track engagement via Google Tag Manager.",
    result: "Following the launch, the conversion rate increased by 32% within 30 days. Lighthouse performance improved from 45 to 98.",
    technologies: ["React", "Tailwind CSS", "TypeScript", "Framer Motion", "GTM"],
    image: "/saas-landing-page.png"
  },
  {
    title: "MERN E-commerce Ecosystem",
    brief: "A full-scale digital storefront with secure checkout and inventory sync.",
    situation: "A boutique retail client needed to migrate from manual WhatsApp orders to an automated platform.",
    task: "I was tasked with building a secure end-to-end e-commerce solution including authentication and payment.",
    action: "Using the MERN stack, I built a custom Node.js backend with JWT authentication and integrated Stripe payments.",
    result: "The platform saw a 45% revenue increase in the first quarter.",
    technologies: ["Express", "React", "Node.js", "Stripe API"],
    image: "/mern-ecommerce.png"
  },
  {
    title: "Revenue Analytics Dashboard",
    brief: "An internal tool for centralizing business metrics and forecasting.",
    situation: "A marketing firm lacked a centralized source of truth for business metrics.",
    task: "I created an interactive dashboard to visualize performance data.",
    action: "I built a React dashboard using Chart.js with Node.js middleware to normalize multiple API data sources.",
    result: "Decision-making speed improved by 25% and saved over 10 hours of manual reporting weekly.",
    technologies: ["React", "Chart.js", "Node.js", "REST APIs", "PostgreSQL"],
    image: "/revenue-analytics-dashboard.png"
  }
];

const Portfolio = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () =>
    setCurrentSlide((prev) =>
      prev === projects.length - 1 ? 0 : prev + 1
    );

  const prevSlide = () =>
    setCurrentSlide((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
    );

  return (
    <section id="portfolio" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold tracking-tight">
            Portfolio
          </h2>

          <div className="h-1 w-20 bg-blue-600 rounded-full mx-auto"></div>

          <p className="text-slate-500 max-w-xl mx-auto">
            A selection of projects demonstrating how I solve real business
            problems through scalable front-end engineering and thoughtful UX.
          </p>
        </div>

        {/* Portfolio Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start transition-all duration-500">

          {/* Image Side */}
          <div className="space-y-6">

            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-2xl">
              <img
                src={projects[currentSlide].image}
                alt={projects[currentSlide].title}
                className="w-full h-full object-cover aspect-video transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {projects[currentSlide].technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="px-3 py-1 font-medium"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Text Side */}
          <div className="space-y-8">

            <div>

              <div className="flex items-center gap-4 mb-2">
                <span className="text-5xl font-bold text-slate-200 dark:text-slate-700">
                  {String(currentSlide + 1).padStart(2, "0")}
                </span>

                <h3 className="text-3xl font-bold">
                  {projects[currentSlide].title}
                </h3>
              </div>

              <p className="text-blue-600 font-medium italic">
                {projects[currentSlide].brief}
              </p>

            </div>

            <div className="space-y-6 text-slate-600 dark:text-slate-400">

              <div className="grid gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Situation
                </span>

                <p className="text-sm leading-relaxed">
                  {projects[currentSlide].situation}
                </p>
              </div>

              <div className="grid gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Task
                </span>

                <p className="text-sm leading-relaxed">
                  {projects[currentSlide].task}
                </p>
              </div>

              <div className="grid gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Action
                </span>

                <p className="text-sm leading-relaxed">
                  {projects[currentSlide].action}
                </p>
              </div>

              <div className="grid gap-2 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">

                <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  Result
                </span>

                <p className="text-sm leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                  {projects[currentSlide].result}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-2 mt-12">

          {projects.map((_, index) => (

            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                currentSlide === index
                  ? "w-8 bg-blue-600"
                  : "w-2 bg-slate-300"
              }`}
            />

          ))}

        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-10">

          <button
            onClick={prevSlide}
            className="p-3 rounded-full border border-slate-200 hover:bg-white transition-all shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextSlide}
            className="p-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-md"
          >
            <ChevronRight size={20} />
          </button>

        </div>

      </div>
    </section>
  );
};

export default Portfolio;