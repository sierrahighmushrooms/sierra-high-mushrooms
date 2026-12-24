import {useState, useRef, useCallback} from 'react';
import {data, Link, useLoaderData} from 'react-router';
import type {Route} from './+types/availability';
import {AvailabilityHeader} from '~/components/AvailabilityHeader';
import {HarvestBoardTable} from '~/components/HarvestBoardTable';
import {StickyRequestBar} from '~/components/StickyRequestBar';
import {AvailabilityInquiry} from '~/components/AvailabilityInquiry';
import {HARVEST_BOARD} from '~/lib/harvest-data';
import {renderRows, sendNotificationEmail} from '~/lib/send-email';
import {checkSpamGuards} from '~/lib/spam-guard';

export const meta: Route.MetaFunction = () => {
  return [
    {title: 'Plan Your Harvest | Sierra High Mushrooms'},
    {
      name: 'description',
      content:
        'Choose the mushrooms your kitchen wants to work with and tell us the volume and frequency you need. We plan production around customer demand.',
    },
  ];
};

export type ActionResponse = {
  success: boolean;
  error?: string;
};

export function loader() {
  // Stamps the form render time for the anti-spam timing check
  return {formStartedAt: Date.now()};
}

export async function action({
  request,
  context,
}: Route.ActionArgs): Promise<Response> {
  if (request.method !== 'POST') {
    return data({success: false, error: 'Method not allowed'}, {status: 405});
  }

  const env = context.env as unknown as Record<string, string | undefined>;
  const form = await request.formData();

  const guard = await checkSpamGuards(form, env, request);
  if (guard.verdict === 'drop') {
    // Bot (honeypot filled or submitted impossibly fast): fake success
    return data({success: true});
  }
  if (guard.verdict === 'reject') {
    return data({success: false, error: guard.error}, {status: 400});
  }

  const businessName = String(form.get('businessName') || '').trim();
  const contactName = String(form.get('contactName') || '').trim();
  const email = String(form.get('email') || '').trim();
  const phone = String(form.get('phone') || '').trim();
  const city = String(form.get('city') || '').trim();
  const weeklyVolume = String(form.get('weeklyVolume') || '').trim();
  const frequency = String(form.get('frequency') || '').trim();
  const notes = String(form.get('notes') || '').trim();
  const interestedIn = String(form.get('interestedIn') || '').trim();

  if (!businessName || !contactName || !email || !city) {
    return data(
      {success: false, error: 'Please fill in all required fields.'},
      {status: 400},
    );
  }

  const rows: Array<[string, string]> = [
    ['Business', businessName],
    ['Contact', contactName],
    ['Email', email],
    ['Phone', phone || '—'],
    ['City', city],
    ['Weekly volume', weeklyVolume || '—'],
    ['Frequency', frequency || '—'],
    ['Interested in', interestedIn || '—'],
    ['Notes', notes || '—'],
  ];

  const result = await sendNotificationEmail({
    env,
    subject: `Availability request from ${businessName}`,
    html: renderRows('New availability request', rows),
    replyTo: email,
  });

  if (!result.ok) {
    return data({success: false, error: result.error}, {status: result.status});
  }

  return data({success: true});
}

export default function Availability() {
  const {formStartedAt} = useLoaderData<typeof loader>();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const inquiryRef = useRef<HTMLDivElement>(null);

  const toggleItem = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const scrollToInquiry = useCallback(() => {
    inquiryRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  const selectedItems = HARVEST_BOARD.filter((item) =>
    selectedIds.has(item.id),
  );

  return (
    <>
      <AvailabilityHeader />

      <div className="wrap">
        <p
          style={{
            fontSize: '13px',
            color: 'var(--color-muted)',
            marginTop: 'var(--spacing-lg)',
          }}
        >
          Serving Reno, Sparks, Carson City, Truckee and Lake Tahoe &mdash;
          see <Link to="/service-areas">delivery details by area</Link>.
        </p>
        <div className="section-padding">
          <HarvestBoardTable selectedIds={selectedIds} onToggle={toggleItem} />
        </div>
      </div>

      <AvailabilityInquiry
        ref={inquiryRef}
        selectedItems={selectedItems}
        onRemoveItem={removeItem}
        formStartedAt={formStartedAt}
      />

      <StickyRequestBar
        selectedItems={selectedItems}
        onClear={clearSelection}
        onRequest={scrollToInquiry}
        anchorRef={inquiryRef}
      />
    </>
  );
}
