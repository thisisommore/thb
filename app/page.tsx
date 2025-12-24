import Hero from "./components/Hero";
import Friction from "./components/Friction";
import Bridge from "./components/Bridge";
import Subconscious from "./components/Subconscious";
import Application from "./components/Application";
import Creator from "./components/Creator";
import Header from "./components/Header";

export default function Home() {
  return (
    <main className="min-h-screen bg-havana-white relative">
      <div className="grain-overlay" />
      <Header />
      
      <Hero />
      <Friction />
      <Bridge />
      <Subconscious />
      <Application />
      <Creator />
    </main>
  );
}
