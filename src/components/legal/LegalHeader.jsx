import { useContent } from '../../site/SiteProvider';
import './Legal.css';
import { logoProps } from '../../data/logo';

// A deliberately minimal header for the standalone legal pages (own HTML
// entry points, see vite.config.js) — the main site's Header has in-page
// anchor links (#services etc.) that don't exist here, so this just gets
// people back to the homepage instead of reusing that nav.
export default function LegalHeader() {
  const content = useContent();

  return (
    <header className="legal-header">
      <a href="/" className="legal-brand">
        <img {...logoProps(content['brand.logo'] ?? '/logo.jpg', 34)} alt={`${content['brand.name']} Logo`} />
        <span>{content['brand.name']}</span>
      </a>
      <a href="/" className="legal-back">← Zur Startseite</a>
    </header>
  );
}
