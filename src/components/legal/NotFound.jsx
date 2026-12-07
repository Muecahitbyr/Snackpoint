import LegalHeader from './LegalHeader';
import Footer from '../Footer';
import CookieConsent from '../CookieConsent';
import './Legal.css';

// 404 page (dist/404.html). Cloudflare serves it for every unknown path
// ("not_found_handling": "404-page" in wrangler.jsonc), with status 404.
export default function NotFound() {
  return (
    <div className="legal-page">
      <LegalHeader />
      <main className="legal-content not-found">
        <p className="eyebrow">Fehler 404</p>
        <h1>Seite nicht gefunden.</h1>
        <p className="legal-updated">Diese Adresse gibt es bei uns nicht, vielleicht ist der Link veraltet.</p>
        <div className="not-found-actions">
          <a className="btn btn-primary" href="/">Zur Startseite</a>
          <a className="btn btn-ghost" href="/produkte">Sortiment ansehen</a>
          <a className="btn btn-ghost" href="/#location">Öffnungszeiten &amp; Adresse</a>
        </div>
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
}
