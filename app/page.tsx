import { Hero } from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { SignatureWork } from "@/components/sections/SignatureWork";
import { CraftDetail } from "@/components/sections/CraftDetail";
import { Walkthrough } from "@/components/sections/Walkthrough";
import { Process } from "@/components/sections/Process";
import { QuoteTeaser } from "@/components/sections/QuoteTeaser";
import { SocialProof } from "@/components/sections/SocialProof";
import { Testimonials } from "@/components/sections/Testimonials";
import { VideoTestimonials } from "@/components/sections/VideoTestimonials";
import { Locations } from "@/components/sections/Locations";
import { InstagramStrip } from "@/components/sections/InstagramStrip";
import { ConsultationCta } from "@/components/sections/ConsultationCta";

/**
 * Section order is the argument the page makes:
 * feel it → see it → believe it → understand it → act.
 *
 * Emotion first (hero, belief), then proof (work, craft), then the mechanics
 * that remove fear (process), then social proof, then freshness, then the ask.
 * Putting the CTA earlier lifts click-rate and lowers booked consultations —
 * the visitor has to want it before being asked.
 *
 * The later additions keep to that spine:
 *  - Walkthrough sits with the proof — it answers "will it look right?".
 *  - QuoteTeaser sits AFTER Process, never before. Price shown before the
 *    visitor understands what they are buying is only a number to flinch at.
 *  - SocialProof opens the social block. Written and filmed testimonials both
 *    render nothing until real ones exist, which left this stretch of the page
 *    empty; published work on the studio's own channels is proof that needs no
 *    invention, so it leads and the testimony slots in behind it.
 *  - VideoTestimonials extends the social proof block rather than starting a
 *    new one, so the two forms of testimony reinforce each other.
 *  - Locations is the last piece of reassurance before the ask: a real
 *    address you can drive to.
 *
 * Walkthrough and VideoTestimonials render nothing until real footage exists,
 * so this order degrades cleanly rather than leaving holes.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Positioning />
      <SignatureWork />
      <CraftDetail />
      <Walkthrough />
      <Process />
      <QuoteTeaser />
      <SocialProof />
      <Testimonials />
      <VideoTestimonials />
      <Locations />
      <InstagramStrip />
      <ConsultationCta />
    </>
  );
}
