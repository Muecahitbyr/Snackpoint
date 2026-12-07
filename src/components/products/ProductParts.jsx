import TickerBadge from '../TickerBadge';

// Pieces shared by the product cards on the homepage ("Frisch im Regal")
// and /produkte: picture or emoji tile, availability sash, price & details.

export const GRADIENTS = ['grad-1', 'grad-2', 'grad-3', 'grad-4'];

const PRICE = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
export const formatPrice = (cents) => PRICE.format(cents / 100);

/** Stored images in medium size (max. 800 px): sharp on phones, a fraction of the full file. */
export const cardImage = (url) => (url.startsWith('/api/media/') ? url.replace('?', '/medium?') : url);

// Card widths follow .product-grid (NewProducts.css): one column up to 560 px,
// two up to 980 px, then four of at most ~340 px.
// Screens with 1x density take the 400 px thumbnail (about a third of the
// bytes), sharper screens the 800 px medium copy. The thumbnail is a still
// image: an animated upload would only move on high-density screens.
const CARD_SIZES = '(max-width: 560px) 92vw, (max-width: 980px) 46vw, 340px';

/** srcSet/sizes for a stored image on a card; other images pass through. */
export function cardImageProps(url) {
  if (!url.startsWith('/api/media/')) return { src: url };
  return {
    src: cardImage(url),
    srcSet: `${url.replace('?', '/thumb?')} 400w, ${cardImage(url)} 800w`,
    sizes: CARD_SIZES,
  };
}

// Images marked as AI-generated in the media library carry a visible label
// right below them (Art. 50 EU AI Act): always shown, not only on hover.
// `priority`: the first pictures on the page load right away instead of lazily.
export function ProductMedia({ product, priority = false }) {
  return (
    <>
      <div className={`product-media ${product.gradient} ${product.image ? 'has-image' : ''}`.trim()}>
        {product.image ? (
          <img
            {...cardImageProps(product.image)}
            alt={product.title}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
          />
        ) : (
          <span>{product.emoji}</span>
        )}
      </div>
      {product.image && product.imageAi && <p className="product-ai-note">KI-generiertes Symbolbild</p>}
    </>
  );
}

const AVAILABILITY_SASH = {
  coming_soon: { text: 'BALD VERFÜGBAR', dark: false },
  sold_out: { text: 'AUSVERKAUFT', dark: true },
};

export function AvailabilitySash({ product }) {
  const sash = AVAILABILITY_SASH[product.availability];
  return sash ? <TickerBadge text={sash.text} dark={sash.dark} /> : null;
}

/** Price, allergens and extra info — only what's filled in. */
export function ProductDetails({ product }) {
  if (product.price === null && !product.allergens && !product.info) return null;
  return (
    <div className="product-details">
      {product.price !== null && <span className="product-price">{formatPrice(product.price)}</span>}
      {product.info && <span className="product-info">{product.info}</span>}
      {product.allergens && <span className="product-info">Allergene: {product.allergens}</span>}
    </div>
  );
}
