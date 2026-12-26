import { HomeNavbar } from "@/components/layout/Navbar";
import Hero from "@/sections/home/Hero";
import About from "@/sections/home/About";
import Entrepreneur from "@/sections/home/Entrepreneur";
import Programmes from "@/sections/home/Programmes";
import Achievements from "@/sections/home/Achievements";
import Testimonial from "@/sections/home/Testimonial";
import Blogs from "@/sections/home/Blogs";
import AboutCta from "@/sections/about/AboutCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="relative z-10">
        <HomeNavbar />
        <div id="about"><About /></div>
        <div id="entrepreneur"><Entrepreneur /></div>
        <div id="programmes"><Programmes /></div>
        <div id="achievements"><Achievements /></div>
        <div id="testimonials"><Testimonial /></div>
        <div id="blogs"><Blogs /></div>
        <div id="cta"><AboutCta hideQuote={true} /></div>
      </div>
    </main>
  );
}
