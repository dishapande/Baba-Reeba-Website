import useSmoothScroll from "./hooks/useSmoothScroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import OrbitGallery from "./components/OrbitGallery";
import Categories from "./components/Categories";
import SignatureCrafts from "./components/SignatureCrafts";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function App() {
  useSmoothScroll(); // Lenis + GSAP ScrollTrigger (timings in config/animations.ts)

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <OrbitGallery />
        <Categories />
        <SignatureCrafts />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
