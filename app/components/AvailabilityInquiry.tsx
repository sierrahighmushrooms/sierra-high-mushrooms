import {forwardRef} from 'react';
import {useFetcher} from 'react-router';
import {Button} from './Button';
import {SpamGuardFields} from './SpamGuardFields';
import {Turnstile} from './Turnstile';
import {CITY_OPTIONS, type HarvestItem} from '~/lib/harvest-data';
import type {ActionResponse} from '~/routes/($locale).availability';
import styles from './AvailabilityInquiry.module.css';

interface AvailabilityInquiryProps {
  selectedItems: HarvestItem[];
  onRemoveItem: (id: string) => void;
  formStartedAt: number;
}

const TRUST_POINTS = [
  'No account needed to ask',
  'Samples are free for Reno/Sparks kitchens',
  'No minimum to start',
  "You'll hear from a person, usually same day",
  'Licensed Nevada producer — Certificate #5868',
];

export const AvailabilityInquiry = forwardRef<
  HTMLDivElement,
  AvailabilityInquiryProps
>(function AvailabilityInquiry({selectedItems, onRemoveItem, formStartedAt}, ref) {
  const fetcher = useFetcher<ActionResponse>();
  const isSubmitting = fetcher.state !== 'idle';
  const submitted = fetcher.data?.success === true;
  const submitError =
    fetcher.data?.success === false ? fetcher.data.error : null;

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={styles.copy}>
          <h2>How ordering works</h2>
          <div className={styles.pointList}>
            {TRUST_POINTS.map((point) => (
              <div key={point} className={styles.point}>
                <span className={styles.pointIcon}>✓</span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.formCard}>
          {submitted ? (
            <div className={styles.successMessage}>
              <h3>Request sent</h3>
              <p>
                We&rsquo;ll reply with production timing and pricing &mdash;
                usually the same day.
              </p>
            </div>
          ) : (
            <fetcher.Form method="post">
              <input
                type="hidden"
                name="interestedIn"
                value={selectedItems.map((item) => item.variety).join(', ')}
              />
              <div className={styles.chipsSection}>
                <span className={styles.chipsLabel}>Interested in</span>
                {selectedItems.length === 0 ? (
                  <span className={styles.chipsEmpty}>
                    Select items from the board above, or just tell us what
                    you need below.
                  </span>
                ) : (
                  <div className={styles.chipsList}>
                    {selectedItems.map((item) => (
                      <span
                        key={item.id}
                        className={`${styles.chip} ${
                          item.seasonal ? styles.chipSeasonal : ''
                        }`}
                      >
                        {item.variety}
                        {item.seasonal && (
                          <span className={styles.chipTag}>seasonal</span>
                        )}
                        <button
                          type="button"
                          className={styles.chipRemove}
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.variety}`}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="business-name">Restaurant/business name</label>
                  <input
                    id="business-name"
                    name="businessName"
                    type="text"
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-name">Your name</label>
                  <input id="contact-name" name="contactName" type="text" required />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required />
                </div>
                <div className={styles.field}>
                  <label htmlFor="phone">
                    Phone <span className="optional">(optional)</span>
                  </label>
                  <input id="phone" name="phone" type="tel" />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="city">City</label>
                <select id="city" name="city" required defaultValue="">
                  <option value="" disabled>
                    Select a city
                  </option>
                  {CITY_OPTIONS.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="weekly-volume">
                    Rough weekly volume{' '}
                    <span className="optional">(optional)</span>
                  </label>
                  <input id="weekly-volume" name="weeklyVolume" type="text" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="frequency">
                    Frequency <span className="optional">(optional)</span>
                  </label>
                  <select id="frequency" name="frequency" defaultValue="">
                    <option value="" disabled>
                      Select frequency
                    </option>
                    <option value="One-time order">One-time order</option>
                    <option value="Weekly standing order">
                      Weekly standing order
                    </option>
                    <option value="Every 2 weeks">Every 2 weeks</option>
                    <option value="Monthly">Monthly</option>
                    <option value="On demand / as needed">
                      On demand / as needed
                    </option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="notes">
                  Anything else <span className="optional">(optional)</span>
                </label>
                <textarea id="notes" name="notes" rows={3} />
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
                We&rsquo;ll reply with production timing and pricing &mdash;
                usually the same day.
              </p>
            </fetcher.Form>
          )}
        </div>
      </div>
    </section>
  );
});
