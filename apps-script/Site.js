/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * LVI Jomutek Oy: mirrors the quote form (src/forms.ts → quoteForm). The unit test
 * apps-script/site-sync.test.ts fails if these fields drift from the frontend form.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'contact',
  name: 'LVI Jomutek Oy',
  senderName: 'LVI Jomutek – tarjouspyyntölomake',
  subjectPrefix: 'Uusi tarjouspyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#2B2871',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    {
      key: 'customer',
      label: 'Kuka olet?',
      required: true,
      max: 200,
      options: { rakennusliike: 'Rakennusliike tai pääurakoitsija', taloyhtio: 'Taloyhtiö tai isännöitsijä', yritys: 'Yritys tai julkinen tilaaja', koti: 'Omakotitalo tai mökki' },
    },
    {
      key: 'service',
      label: 'Mitä tarjous koskee?',
      required: true,
      max: 200,
      options: {
        putkiurakointi: 'Putkiurakointi tai putkiremontti',
        ilmanvaihto: 'Ilmanvaihtourakointi',
        kvr: 'KVR-urakka (suunnittelu ja toteutus)',
        ilmalampopumppu: 'Ilmalämpöpumppu',
        huolto: 'Huolto tai huoltosopimus',
        peltityot: 'Peltityöt (Joen Peltipaja)',
        muu: 'Muu tai en ole varma',
      },
    },
    { key: 'message', label: 'Kerro hankkeesta', required: true, min: 10, max: 3000, type: 'long' },
    { key: 'location', label: 'Kohteen paikkakunta', max: 120 },
    { key: 'schedule', label: 'Toivottu aikataulu', max: 120 },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'company', label: 'Yritys tai taloyhtiö', max: 120 },
    { key: 'email', label: 'Sähköposti', required: true, max: 120, type: 'email' },
    { key: 'phone', label: 'Puhelinnumero', max: 30, type: 'phone' },
  ],
}
