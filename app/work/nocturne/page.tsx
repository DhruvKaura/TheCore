import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactProject from "@/components/sections/ContactProject";
import WorkWebsiteGallery from "@/components/work/WorkWebsiteGallery";

export const metadata: Metadata = {
  title: "Nocturne — The Core Technology",
  description: "A website for Nocturne, a Barcelona cocktail bar and night club, built around its drinks, rooms, events and reservations.",
};

export default function NocturneWorkPage() {
  return (
    <main className="work-detail">
      <section className="work-detail__intro">
        <div className="work-detail__container">
          <p className="work-detail__eyebrow">Selected work</p>
          <h1>Nocturne</h1>
          <p className="work-detail__summary">An atmospheric website for a Barcelona cocktail bar and night club. Nocturne moves from slow drinks to late nights, and the site gives each part of that experience its own place while making reservations and private hire easy to find.</p>
          <dl className="work-detail__meta">
            <div><dt>Year</dt><dd>2026</dd></div>
            <div><dt>Industry</dt><dd>Hospitality / Nightlife</dd></div>
            <div><dt>Work scope</dt><dd>Website design &amp; development</dd></div>
          </dl>
          <div className="work-detail__hero">
            <Image
              src="/images/work/nocturne/cover.webp"
              alt="Martini on a stone table against deep green velvet, reflecting Nocturne’s after-dark atmosphere"
              fill
              preload
              sizes="(max-width: 767px) 100vw, 1500px"
            />
          </div>
        </div>
      </section>

      <section className="work-detail__section">
        <div className="work-detail__container">
          <div className="work-detail__split-heading">
            <p className="work-detail__section-label"><span aria-hidden="true">+</span> The website</p>
            <div>
              <h2>Bring the feeling of the room online.</h2>
              <p>Oversized editorial type, a restrained palette and warm photography set the tone from the first screen. Visitors can move from the venue’s story to its menu, rooms, nights and private hire details.</p>
            </div>
          </div>
          <div className="work-detail__browser">
            <div className="work-detail__browser-bar" aria-hidden="true"><span /><span /><span /></div>
            <Image
              src="/images/work/nocturne/website-overview.webp"
              alt="Nocturne homepage with its oversized wordmark and cocktail photography"
              width={2880}
              height={2000}
              unoptimized
            />
          </div>
        </div>
      </section>

      <WorkWebsiteGallery
        project="nocturne"
        heading="Let the menu and the space tell their own stories."
        description="The menu uses close-up cocktail photography and clear drink details. The room page uses warm interior imagery and generous typography to introduce the bar and club before a guest arrives."
        previews={[
          "Nocturne menu page with signature cocktails and editorial typography",
          "Nocturne room page introducing the bar and club with interior photography",
        ]}
      />

      <section className="work-detail__final">
        <div className="work-detail__container">
          <div className="work-detail__actions">
            <Link href="/work" className="work-detail__text-link">Explore all work →</Link>
          </div>
        </div>
      </section>
      <ContactProject />
    </main>
  );
}
