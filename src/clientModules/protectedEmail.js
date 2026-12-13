// Mail links put together in the browser (PLA-724): the built HTML carries the address as two
// encoded data attributes (docusaurus.config.ts hideEmailPart, the main site's splitEmail encoding)
// and no `mailto:`, so a scraper reading the HTML finds no address and no readable part of one.
const show = (part) =>
  part
    .split('.')
    .map((code) => String.fromCodePoint(Number.parseInt(code, 36)))
    .reverse()
    .join('');

function fill() {
  for (const el of document.querySelectorAll('a[data-email-user][data-email-domain]')) {
    const email = `${show(el.dataset.emailUser)}@${show(el.dataset.emailDomain)}`;
    el.href = `mailto:${email}`;
    el.textContent = email;
  }
}

export function onRouteDidUpdate() {
  if (typeof document !== 'undefined') fill();
}
