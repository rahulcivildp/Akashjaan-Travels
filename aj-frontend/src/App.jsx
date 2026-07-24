import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TravelAssistant from "./utilities/TravelAssistant";
import TravelPayouts from "./components/TravelPayouts";
import FlightPage from "./flight/FlightPage";

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const createRipple = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const isInteractive = target?.closest(
        "button, a, input, select, textarea, [role='button']",
      );
      const ripple = document.createElement("span");
      ripple.className = isInteractive ? "water-ripple water-ripple--large" : "water-ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    };

    document.addEventListener("pointerdown", createRipple);
    return () => document.removeEventListener("pointerdown", createRipple);
  }, []);

  return (
    <>
      <TravelPayouts />
      <FlightPage
        header={<Header isOpen={mobileOpen} onToggle={() => setMobileOpen(!mobileOpen)} onClose={() => setMobileOpen(false)} />}
        footer={<Footer />}
      />
      <TravelAssistant />
    </>
  );
}
