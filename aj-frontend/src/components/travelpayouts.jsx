import { useEffect } from "react";

function Travelpayouts() {
  useEffect(() => {
    const script = document.createElement("script");

    script.async = true;
    script.src = "https://emrldtp.cc/NTUzODY3.js?t=553867";

    // Optional attributes
    script.setAttribute("data-noptimize", "1");
    script.setAttribute("data-cfasync", "false");
    script.setAttribute("data-wpfc-render", "false");
    script.setAttribute("seraph-accel-crit", "1");
    script.setAttribute("data-no-defer", "1");

    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);
}

export default Travelpayouts;
