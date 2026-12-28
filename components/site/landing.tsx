import { Header } from "@/components/site/header";
import { GuideLinks } from "@/components/site/guides";
import type { Lang } from "@/lib/locales";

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

export default function Landing({ lang }: { lang: Lang }) {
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
        <Faq><GuideLinks lang={lang} salesOnly /></Faq>
      </main>
      <Finale links={<GuideLinks lang={lang} />} />
    </>
  );
}