import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import MarketTicker from "../components/sections/MarketTicker";
import TrustedBy from "../components/sections/TrustedBy";
import Features from "../components/sections/Features";
import Stats from "../components/sections/Stats";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <MarketTicker />
      <TrustedBy />
      <Features />
      <Stats />
    </>
  );
}