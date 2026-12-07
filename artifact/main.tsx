import { DemoShell } from "@/components/demo/DemoShell";
import { Landing } from "@/components/landing/Landing";
import { HASH_ROUTES, RoutesProvider } from "@/lib/routes";
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../src/app/globals.css";

const DEMO_VIEWS = new Set(["demo", "demo-live"]);

function readHash() {
  return window.location.hash.replace(/^#/, "");
}

/** Hash routing: "#demo" and "#demo-live" open the app; anything else is the landing page. */
function App() {
  const [hash, setHash] = useState(readHash);

  useEffect(() => {
    const onChange = () => {
      const next = readHash();
      setHash((prev) => {
        if (DEMO_VIEWS.has(prev) !== DEMO_VIEWS.has(next)) window.scrollTo(0, 0);
        return next;
      });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return (
    <RoutesProvider value={HASH_ROUTES}>
      {DEMO_VIEWS.has(hash) ? <DemoShell key={hash} initialLive={hash === "demo-live"} /> : <Landing />}
    </RoutesProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
