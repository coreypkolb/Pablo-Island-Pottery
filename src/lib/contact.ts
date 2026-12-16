/**
 * The "Looking for something you saw?" form on the gallery. Messages are
 * meant to go to Jill's email (agreed with Jill, 2026-12-16).
 *
 * NOT CONNECTED YET. The site is static, so a form needs a service that
 * receives the post and emails it on (most hosts offer one, or a service
 * like Formspree). That waits on two IT tasks:
 *   1. Set up CONTACT_EMAIL (the mailbox doesn't exist yet).
 *   2. Choose the launch host or a form service, and put its address in
 *      FORM_ENDPOINT. Ask Corey before adding a service.
 * Until FORM_ENDPOINT is set, the form shows a "not connected" note and
 * sending it does nothing but say so.
 */
export const CONTACT_EMAIL = 'jill@pabloislandpottery.com';

/** Where the form posts. Empty = not connected yet. */
export const FORM_ENDPOINT = '';

export const FORM_IS_CONNECTED = FORM_ENDPOINT !== '';
