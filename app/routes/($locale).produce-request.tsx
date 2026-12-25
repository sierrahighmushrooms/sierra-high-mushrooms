import {Link, data, useFetcher, useLoaderData} from 'react-router';
import {Button} from '~/components/Button';
import {ScrollReveal} from '~/components/ScrollReveal';
import {SpamGuardFields} from '~/components/SpamGuardFields';
import {Turnstile} from '~/components/Turnstile';
import styles from '~/components/ContentPage.module.css';
import type {Route} from './+types/produce-request';
import {CUSTOMER_TYPES, PRODUCE_ITEMS} from '~/lib/produce-data';
import {renderRows, sendNotificationEmail} from '~/lib/send-email';
import {checkSpamGuards} from '~/lib/spam-guard';

export type ActionResponse = {
  success: boolean;
  error?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(form: FormData, name: string, maxLength = 500) {
  return String(form.get(name) || '')
    .trim()
    .slice(0, maxLength);
}

export async function action({request, context}: Route.ActionArgs) {
  if (request.method !== 'POST') {
    return data({success: false, error: 'Method not allowed'}, {status: 405});
  }

  const form = await request.formData();

  // Hidden field real visitors never fill in; bots do. Pretend it worked.
  if (field(form, 'website')) {
    return data({success: true});
  }

  const env = context.env as unknown as Record<string, string | undefined>;

  const guard = await checkSpamGuards(form, env, request);
  if (guard.verdict === 'drop') {
    // Bot (honeypot filled or submitted impossibly fast): fake success
    return data({success: true});
  }
  if (guard.verdict === 'reject') {
    return data({success: false, error: guard.error}, {status: 400});
  }

  const customerType = field(form, 'customerType');
  const businessName = field(form, 'businessName');
  const contactName = field(form, 'contactName');
  const email = field(form, 'email');
  const phone = field(form, 'phone', 50);
  const quantity = field(form, 'quantity');
  const notes = field(form, 'notes', 2000);

  const validNames = new Set(PRODUCE_ITEMS.map((item) => item.name));
  const products = form
    .getAll('products')
    .map((value) => String(value))
    .filter((value) => validNames.has(value));

  const isBusiness = customerType === CUSTOMER_TYPES[0];

  if (
    !(CUSTOMER_TYPES as readonly string[]).includes(customerType) ||
    !contactName ||
    !email ||
    products.length === 0 ||
    (isBusiness && !businessName)
  ) {
    return data(
      {
        success: false,
        error: 'Please choose at least one product and fill in all required fields.',
      },
      {status: 400},
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return data(
      {success: false, error: 'Please enter a valid email address.'},
      {status: 400},
    );
  }

  const rows: Array<[string, string]> = [
    ['Requested', products.join(', ')],
    ['Customer type', customerType],
    ['Business', isBusiness ? businessName : '—'],
    ['Contact', contactName],
    ['Email', email],
    ['Phone', phone || '—'],
    ['Quantity', quantity || '—'],
    ['Notes', notes || '—'],
  ];

  const result = await sendNotificationEmail({
    env,
    subject: `Produce request: ${products.join(', ')} — ${
      isBusiness ? businessName : contactName
    }`,
    html: renderRows('New fresh produce request', rows),
    replyTo: email,
  });

  if (!result.ok) {
    return data({success: false, error: result.error}, {status: result.status});
  }

  return data({success: true});
}

export const meta: Route.MetaFunction = () => {
  return [
    {title: 'Request Fresh Produce | Sierra High Mushrooms'},
    {
      name: 'description',
      content:
        'Request fresh sweet basil or Thai basil from Sierra High Mushrooms in Sparks, Nevada. Restaurants, businesses, and home consumers welcome.',
    },
  ];
};

export function loader() {
  // Stamps the form render time for the anti-spam timing check
  return {formStartedAt: Date.now()};
}

export default function ProduceRequest() {
  const {formStartedAt} = useLoaderData<typeof loader>();
  const fetcher = useFetcher<ActionResponse>();
  const isSubmitting = fetcher.state !== 'idle';
  const submitted = fetcher.data?.success === true;
  const submitError =
    fetcher.data?.success === false ? fetcher.data.error : null;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="wrap">
          <div className={styles.breadcrumb}>
            <Link to="/">Home</Link> / Request Fresh Produce
          </div>
          <h1 className={styles.title}>
            Fresh basil, <em>cut to order</em>.
          </h1>
          <p className={styles.lede}>
            Tell us what you need and how much. We harvest and pack to order
            in Sparks, Nevada, and reply with availability and pricing,
            usually the same day.
          </p>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.bodyGrid}>
          <ScrollReveal>
            <div className={styles.formCard}>
              {submitted ? (
                <div className={styles.successMessage}>
                  <h3>Request sent</h3>
                  <p>
                    Thanks, we&rsquo;ll reply with availability and pricing,
                    usually the same day.
                  </p>
                </div>
              ) : (
                <fetcher.Form method="post">
                  <div className={styles.field}>
                    <label htmlFor="customerType">I am a</label>
                    <select
                      id="customerType"
                      name="customerType"
                      defaultValue={CUSTOMER_TYPES[0]}
                    >
                      {CUSTOMER_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.field}>
                    <fieldset>
                      <legend>What would you like?</legend>
                      {PRODUCE_ITEMS.map((item) => (
                        <label key={item.id}>
                          <input
                            type="checkbox"
                            name="products"
                            value={item.name}
                          />{' '}
                          <span>
                            <strong>{item.name}</strong>
                            <br />
                            {item.description}
                          </span>
                        </label>
                      ))}
                    </fieldset>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="businessName">
                      Business name (restaurants and businesses)
                    </label>
                    <input id="businessName" name="businessName" type="text" />
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label htmlFor="contactName">Your name</label>
                      <input
                        id="contactName"
                        name="contactName"
                        type="text"
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="email">Email</label>
                      <input id="email" name="email" type="email" required />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label htmlFor="phone">Phone (optional)</label>
                      <input id="phone" name="phone" type="tel" />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="quantity">Quantity</label>
                      <input
                        id="quantity"
                        name="quantity"
                        type="text"
                        placeholder="e.g. 10 lb weekly"
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="notes">Notes (optional)</label>
                    <textarea id="notes" name="notes" rows={4} />
                  </div>

                  <div
                    aria-hidden="true"
                    style={{position: 'absolute', left: '-9999px'}}
                  >
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {submitError && (
                    <p className={styles.formError} role="alert">
                      {submitError}
                    </p>
                  )}

                  <SpamGuardFields startedAt={formStartedAt} />
                  <Turnstile />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className={styles.submitButton}
                    isLoading={isSubmitting}
                  >
                    Send request
                  </Button>

                  <p className={styles.formFooter}>
                    We reply to every request, usually the same day.
                  </p>
                </fetcher.Form>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className={styles.factPanel}>
              <div className={styles.factPanelTitle}>How it works</div>
              <div className={styles.factRow}>
                <span>BASED IN</span>
                <span>Sparks, Nevada</span>
              </div>
              <div className={styles.factRow}>
                <span>HARVEST</span>
                <span>Cut to order</span>
              </div>
              <div className={styles.factRow}>
                <span>DELIVERY</span>
                <span>Weekly routes, Reno and Sparks</span>
              </div>
            </div>

            <div className={styles.detailList}>
              <div className={styles.detail}>
                <span className={styles.detailLabel}>Restaurants</span>
                <span className={styles.detailValue}>
                  Standing weekly orders get priority at harvest. Tell us
                  your usual quantity in the notes and we will set it up.
                </span>
              </div>
              <div className={styles.detail}>
                <span className={styles.detailLabel}>Home consumers</span>
                <span className={styles.detailValue}>
                  Smaller amounts are fine when the harvest allows. Send the
                  request and we will confirm what is available this week.
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
