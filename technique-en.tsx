import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowUpRight,
  CarFront,
  Check,
  Clock3,
  Download,
  GlassWater,
  Instagram,
  Mail,
  Phone,
  PlugZap,
  Radio,
  ShieldCheck,
  Speaker,
  Sun,
  Umbrella,
  Utensils,
} from 'lucide-react';
import './fiche-technique.css';

const pdf = './Guillaume_Sax_Technical_Rider_2026.pdf';
const chapters = [
  { id: 'installation', label: 'Setup' },
  { id: 'sonorisation', label: 'Sound' },
  { id: 'environnement', label: 'Position' },
  { id: 'accueil', label: 'Access' },
];

function App() {
  const [active, setActive] = useState('installation');

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));

    const sections = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -55% 0px' },
    );
    chapters.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) sections.observe(element);
    });

    return () => {
      observer.disconnect();
      sections.disconnect();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenu">Skip to content</a>
      <header className="topbar">
        <div className="brand">Guillaume <em>Sax</em><span>THE DETAILS MAKE THE DIFFERENCE</span></div>
        <nav aria-label="Language"><span className="eyebrow">TECHNICAL RIDER · 2026</span><a href="/technique/" lang="fr" hrefLang="fr">FR</a></nav>
      </header>

      <main id="contenu">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span /> GUILLAUME SAX · 2026</p>
            <h1>Technical<br /><em>rider.</em></h1>
            <p className="lead">Everything the venue needs to arrange for setup, sound, performance space and hospitality.</p>
            <a className="button primary" href={pdf} download>
              <Download size={16} aria-hidden="true" /> Download the PDF rider <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="micro">Please forward this to the venue, event organiser or stage manager.</p>
          </div>

          <aside className="essentials" aria-labelledby="essentials-title">
            <div className="card-top"><span className="eyebrow">AT A GLANCE</span><span className="edition">GS / 26</span></div>
            <h2 id="essentials-title">The essentials</h2>
            <div className="essential">
              <Clock3 aria-hidden="true" />
              <div><strong>Arrival</strong><p>Up to 1 hour before · Setup & soundcheck</p></div>
              <span className="ordinal">01</span>
            </div>
            <div className="essential">
              <Speaker aria-hidden="true" />
              <div><strong>Stereo</strong><p>Amplified sound system required</p></div>
              <span className="ordinal">02</span>
            </div>
            <div className="essential">
              <Umbrella aria-hidden="true" />
              <div><strong>Shelter</strong><p>Weather protection required outdoors</p></div>
              <span className="ordinal">03</span>
            </div>
            <a href="#installation" className="explore">Full requirements <ArrowDown size={17} aria-hidden="true" /></a>
          </aside>
        </section>

        <div className="chapter-bar">
          <nav className="wrap" aria-label="In this rider">
            <span className="eyebrow">TECHNICAL REQUIREMENTS</span>
            {chapters.map((chapter, index) => (
              <a key={chapter.id} href={`#${chapter.id}`} aria-current={active === chapter.id ? 'location' : undefined}>
                <span>0{index + 1}</span>{chapter.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="wrap chapters">
          <section className="chapter" id="installation" data-reveal>
            <div className="chapter-title">
              <span className="section-number">01 /</span>
              <p className="eyebrow">BEFORE THE PERFORMANCE</p>
              <h2>Setup<br /><em>& soundcheck.</em></h2>
              <p>Time to unload, set up and check the sound system.</p>
            </div>
            <div className="chapter-content">
              <div className="arrival-card">
                <Clock3 size={25} aria-hidden="true" />
                <div>
                  <p className="eyebrow">ARRIVAL AT THE VENUE</p>
                  <h3>Up to <span className="numeric">1</span> hour before the performance</h3>
                  <p>This allows enough time for unloading, technical setup and soundcheck, ideally before guests arrive.</p>
                </div>
              </div>
              <div className="note">
                <Check size={19} aria-hidden="true" />
                <p>Please arrange for <strong>a designated contact</strong> to meet me and guide me from the parking area to the performance space.</p>
              </div>
            </div>
          </section>

          <section className="chapter" id="sonorisation" data-reveal>
            <div className="chapter-title">
              <span className="section-number">02 /</span>
              <p className="eyebrow">SOUND REQUIREMENTS</p>
              <h2>Equipment<br /><em>& sound.</em></h2>
              <p>A sound system suited to the venue and the audience.</p>
            </div>
            <div className="chapter-content">
              <div className="spec-row"><Speaker aria-hidden="true" /><div><h3>Amplified stereo sound</h3><p>Stereo reproduction is required. Speaker models and placement should be agreed in advance.</p></div></div>
              <div className="spec-row"><PlugZap aria-hidden="true" /><div><h3>Connections to provide</h3><ul><li><strong>2 XLR cables, at least 5 m long each.</strong></li><li>A cable reel with <strong>at least 4 earthed power sockets.</strong></li></ul></div></div>
              <p className="boundary">I do not handle heavy equipment such as speakers, amplifiers or structures.</p>
              <div className="option">
                <p className="eyebrow">OPTIONAL · QUOTED SEPARATELY</p>
                <h3>Need a sound system?</h3>
                <p>I can provide one if needed, at an additional cost and subject to a quote.</p>
                <a href="mailto:contact@guillaumesax.fr?subject=Sound%20system%20for%20our%20event">Discuss your requirements <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </section>

          <section className="chapter placement-chapter" id="environnement" data-reveal>
            <div className="chapter-title">
              <span className="section-number">03 /</span>
              <p className="eyebrow">TECHNICAL LAYOUT</p>
              <h2>Positioning<br /><em>& technical space.</em></h2>
              <p>My reference position is equidistant from both speakers. The table and power connection sit just behind the left speaker.</p>
            </div>
            <div className="chapter-content">
              <div
                className="placement-plan"
                role="img"
                aria-label="Recommended layout: the two speakers form the base of an equilateral triangle. Guillaume stands at the apex, equidistant from both speakers. The 50 by 50 centimetre table and power connection sit just behind the left speaker."
              >
                <div className="plan-geometry">
                  <svg className="plan-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M14 28 L86 28 L50 98 Z" />
                  </svg>
                  <div className="plan-speaker plan-speaker-left"><Speaker aria-hidden="true" /><span>Left speaker</span></div>
                  <div className="plan-speaker plan-speaker-right"><Speaker aria-hidden="true" /><span>Right speaker</span></div>
                  <div className="plan-table"><span>Table 50 × 50 cm</span><span className="plan-power"><PlugZap size={13} aria-hidden="true" /> Power connection</span></div>
                  <div className="plan-performer"><span>Guillaume Sax</span><strong>Reference position</strong></div>
                </div>
              </div>
              <p className="plan-caption"><strong>I take my reference position at the apex of the equilateral triangle</strong>, equidistant from both speakers. The table and power connection are just behind the left speaker.</p>

              <div className="mobility-note">
                <Radio size={23} aria-hidden="true" />
                <div><h3>I perform wirelessly</h3><p>This is my sound reference position; I can move around during the performance. The table behind the left speaker remains my technical base.</p></div>
              </div>

              <div className="table-spec">
                <div className="table-drawing" aria-hidden="true"><span>50 cm min.</span><div /><span>50 cm min.</span></div>
                <div><h3>A small, stable table</h3><p>Minimum dimensions: <strong>50 × 50 cm.</strong><br />Place it just behind the left speaker, near the power connection.</p></div>
              </div>

              <div className="outdoor">
                <Umbrella size={25} aria-hidden="true" />
                <div><p className="eyebrow">OUTDOORS · REQUIRED</p><h3>A sheltered space</h3><p>Provide a marquee, covered terrace or other suitable shelter. <strong>The saxophone and equipment must not be exposed to rain.</strong></p></div>
              </div>
              <div className="note"><Sun size={21} aria-hidden="true" /><p>For a performance in direct sun, provide <strong>a shaded area.</strong></p></div>
            </div>
          </section>

          <section className="chapter" id="accueil" data-reveal>
            <div className="chapter-title">
              <span className="section-number">04 /</span>
              <p className="eyebrow">PRACTICAL ARRANGEMENTS</p>
              <h2>Access<br /><em>& hospitality.</em></h2>
              <p>Simple arrangements that help everything run smoothly.</p>
            </div>
            <div className="chapter-content">
              <div className="spec-row"><CarFront aria-hidden="true" /><div><h3>Easy access</h3><p>Parking close to the venue for unloading, plus a reserved, secure parking space.</p></div></div>
              <div className="spec-row"><GlassWater aria-hidden="true" /><div><h3>Water from arrival</h3><p>Please have a bottle of water available when I arrive for setup.</p></div></div>
              <div className="spec-row"><Utensils aria-hidden="true" /><div><h3>If the performance ends after 10 pm</h3><p>Please provide a complete hot meal.</p></div></div>
            </div>
          </section>
        </div>

        <section className="contact-section" data-reveal>
          <div className="wrap contact-grid">
            <div><p className="eyebrow">TECHNICAL CONTACT</p><h2>Technical<br /><em>questions?</em></h2></div>
            <div>
              <p>If your venue or setup has any special constraints, please get in touch so we can review them in advance.</p>
              <a className="contact-link" href="mailto:contact@guillaumesax.fr"><Mail size={18} aria-hidden="true" /> contact@guillaumesax.fr <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="contact-link" href="tel:+33659448834"><Phone size={18} aria-hidden="true" /> +33 6 59 44 88 34 <ArrowUpRight size={17} aria-hidden="true" /></a>
              <div className="share-actions"><a className="pdf-link" href={pdf} download><Download size={16} aria-hidden="true" /> Download the PDF rider</a></div>
            </div>
          </div>
        </section>

        <section className="legal wrap">
          <div><ShieldCheck size={22} aria-hidden="true" /><h2>Peace of mind</h2></div>
          <p>The performance is covered by professional liability insurance.<br />French business registration (SIRET): 819 503 434 00030.</p>
          <p className="legal-detail">To ensure a smooth performance that meets your expectations, please make sure the requirements in this rider are met. If circumstances change or requirements cannot be met, adjustments or additional charges may be necessary, and the performance may not be feasible. I am happy to discuss any constraints in advance so we can find a suitable solution together.</p>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="brand">Guillaume <em>Sax</em></div>
        <a href="#contenu">Back to top ↑</a>
        <nav className="footer-links" aria-label="Find Guillaume Sax online">
          <a href="https://guillaumesax.fr/"><ArrowUpRight size={15} aria-hidden="true" />https://guillaumesax.fr/</a>
          <a href="https://www.instagram.com/guillaumesaxophone/" target="_blank" rel="noopener noreferrer"><Instagram size={15} aria-hidden="true" />Instagram · @guillaumesaxophone</a>
        </nav>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
