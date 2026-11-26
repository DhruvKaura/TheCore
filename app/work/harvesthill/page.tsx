import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactProject from "@/components/sections/ContactProject";
import WorkWebsiteGallery from "@/components/work/WorkWebsiteGallery";

export const metadata: Metadata = {
  title: "Harvesthill Group — The Core Technology",
  description: "A website for Harvesthill Group that presents sustainable agriculture, farming solutions and the people behind the business.",
};

export default function HarvesthillWorkPage() {
  return (
    <main className="work-detail">
      <section className="work-detail__intro">
        <div className="work-detail__container">
          <p className="work-detail__eyebrow">Selected work</p>
          <h1>Harvesthill Group</h1>
          <p className="work-detail__summary">A digital presence for Harvesthill Group, connecting its sustainable agriculture mission with the services and people behind it. Aerial field imagery, direct messaging and a deep green palette give the business a clear, grounded introduction.</p>
          <dl className="work-detail__meta">
            <div><dt>Year</dt><dd>2026</dd></div>
            <div><dt>Industry</dt><dd>Agriculture / Sustainability</dd></div>
            <div><dt>Work scope</dt><dd>Website design &amp; development</dd></div>
          </dl>
          <div className="work-detail__hero">
            <Image
              src="/images/work/harvesthill/cover.webp"
              alt="Aerial farmland and Harvesthill editorial artwork"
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
              <h2>Make the mission visible from the first screen.</h2>
              <p>The homepage opens with a broad view of farmland and a concise statement about sustainable farming and collaboration. The navigation gives visitors direct routes to the group, its solutions and ways to get in touch.</p>
            </div>
          </div>
          <div className="work-detail__browser">
            <div className="work-detail__browser-bar" aria-hidden="true"><span /><span /><span /></div>
            <Image
              src="/images/work/harvesthill/website-overview.webp"
              alt="Harvesthill homepage showing aerial farmland, navigation and its agriculture message"
              width={2880}
              height={2000}
              unoptimized
            />
          </div>
        </div>
      </section>

      <WorkWebsiteGallery
        project="harvesthill"
        heading="A clear path through the business."
        description="The About page introduces Harvesthill's team and purpose. The Solutions page then presents its work across farming technology, irrigation and sustainable practices with large type and field imagery."
        previews={[
          "Harvesthill About page introducing its team and sustainable agriculture purpose",
          "Harvesthill Solutions page showing its agriculture services and field imagery",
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
