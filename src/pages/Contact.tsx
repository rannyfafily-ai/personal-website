import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Github, Send, MapPin, MessageSquare } from "lucide-react"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", message: "" })
    alert("Thank you! Your message has been sent.")
  }

  return (
    <section id="contact" className="py-24 px-6 bg-slate-50 dark:bg-slate-900/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Let’s Work Together</h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-500 max-w-xl mx-auto italic">
            "Currently open to new opportunities, freelance projects, or just a coffee chat about tech and growth."
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          {/* LEFT SIDE: Contact Info (2 Columns) */}
          <div className="md:col-span-2 space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Contact Information</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Have a project in mind? Let’s build something impactful. I combine business strategy with modern web technology to help your business scale.
              </p>
            </div>

            <div className="space-y-4">
              {/* Email Card */}
              <a href="mailto:rannyfafily@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-blue-500 transition-all group shadow-sm">
                <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Me</p>
                  <p className="text-sm font-medium">rannyfafily@gmail.com</p>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a href="https://www.linkedin.com/in/ranny-rahmania-9482663b/" target="_blank" className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-blue-600 transition-all group shadow-sm">
                <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-700 group-hover:bg-[#0077b5] group-hover:text-white transition-all">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Professional</p>
                  <p className="text-sm font-medium">LinkedIn Profile</p>
                </div>
              </a>

              {/* GitHub Card */}
              <a href="https://github.com/rannyfafily-ai/" target="_blank" className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-slate-900 transition-all group shadow-sm">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white group-hover:bg-slate-900 dark:group-hover:bg-white dark:group-hover:text-slate-900 transition-all">
                  <Github size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Source Code</p>
                  <p className="text-sm font-medium">GitHub Repository</p>
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: Professional Form (3 Columns) */}
          <div className="md:col-span-3">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl">
              <div className="flex items-center gap-3 mb-8">
                <MessageSquare className="text-blue-600" size={24} />
                <h3 className="text-xl font-bold">Send a Message</h3>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Your Message</label>
                  <textarea
                    name="message"
                    placeholder="How can I help you and your business?"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 h-14 text-md font-bold shadow-lg shadow-blue-500/20 group">
                  Send Message
                  <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact