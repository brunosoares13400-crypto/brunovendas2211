import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Services } from "./components/Services";
import { Pricing } from "./components/Pricing";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="size-full">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Pricing />
      <Testimonials />
      <Contact />
    </div>
  );
}