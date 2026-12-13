import {Link} from 'react-router';
import {useNonce} from '@shopify/hydrogen';
import type {Route} from './+types/($locale).wholesale.mushrooms';
import styles from '~/components/ServiceArea.module.css';

export const meta: Route.MetaFunction = () => {
  return [
    {
      title:
        'Wholesale Mushrooms in Reno & Sparks, NV | Sierra High Mushrooms',
    },
    {
      name: 'description',
      content:
        'Wholesale gourmet mushrooms for restaurants in Reno, Sparks and Northern Nevada: oyster, lion\u2019s mane, king trumpet and shiitake, grown to order in Sparks and delivered weekly. Free samples for kitchens.',
    },
    {rel: 'canonical', href: '/wholesale/mushrooms'},
  ];
};

export default function WholesaleMushrooms() {
  const nonce = useNonce();

  return (
    <div>
      <div className={styles.header}>
        <div className="wrap">
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link> / <Link to="/wholesale">Wholesale</Link>{' '}
            / Mushrooms
          </div>
          <h1 className={styles.title}>
            Wholesale Mushrooms for Reno &amp; Sparks Restaurants
          </h1>
          <p className={styles.lede}>
            We grow specialty gourmet mushrooms at our farm in Sparks, Nevada
            and deliver them wholesale to restaurants, caterers and markets
            across Reno-Sparks and Northern Nevada, cut the same week they
            reach your kitchen instead of shipped in from out of state.
          </p>
          <div className={styles.ctaRow}>
            <Link to="/availability" className={styles.cta}>
              Plan Your Harvest &rarr;
            </Link>
          </div>
        </div>
      </div>

      <div className="wrap section-padding">
        <div className={styles.section}>
          <h2>Grown to order, not held in a walk-in</h2>
          <p>
            Most wholesale mushrooms travel for days before they are sold.
            Ours are planned around your menu. Chefs use our{' '}
            <Link to="/availability">Plan Your Harvest</Link> board to pick
            strains, set a rough weekly volume, and choose a one-time trial
            or a standing weekly order. We inoculate and grow against that
            demand, so harvests land when your kitchen actually needs them.
          </p>
          <div className={styles.pointList}>
            <div className={styles.point}>
              <span className={styles.pointIcon}>&#10003;</span>
              <span>Weekly delivery route across Reno and Sparks, with Carson City, Truckee and Lake Tahoe served on the regional route</span>
            </div>
            <div className={styles.point}>
              <span className={styles.pointIcon}>&#10003;</span>
              <span>Free samples for kitchens evaluating a local supplier</span>
            </div>
            <div className={styles.point}>
              <span className={styles.pointIcon}>&#10003;</span>
              <span>No minimum commitment to start a conversation or a trial order</span>
            </div>
            <div className={styles.point}>
              <span className={styles.pointIcon}>&#10003;</span>
              <span>Nevada producer certified, family operated, packed to order in Sparks</span>
            </div>
          </div>

          <h2>Wholesale varieties we grow</h2>
          <p>
            The working catalog covers blue and pink oyster, lion&rsquo;s
            mane, king trumpet, shiitake, chestnut, golden oyster and enoki,
            plus seasonal specialty varieties. Availability shifts with what
            is flushing, and lead times run from a few weeks for
            fast-fruiting oysters to longer for slow varieties, which is
            exactly why the grown-to-order board exists. See current strains
            and lead times on{' '}
            <Link to="/availability">Mushrooms We Grow</Link>.
          </p>

          <h2>Who buys our mushrooms wholesale</h2>
          <p>
            Restaurants and chef-driven kitchens in Reno and Sparks, caterers,
            and regional food hubs and markets, including our partners at
            Tahoe Food Hub. If you are further out in Northern Nevada, ask:
            if we can keep it fresh on the route, we will say so honestly,
            and if we cannot, we will say that too. Delivery detail by city
            is on our <Link to="/service-areas">service areas</Link> pages.
          </p>

          <h2>Also on the truck: fresh basil</h2>
          <p>
            The same weekly route carries the fresh Hawaiian sweet and Thai
            basil we distribute, so most kitchens take both from one local
            supplier and one delivery. See{' '}
            <Link to="/wholesale/basil">wholesale basil</Link> for how that
            program works.
          </p>
        </div>

        <div className={styles.callout}>
          <div className={styles.calloutTitle}>Start with a sample</div>
          <p className={styles.calloutBody}>
            Tell us what your kitchen runs through in a week and we will plan
            a trial harvest and drop samples at no cost, with no standing
            order required.
          </p>
          <Link to="/availability" className={styles.cta}>
            Plan Your Harvest &rarr;
          </Link>
        </div>
      </div>

      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Wholesale gourmet mushroom supply for restaurants',
            provider: {'@id': 'https://sierrahighmushrooms.com/#business'},
            areaServed: [
              {'@type': 'City', name: 'Reno, NV'},
              {'@type': 'City', name: 'Sparks, NV'},
              {'@type': 'City', name: 'Carson City, NV'},
              {'@type': 'City', name: 'Truckee, CA'},
            ],
            url: 'https://sierrahighmushrooms.com/wholesale/mushrooms',
          }),
        }}
      />
    </div>
  );
}
