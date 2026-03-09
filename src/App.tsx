import Navbar from "./components/Navbar"
import Hero from "./pages/Hero"
import AboutMe from "./pages/AboutMe"
import Skills from "./pages/Skills"
import Experience from "./pages/Experience"
import Portfolio from "./pages/Portfolio"
import Testimonial from "./pages/Testimonial"
import Contact from "./pages/Contact"

function App() {
  return (
    // Wrapper utama dengan background gradasi biru-putih
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-white to-blue-50 dark:from-slate-900 dark:to-slate-950 text-foreground antialiased">
      <Navbar /> 
      
      <main className="relative">
        <Hero />
        <AboutMe />
        <Skills />
        <Experience />
        <Portfolio />
        <Testimonial />
        <Contact />
      </main>

      {/* Footer sederhana */}
      <footer className="py-10 text-center border-t text-muted-foreground text-sm">
        © 2026 Ranny R. Built with Vite + Tailwind
      </footer>
    </div>
  )
}

export default App