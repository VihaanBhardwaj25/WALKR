import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { PricingToggle } from "./PricingToggle";
import { ShowcaseScroll } from "./ShowcaseScroll";
import { SiteNav } from "./SiteNav";
import { TrustBento } from "./TrustBento";

export function Landing() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <ShowcaseScroll />
        <PricingToggle />
        <TrustBento />
      </main>
      <Footer />
    </>
  );
}
