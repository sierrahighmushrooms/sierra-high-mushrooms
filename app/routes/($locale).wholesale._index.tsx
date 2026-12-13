import {Link} from 'react-router';
import {useNonce} from '@shopify/hydrogen';
import type {Route} from './+types/($locale).wholesale._index';
import styles from '~/components/ServiceArea.module.css';

export const meta: Route.MetaFunction = () => {
  return [
    {title: 'Wholesale Mushrooms & Basil in Reno-Sparks | Sierra High Mushrooms'},
    {
      name: 'description',
      content:
        'Wholesale fresh gourmet mushrooms grown in Sparks, NV and fresh Hawaiian sweet and Thai basil, delivered weekly to restaurants in Reno, Sparks, Carson City, Truckee and Lake Tahoe.',
    },
    {rel: 'canonical', href: '/wholesale'},
  ];
};

const LINES = [
  {
    name: 'Wholesale Mushrooms',
    href: '/wholesale/mushrooms',
    copy: 'Specialty gourmet mushrooms grown to order at our Sparks farm: oyster, lion\u2019s mane, king trumpet, shiitake and more.',
  },
  {
    name: 'Wholesale Basil',
    href: '/wholesale/basil',
    copy: 'Fresh Hawaiian sweet basil and Thai basil, flown in weekly and delivered on our Reno-Sparks restaurant route.',
  },
];

export default function WholesaleHub() {
  const nonce = useNonce();

  return (
    <div>
      <div className={styles.header}>
        <div className="wrap">
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link> / Wholesale
          </div>
          <h1 className={styles.title}>
            Wholesale Mushrooms &amp; Fresh Basil for Reno-Sparks Restaurants
          </h1>
          <p className={styles.lede}>
            Sierra High Mushrooms is a family-run farm in Sparks, Nevada. We
            grow specialty mushrooms to order for local kitchens, and we
            source and distribute fresh Hawaiian basil on the same weekly
            delivery route, so one local supplier covers both lines on your
            prep list.
          </p>
          <div className={styles.ctaRow}>
            <Link to="/availability" className={styles.cta}>
              Plan Your Harvest &rarr;
            </Link>
            <Link to="/collections/fresh-produce" className={styles.ctaSecondary}>
              Request Fresh Basil &rarr;
            </Link>
          </div>
        </div>
      </div>

      <div className="wrap section-padding">
        <div className={styles.cardGrid}>
          {LINES.map((line) => (
            <Link key={line.href} to={line.href} className={styles.card}>
              <span className={styles.cardTitle}>{line.name}</span>
              <span className={styles.cardCopy}>{line.copy}</span>
              <span className={styles.cardLink}>See details &rarr;</span>
            </Link>
          ))}
        </div>

        <div className={styles.callout}>
          <div className={styles.calloutTitle}>One route, both products</div>
          <p className={styles.calloutBody}>
            Every wholesale account is served from our Sparks farm on a
            planned weekly route reaching Reno, Sparks, Carson City, Truckee
            and the Lake Tahoe Basin. See our{' '}
            <Link to="/service-areas">service areas</Link> for how delivery
            works in your city, and ask for samples at no cost before you
            commit to a standing order.
          </p>
          <Link to="/contact" className={styles.ctaSecondary}>
            Talk to the farm &rarr;
          </Link>
        </div>
      </div>

      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Wholesale Mushrooms & Basil | Sierra High Mushrooms',
            url: 'https://sierrahighmushrooms.com/wholesale',
            about: {'@id': 'https://sierrahighmushrooms.com/#business'},
          }),
        }}
      />
    </div>
  );
}
