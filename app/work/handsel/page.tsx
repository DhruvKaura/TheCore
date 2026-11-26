import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactProject from "@/components/sections/ContactProject";
import WorkWebsiteGallery from "@/components/work/WorkWebsiteGallery";

export const metadata: Metadata = {
  title: "Handsel — The Core Technology",
  description: "A website for Handsel, a Bristol craft studio offering ceramics, printmaking, textiles and jewellery classes.",
};

export default function HandselWorkPage() {
  return (
    <main className="work-detail">
      <section className="work-detail__intro">
        <div className="work-detail__container">
          <p className="work-detail__eyebrow">Selected work</p>
          <h1>Handsel</h1>
          <p className="work-detail__summary">A welcoming website for a Bristol craft studio where people learn by making. Handsel brings ceramics, printmaking, textiles and jewellery together in one place, with clear routes into classes and open studio time.</p>
          <dl className="work-detail__meta">
            <div><dt>Year</dt><dd>2026</dd></div>
            <div><dt>Industry</dt><dd>Creative education / Craft</dd></div>
            <div><dt>Work scope</dt><dd>Website design &amp; development</dd></div>
          </dl>
          <div className="work-detail__hero">
            <Image
              src="/images/work/handsel/cover.webp"
              alt="Handsel ceramic vase and studio imagery in a warm editorial composition"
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
              <h2>Make the studio feel open from the first screen.</h2>
              <p>Warm studio photography, generous type and an earthy palette introduce the people and materials behind Handsel. The homepage leads visitors toward the four disciplines and upcoming classes.</p>
            </div>
          </div>
          <div className="work-detail__browser">
            <div className="work-detail__browser-bar" aria-hidden="true"><span /><span /><span /></div>
            <Image
              src="/images/work/handsel/website-overview.webp"
              alt="Handsel homepage introducing the Bristol craft studio and its four disciplines"
              width={2880}
              height={2000}
              unoptimized
            />
          </div>
        </div>
      </section>

      <WorkWebsiteGallery
        project="handsel"
        heading="Help visitors find the right way to begin."
        description="The class listing groups workshops by craft, while discipline pages introduce the tools, setting and teaching for each practice. Visitors can browse ceramics, printmaking, textiles and jewellery before choosing a class."
        previews={[
          "Handsel classes page with craft filters and a workshop listing",
          "Handsel ceramics page with a ceramic vase and class introduction",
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
