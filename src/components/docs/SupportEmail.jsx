import React, { useEffect, useState } from 'react';

// The support address, encoded the way the footer and the main site encode it (each character's
// code in base 36, reversed), so the page and its bundle hold no readable part of it. The browser
// decodes it once the page has loaded.
const USER = '38.36.33.34.34.39.37';
const DOMAIN = '2t.2r.2p.34.37.1a.2p.2x.37.2p.38.32.2p.30.34';

const show = (part) =>
  part
    .split('.')
    .map((code) => String.fromCodePoint(Number.parseInt(code, 36)))
    .reverse()
    .join('');

/** The support address as a mail link, joined in the browser. Usable in any doc as `<SupportEmail />`. */
export default function SupportEmail() {
  const [email, setEmail] = useState(null);
  useEffect(() => setEmail(`${show(USER)}@${show(DOMAIN)}`), []);
  return email ? <a href={`mailto:${email}`}>{email}</a> : <span>…</span>;
}
