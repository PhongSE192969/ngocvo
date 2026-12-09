import React from 'react';
import { ArrowUp } from 'lucide-react';

export const BrandStoryFooter: React.FC = () => (
  <>
    <section id="story" className="brand-story" aria-labelledby="story-title">
      <div className="story-eyebrow">Good vibes. Great matcha.</div>
      <h2 id="story-title">Matcha with<br /><em>an attitude.</em></h2>
      <div className="story-copy">
        <p>
          QUẨY MATCHA is all about making your matcha moment a little more exciting.
          From smooth classics to creamy signature creations, there is a flavour for every mood.
        </p>
        <p className="story-manifesto">Made to match your mood.<br />Made to stir things up.</p>
      </div>
      <div className="story-marquee" aria-hidden="true">
        <div>STAY GREEN · STAY BOLD · SIP SOMETHING DIFFERENT · STAY GREEN · STAY BOLD · SIP SOMETHING DIFFERENT ·</div>
      </div>
    </section>

    <footer className="cinematic-footer">
      <div className="footer-topline">
        <span>Canada · EN</span>
        <a href="#collection">Our matcha</a>
        <a href="#story">Our story</a>
      </div>
      <div className="footer-statement">Good moods<br />start <em>here.</em></div>
      <div className="footer-wordmark" aria-label="QUẨY Matcha">QUẨY</div>
      <div className="footer-bottom">
        <span>Sip. Chill. QUẨY.</span>
        <span>© {new Date().getFullYear()} QUẨY MATCHA</span>
        <a href="#top" aria-label="Back to top">Back to top <ArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  </>
);
