import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactProject from "@/components/sections/ContactProject";
import WorkWebsiteGallery from "@/components/work/WorkWebsiteGallery";

export const metadata: Metadata = {
  title: "Good Taste Stories — The Core Technology",
  description: "An editorial magazine website for Good Taste, bringing stories about food, fashion, restaurants and culture into one distinct digital experience.",
};

export default function GoodTasteStoriesWorkPage() {
  return (
    <main className="work-detail">
      <section className="work-detail__intro">
        <div className="work-detail__container">
          <p className="work-detail__eyebrow">Selected work</p>
          <h1>Good Taste Stories</h1>
          <p className="work-detail__summary">An editorial home for Good Taste, a magazine covering food, fashion, restaurants and culture. The digital experience pairs a bold print inspired masthead with photography and clear paths into the latest issue and its stories.</p>
          <dl className="work-detail__meta">
            <div><dt>Year</dt><dd>2026</dd></div>
            <div><dt>Industry</dt><dd>Editorial / Publishing</dd></div>
            <div><dt>Work scope</dt><dd>Website design &amp; development</dd></div>
          </dl>
          <div className="work-detail__hero">
            <Image
              src="/images/work/good-taste-stories/cover.webp"
              alt="Good Taste editorial composition with a shared lunch photograph"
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
              <h2>A magazine presence with a point of view.</h2>
              <p>The oversized masthead, issue details and contrasting serif type give the homepage the pace of a print cover. Featured food and fashion stories sit immediately below, making the editorial work the focus.</p>
            </div>
          </div>
          <div className="work-detail__browser">
            <div className="work-detail__browser-bar" aria-hidden="true"><span /><span /><span /></div>
            <Image
              src="/images/work/good-taste-stories/website-overview.webp"
              alt="Good Taste homepage with its large masthead, Appetite Issue introduction and featured stories"
              width={2880}
              height={2000}
              unoptimized
            />
          </div>
        </div>
      </section>

      <WorkWebsiteGallery
        project="good-taste-stories"
        heading="An easy way into every story."
        description="The Stories page groups food, fashion and restaurant features in a clean editorial grid. Category and search controls help readers move through the archive while the homepage keeps the current issue in view."
        previews={[
          "Good Taste Stories archive with category controls and article cards",
          "Good Taste homepage showing the masthead and featured editorial photography",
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
