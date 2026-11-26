import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactProject from "@/components/sections/ContactProject";
import WorkWebsiteGallery from "@/components/work/WorkWebsiteGallery";

export const metadata: Metadata = {
  title: "Stillroom — The Core Technology",
  description:
    "Explore the Stillroom therapy website, built around a calm introduction to its practice, people and Stockbridge house.",
};

export default function StillroomWorkPage() {
  return (
    <main className="work-detail">
      <section className="work-detail__intro">
        <div className="work-detail__container">
          <p className="work-detail__eyebrow">Selected work</p>
          <h1>Stillroom</h1>
          <p className="work-detail__summary">
            A welcoming website for Stillroom, a therapy and wellbeing practice in Stockbridge, Edinburgh. Gentle imagery, spacious typography and clear paths to services and practitioners make it easier to take a first step.
          </p>
          <dl className="work-detail__meta">
            <div><dt>Year</dt><dd>2026</dd></div>
            <div><dt>Industry</dt><dd>Therapy / Wellbeing</dd></div>
            <div><dt>Work scope</dt><dd>Website design &amp; development</dd></div>
          </dl>
          <div className="work-detail__hero">
            <Image
              src="/images/work/stillroom/cover.webp"
              alt="Stillroom editorial artwork featuring a calm room in its Stockbridge house"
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
              <h2>A calmer way to begin.</h2>
              <p>
                The homepage pairs a direct invitation to talk with a softer visual story. Visitors can learn about the practice, explore ways to start and find a free introductory call without having to work through a complex process.
              </p>
            </div>
          </div>
          <div className="work-detail__browser">
            <div className="work-detail__browser-bar" aria-hidden="true"><span /><span /><span /></div>
            <Image
              src="/images/work/stillroom/website-overview.webp"
              alt="Stillroom homepage showing the therapy introduction and calm visual design"
              width={2880}
              height={2000}
              unoptimized
            />
          </div>
        </div>
      </section>

      <WorkWebsiteGallery
        project="stillroom"
        heading="Meet the place and the people."
        description="The house page shows the rooms and setting where in-person sessions take place. The practitioners page introduces the team and helps visitors find someone whose approach feels right for them."
        previews={[
          "Stillroom house page showing a bright therapy room and Stockbridge setting",
          "Stillroom practitioners page introducing the therapy team",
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
