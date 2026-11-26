import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactProject from "@/components/sections/ContactProject";
import WorkWebsiteGallery from "@/components/work/WorkWebsiteGallery";

export const metadata: Metadata = {
  title: "Ombrine — The Core Technology",
  description:
    "Explore the Ombrine fashion website, an editorial e-commerce experience for its Autumn–Winter 2026 collection.",
};

export default function OmbrineWorkPage() {
  return (
    <main className="work-detail">
      <section className="work-detail__intro">
        <div className="work-detail__container">
          <p className="work-detail__eyebrow">Selected work</p>
          <h1>Ombrine</h1>
          <p className="work-detail__summary">
            An editorial fashion storefront for Ombrine&apos;s Autumn–Winter 2026 collection. The experience brings together a lookbook, product collection, atelier story and journal in a quiet, distinctive visual language.
          </p>
          <dl className="work-detail__meta">
            <div><dt>Year</dt><dd>2026</dd></div>
            <div><dt>Industry</dt><dd>Fashion / E-commerce</dd></div>
            <div><dt>Work scope</dt><dd>Website &amp; e-commerce development</dd></div>
          </dl>
          <div className="work-detail__hero">
            <Image
              src="/images/work/ombrine/cover.webp"
              alt="Ombrine Autumn–Winter editorial artwork featuring two looks from the collection"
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
              <h2>A fashion story told in looks.</h2>
              <p>
                The homepage leads with full-length styling and restrained typography. From there, visitors can move directly into the collection, browse complete looks or learn about Ombrine&apos;s atelier.
              </p>
            </div>
          </div>
          <div className="work-detail__browser">
            <div className="work-detail__browser-bar" aria-hidden="true"><span /><span /><span /></div>
            <Image
              src="/images/work/ombrine/website-overview.webp"
              alt="Ombrine homepage showing its editorial Autumn–Winter 2026 fashion presentation"
              width={2880}
              height={2000}
              unoptimized
            />
          </div>
        </div>
      </section>

      <WorkWebsiteGallery
        project="ombrine"
        heading="Explore the collection from every angle."
        description="The collection organizes individual pieces for browsing, while the looks page presents complete outfits. Together they connect the editorial direction to the products behind each look."
        previews={[
          "Ombrine collection page showing category filters and fashion pieces",
          "Ombrine looks page showing complete outfits from the Autumn–Winter collection",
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
