import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, ChevronRight, ChevronLeft, Layout } from "lucide-react";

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
    action: "I developed a responsive landing page using React and Tailwind CSS. I integrated Framer Motion for subtle psychological triggers (scroll animations) and implemented A/B testing blocks to track user engagement via Google Tag Manager.",
    result: "Following the launch, the conversion rate increased by 32% within 30 days. Lighthouse performance scores improved from 45 to 98, significantly reducing the cost-per-click (CPC) for their marketing campaigns.",
    technologies: ["React", "Tailwind CSS", "TypeScript", "Framer Motion", "GTM"],
    image: "/public/saas-landing-page.png" 
  },
  {
    title: "MERN E-commerce Ecosystem",
    brief: "A full-scale digital storefront with secure checkout and inventory sync.",
    situation: "A boutique retail client needed to migrate from manual WhatsApp orders to an automated platform to scale their operations and secure their payment processing.",
    task: "I was tasked with building a secure, end-to-end e-commerce solution including user authentication, product management, and automated payment confirmation.",
    action: "Using the MERN stack, I built a custom Node.js backend with JWT authentication. I integrated the Stripe API for secure global payments and utilized MongoDB to handle real-time inventory updates and order history tracking.",
    result: "The platform saw a 45% revenue increase in the first quarter. Automated inventory management reduced manual administrative tasks by 20 hours per week for the client.",
    technologies: ["Express", "React", "Node.js", "Stripe API"],
    image: "/public/mern-ecommerce.png"
  },
  {
    title: "Revenue Analytics Dashboard",
    brief: "An internal tool for centralizing business metrics and sales forecasting.",
    situation: "A marketing firm lacked a centralized 'Single Source of Truth,' forcing staff to manually aggregate data from five different platforms every morning.",
    task: "I was responsible for creating an interactive dashboard that visualizes real-time performance data and provides actionable insights for the executive team.",
    action: "I utilized React and Chart.js to build the visualization layer. On the backend, I built a Node.js middleware that fetched and normalized data from multiple APIs, caching the results to ensure sub-second dashboard loading times.",
    result: "Decision-making speed improved by 25%. The automation of these reports saved the strategy team over 10 hours of manual data entry per week.",
    technologies: ["React", "Chart.js", "Node.js", "REST APIs", "PostgreSQL"],
    image: "/public/revenue-analytics-dashboard.png"
  }
];

const Portfolio = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

  return (
    <section id="portfolio" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">Featured Projects</h2>
            <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
            <p className="text-slate-500 max-w-md">
              A showcase of my ability to solve complex business problems through clean code and strategic thinking.
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={prevSlide} className="p-3 rounded-full border border-slate-200 hover:bg-white transition-all shadow-sm">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextSlide} className="p-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-md">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* STAR Content Display */}
        <div className="grid lg:grid-cols-2 gap-12 items-start transition-all duration-500">
          {/* Visual Side */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-2xl">
              <img 
                src={projects[currentSlide].image} 
                alt={projects[currentSlide].title}
                className="w-full h-full object-cover aspect-video"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {projects[currentSlide].technologies.map((tech) => (
                <Badge key={tech} variant="secondary" className="px-3 py-1 font-medium">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* STAR Text Side */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-2">{projects[currentSlide].title}</h3>
              <p className="text-blue-600 font-medium italic">{projects[currentSlide].brief}</p>
            </div>

            <div className="space-y-6 text-slate-600 dark:text-slate-400">
              <div className="grid gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Situation</span>
                <p className="text-sm leading-relaxed">{projects[currentSlide].situation}</p>
              </div>
              <div className="grid gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Task</span>
                <p className="text-sm leading-relaxed">{projects[currentSlide].task}</p>
              </div>
              <div className="grid gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Action</span>
                <p className="text-sm leading-relaxed">{projects[currentSlide].action}</p>
              </div>
              <div className="grid gap-2 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">Result</span>
                <p className="text-sm leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                  {projects[currentSlide].result}
                </p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all">
                <ExternalLink size={18} /> Live Demo
              </button>
              <button className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-all">
                <Github size={18} /> Source Code
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;