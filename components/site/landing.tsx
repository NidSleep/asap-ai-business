import { Header } from "@/components/site/header";
import { WebChat } from "@/components/site/web-chat";

import {
  Faq,
  Features,
  Finale,
  Hero,
  Levels,
  Pain,
  Pricing,
  Proof,
} from "@/components/site/sections";

export default function Landing() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Pain />
        <Levels />
        <Features />
        <Proof />
        <Pricing />
        <Faq />
      </main>
      <Finale />
      {process.env.TRON_WEB_WIDGET === "on" && <WebChat />}
    </>
  );
}
