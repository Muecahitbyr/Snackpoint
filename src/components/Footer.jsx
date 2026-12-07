import { ADDRESS } from '../data/constants';
import { useCookieConsent } from '../hooks/useCookieConsent';
import { useContent, useSite } from '../site/SiteProvider';
import Reveal from './Reveal';
import './Footer.css';
import { logoProps } from '../data/logo';

const SOCIAL_LABELS = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', whatsapp: 'WhatsApp', google: 'Google' };

export default function Footer() {
  const { reset } = useCookieConsent();
  const content = useContent();
  const { settings } = useSite();
  const social = Object.entries(settings.social).filter(([key, url]) => url && SOCIAL_LABELS[key]);
  // Direct "write a review" link, on every page (the review section is only on the home page).
  const reviewUrl = settings.rating?.reviewUrl;

  return (
    <footer className="footer" data-character-target="footer">
      <Reveal className="footer-inner">
        <div className="footer-brand">
          <img {...logoProps(content['brand.logo'] ?? '/logo.jpg', 30)} alt={`${content['brand.name']} Logo`} loading="lazy" />
          <span>{content['brand.fullName']}</span>
        </div>
        <p>{ADDRESS}</p>
        {(social.length > 0 || reviewUrl) && (
          <nav className="footer-legal footer-social" aria-label="Social Media und Bewertungen">
            {social.map(([key, url], i) => (
              <span key={key} className="footer-social-item">
                {i > 0 && <span className="footer-legal-dot">·</span>}
                <a href={url} target="_blank" rel="noopener noreferrer">{SOCIAL_LABELS[key]}</a>
              </span>
            ))}
            {reviewUrl && (
              <span className="footer-social-item">
                {social.length > 0 && <span className="footer-legal-dot">·</span>}
                <a href={reviewUrl} target="_blank" rel="noopener noreferrer">★ Bewertung schreiben</a>
              </span>
            )}
          </nav>
        )}
        <nav className="footer-legal">
          <a href="/produkte">Sortiment</a>
          <span className="footer-legal-dot">·</span>
          <a href="/impressum">Impressum</a>
          <span className="footer-legal-dot">·</span>
          <a href="/datenschutz">Datenschutz</a>
          <span className="footer-legal-dot">·</span>
          <a href="/nutzungsbedingungen">Nutzungsbedingungen</a>
          <span className="footer-legal-dot">·</span>
          <button type="button" className="footer-legal-btn" onClick={reset}>
            Cookie-Einstellungen
          </button>
        </nav>
        <p className="footer-copy">© {new Date().getFullYear()} {content['brand.fullName']}</p>
        <p className="footer-credit">
          Webdesign: <a href="https://www.bayar-solutions.de/webseiten-kaufbeuren">Bayar Solutions</a>
        </p>
      </Reveal>
    </footer>
  );
}
