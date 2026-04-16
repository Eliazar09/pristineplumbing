import { useState } from "react";
import "./App.css";
import Navbar       from "./components/Navbar";
import Hero         from "./components/Hero";
import TrustStrip   from "./components/TrustStrip";
import About        from "./components/About";
import Services     from "./components/Services";
import WhyChooseUs  from "./components/WhyChooseUs";
import Team         from "./components/Team";
import Gallery      from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import FAQ          from "./components/FAQ";
import Booking      from "./components/Booking";
import EmergencyCTA from "./components/EmergencyCTA";
import Contact      from "./components/Contact";
import Footer       from "./components/Footer";

export default function App() {
  const [bookingService, setBookingService] = useState("");

  function selectService(service: string) {
    setBookingService(service);
    setTimeout(() => {
      document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }

  return (
    <div className="min-h-screen bg-white font-body">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services onServiceSelect={selectService} />
        <WhyChooseUs />
        <Team />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Booking selectedService={bookingService} onServiceChange={setBookingService} />
        <EmergencyCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
