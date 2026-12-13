import {Link} from 'react-router';
import {useNonce} from '@shopify/hydrogen';
import type {Route} from './+types/($locale).wholesale.basil';
import styles from '~/components/ServiceArea.module.css';

export const meta: Route.MetaFunction = () => {
  return [
    {
      title:
        'Wholesale Basil in Reno & Sparks, NV | Sweet & Thai Basil | Sierra High Mushrooms',
    },
    {
      name: 'description',
      content:
        'Wholesale fresh basil for Reno and Sparks restaurants: Hawaiian sweet basil and Thai basil flown in weekly and delivered on our local route. Weekly standing orders and samples for kitchens.',
    },
    {rel: 'canonical', href: '/wholesale/basil'},
  ];
};

export default function WholesaleBasil() {
  const nonce = useNonce();

  return (
    <div>
      <div className={styles.header}>
        <div className="wrap">
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link> / <Link to="/wholesale">Wholesale</Link>{' '}
            / Basil
          </div>
          <h1 className={styles.title}>
            Wholesale Fresh Basil for Reno &amp; Sparks Restaurants
          </h1>
          <p className={styles.lede}>
            Fresh sweet basil and Thai basil, sourced from Hawaii and flown
            in weekly, then delivered to restaurants across Reno and Sparks
            on the same local route as our farm-grown mushrooms. One weekly
            order, one delivery, no distributor middleman.
          </p>
          <div className={styles.ctaRow}>
            <Link to="/collections/fresh-produce" className={styles.cta}>
              Request Fresh Basil &rarr;
            </Link>
          </div>
        </div>
      </div>

      <div className="wrap section-padding">
        <div className={styles.section}>
          <h2>Two basils, sourced for kitchens</h2>
          <p>
            We distribute two varieties, chosen because they are what local
            kitchens actually order every week. Our basil is sourced, not
            grown on our Sparks farm: it comes in by air from Hawaii, which
            is how it stays genuinely fresh in the high desert instead of
            arriving tired after a week in a truck.
          </p>
          <div className={styles.pointList}>
            <div className={styles.point}>
              <span className={styles.pointIcon}>&#10003;</span>
              <span><strong>Sweet basil:</strong> Hawaiian sweet basil for Italian kitchens, pesto, pizza and plating, ordered by the pound on a weekly standing order</span>
            </div>
            <div className={styles.point}>
              <span className={styles.pointIcon}>&#10003;</span>
              <span><strong>Thai basil:</strong> fresh Thai basil for pho, curries and Southeast Asian menus, the variety most broadline distributors substitute or short</span>
            </div>
            <div className={styles.point}>
              <span className={styles.pointIcon}>&#10003;</span>
              <span>Flown in weekly and delivered on our Reno-Sparks route, counted and packed by variety for each kitchen</span>
            </div>
            <div className={styles.point}>
              <span className={styles.pointIcon}>&#10003;</span>
              <span>Standing weekly orders with the flexibility to adjust quantity week to week</span>
            </div>
          </div>

          <h2>Why kitchens switch their basil to us</h2>
          <p>
            Basil is the herb that shows its age first: blackened edges,
            wilted leaves and shorted cases are the usual story with a big
            distributor. Because our basil flies in weekly for a defined
            local route, it is ordered against real kitchen demand, handled
            once, and delivered by the same people who answer the phone when
            something needs to change. If a week runs short, you hear it
            from us before delivery day, not at the back door.
          </p>

          <h2>How ordering works</h2>
          <p>
            Use the basil request form on our{' '}
            <Link to="/collections/fresh-produce">Fresh Produce</Link> page:
            pick sweet basil, Thai basil or both, tell us roughly how much
            your kitchen uses, and we reply with current availability and
            wholesale pricing. Most accounts settle into a standing weekly
            quantity and adjust as the menu changes. Basil rides the same
            delivery route as our{' '}
            <Link to="/wholesale/mushrooms">wholesale mushrooms</Link>, and
            delivery detail by city is on our{' '}
            <Link to="/service-areas">service areas</Link> pages.
          </p>
        </div>

        <div className={styles.callout}>
          <div className={styles.calloutTitle}>Get this week&rsquo;s basil pricing</div>
          <p className={styles.calloutBody}>
            Send a basil request with your weekly volume and we will reply
            with availability and pricing, usually the same day.
          </p>
          <Link to="/collections/fresh-produce" className={styles.cta}>
            Request Fresh Basil &rarr;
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
            serviceType: 'Wholesale fresh basil supply for restaurants',
            provider: {'@id': 'https://sierrahighmushrooms.com/#business'},
            areaServed: [
              {'@type': 'City', name: 'Reno, NV'},
              {'@type': 'City', name: 'Sparks, NV'},
              {'@type': 'City', name: 'Carson City, NV'},
              {'@type': 'City', name: 'Truckee, CA'},
            ],
            url: 'https://sierrahighmushrooms.com/wholesale/basil',
          }),
        }}
      />
    </div>
  );
}
