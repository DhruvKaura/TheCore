import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import NewsletterForm from "@/components/layout/NewsletterForm";

const explore = [
  ["Home", "/"],
  ["About us", "/about"],
  ["Services", "/services"],
  ["Work", "/work"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <section className="footer-newsletter" aria-labelledby="footer-newsletter-heading">
          <div className="footer-newsletter__intro">
            <p className="footer-newsletter__eyebrow">The Core newsletter</p>
            <h2 id="footer-newsletter-heading">A little inspiration.<br />Straight to your inbox.</h2>
            <p>Fresh projects, studio news and useful perspectives on design and technology.</p>
          </div>
          <NewsletterForm />
        </section>

        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link href="/" className="site-footer__wordmark" aria-label="The Core Technology home">
              <Image src="/images/brand/the-core-technology-logo.svg" alt="The Core Technology" width={230} height={85} />
            </Link>
            <address className="site-footer__contact">
              <div className="site-footer__phones">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16.5v3a2 2 0 0 1-2.2 2A18.4 18.4 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8l-1.3 1.3a14 14 0 0 0 5.1 5.1l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2Z" /></svg>
                <a href="tel:+919877027929">+91 98770 27929</a>
                <a href="tel:+919779401255">+91 97794 01255</a>
              </div>
              <a href="mailto:info@thecoretechnology.com"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m3 6 9 7 9-7" /></svg>info@thecoretechnology.com</a>
            </address>
          </div>

          <nav className="site-footer__column" aria-label="Footer explore">
            <h2>Explore</h2>
            <ul>{explore.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>

          <nav className="site-footer__column" aria-label="Footer services">
            <h2>Services</h2>
            <ul>{services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>)}</ul>
          </nav>

          <div className="site-footer__column">
            <h2>Social</h2>
            <ul>
              <li><a href="https://www.instagram.com/the_core_technology/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><span className="site-footer__pending">X</span></li>
              <li><a href="https://www.linkedin.com/company/thecoretechnology/posts/?viewAsMember=true" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} The Core Technology. All rights reserved.</p>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-use">Terms of Use</Link>
            <Link href="/cookie-policy">Cookie Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
