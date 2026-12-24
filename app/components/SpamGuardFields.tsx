import {HONEYPOT_FIELD, STARTED_AT_FIELD} from '~/lib/spam-guard';

/**
 * Hidden anti-spam fields shared by the inquiry forms: a honeypot text
 * field people never see (bots fill it in) and the loader-stamped
 * render time used by the timing check. Rendered inside the <form>;
 * the server-side checks live in checkSpamGuards (~/lib/spam-guard).
 */
export function SpamGuardFields({startedAt}: {startedAt: number}) {
  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-9999px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
        }}
      >
        <label htmlFor="company-website">Company website</label>
        <input
          id="company-website"
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <input type="hidden" name={STARTED_AT_FIELD} value={startedAt} />
    </>
  );
}
