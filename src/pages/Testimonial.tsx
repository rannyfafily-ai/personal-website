"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"

interface Testimonial {
  quote: string
  name: string
  role: string
  image: string
  stars: number
}

const testimonials: Testimonial[] = [
  {
    quote: "Ranny’s unique background in marketing meant she didn't just build the features we asked for—she optimized them for our users. A truly revenue-focused developer.",
    name: "Sarah Johnson",
    role: "Product Manager at TechFlow",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    stars: 5,
  },
  {
    quote: "Professional, fast, and incredibly detail-oriented. She bridged the gap between our business goals and technical execution perfectly.",
    name: "Michael Chen",
    role: "Founder, Velocity Startups",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    stars: 5,
  },
  {
    quote: "Her ability to architect clean backends while keeping an eye on SEO and performance is a rare find in full-stack development.",
    name: "David Lee",
    role: "CTO, CloudScale Solutions",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    stars: 5,
  },
  {
    quote: "The analytics dashboard Ranny built allowed us to see our growth metrics in real-time. It has fundamentally changed how we make decisions.",
    name: "Emily Carter",
    role: "Growth Lead, GrowthX",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    stars: 5,
  },
]

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Show 3 cards on desktop, 1 on mobile
  const itemsPerSlide = 3
  const totalSlides = Math.ceil(testimonials.length / itemsPerSlide)
  const hasCarousel = testimonials.length > 3

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1))
  }

  const visibleTestimonials = testimonials.slice(
    currentSlide * itemsPerSlide,
    (currentSlide + 1) * itemsPerSlide
  )

  return (
    <section id="testimonials" className="py-24 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Client Feedback</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Don't just take my word for it. Here is what industry professionals say about my approach to development and strategy.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 transition-all duration-500">
          {visibleTestimonials.map((testimonial, index) => (
            <Card key={index} className="border-none shadow-lg bg-white dark:bg-slate-900 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10 text-blue-600">
                <Quote size={80} />
              </div>
              <CardContent className="p-8 h-full flex flex-col">
                {/* Star Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-slate-700 dark:text-slate-300 italic mb-8 relative z-10 leading-relaxed">
                  “{testimonial.quote}”
                </p>

                <div className="mt-auto flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-white dark:border-slate-800 shadow-md"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Carousel Navigation */}
        <div className="flex justify-center items-center gap-6 mt-12">
           <button 
            onClick={prevSlide}
            className="p-2 rounded-full border border-slate-200 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="flex gap-2">
            {[...Array(totalSlides)].map((_, i) => (
              <div 
                key={i} 
                className={`h-2 w-2 rounded-full transition-all ${currentSlide === i ? "bg-blue-600 w-6" : "bg-slate-300"}`}
              />
            ))}
          </div>

          <button 
            onClick={nextSlide}
            className="p-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-md"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  )
}