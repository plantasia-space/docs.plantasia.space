import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useHistory, useLocation } from '@docusaurus/router';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { Button, Drawer, DrawerContent, DrawerTitle, FloatingDock, Orchidea, OrchideaChat, OrchideaChatFeed, OrchideaChatWait, OrchideaChatMessage } from 'plantasia.space-design/react';
import { createAssistant, createEventStream, createRelayRequest, createSiteTransport, createUndoGroups } from 'plantasia.space-orchidea/assistant';
import { AssistantPanel } from 'plantasia.space-orchidea/assistant/react';
import { createDocsRegistry } from './capabilities';
import { useDocsAssistantAccess } from './DocsAssistantProvider';


/** Phone width (the site's own phone breakpoint): Orchidea opens in a bottom sheet there (PLA-731). */
const PHONE = '(max-width: 767px)';
function subscribePhone(onChange: () => void) {
  const media = window.matchMedia(PHONE);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}
const usePhone = () => useSyncExternalStore(subscribePhone, () => window.matchMedia(PHONE).matches, () => false);

export default function DocsAssistant({ base }: { base: string }) {
  const access = useDocsAssistantAccess();
  const state = useSyncExternalStore(access.subscribe, access.getSnapshot, access.getSnapshot);
  const [open, setOpen] = useState(false);
  const [appLink, setAppLink] = useState<string | null>(null);
  const [mode, setMode] = useState(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  useEffect(() => {
    const observer = new MutationObserver(() => setMode(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);
  const location = useLocation();
  const history = useHistory();
  // `siteConfig.url`: the public docs, where a help page's address always points, even locally.
  const { i18n: { currentLocale: locale, defaultLocale }, siteConfig: { url: publicDocs, customFields } } = useDocusaurusContext();
  const eventsBase = String(customFields?.eventsBase ?? '');
  const current = useRef({ location, locale });
  current.current = { location, locale };
  const assistant = useMemo(() => {
    let initialConfig = true;
    const fetcher: typeof fetch = async (input, init) => {
      if (initialConfig && String(input).includes('/api/orchidea/config?')) {
        initialConfig = false;
        const cached = access.getSnapshot();
        if (cached.status === 'ready' && cached.config) return Response.json(cached.config);
      }
      const response = await fetch(input, init);
      if (response.status === 401) access.signedOut();
      return response;
    };
    // The person's event stream (the session cookie, as root's), paired with root's address in the
    // site config: a step is answered there, never in one long call. None configured: steps are read back.
    const events = eventsBase ? createEventStream({ url: `${eventsBase.replace(/\/+$/, '')}/v1/events` }) : null;
    const transport = createSiteTransport({ app: 'docs', base, fetch: fetcher, events });
    // One undo per request: the platform writes' reverses (docs has no document of its own). Made
    // again when the session changes, so a reverse never runs for someone other than who wrote it.
    const undo = createUndoGroups();
    const registry = createDocsRegistry({
      docsOrigin: window.location.origin, rootOrigin: base,
      page: () => ({ path: current.current.location.pathname, title: document.title }),
      offerAppLink: setAppLink,
      studio: {
        route: transport,
        // Root's edit address: it checks the Orbiter, then hands the token on to the Studio.
        // Root's pages: an Orbiter's or an audio's edit address (no id: "new"), a World's Studio new-clip page.
        studioHref: (entity, token) => {
          const query = token ? `?handoff=${encodeURIComponent(token)}` : '';
          const path = entity.type === 'world' && entity.id
            ? `/${current.current.locale}/entangled-world/${encodeURIComponent(entity.id)}/studio/new${query}`
            : `/${current.current.locale}/create/${entity.type}/${entity.id ? encodeURIComponent(entity.id) : 'new'}${query}`;
          return new URL(path, base).href;
        },
        go: (href) => window.location.assign(href),
        pricingHref: () => new URL(`/${current.current.locale}/pricing`, base).href,
      },
      navigate: (url) => { const target = new URL(url); history.push(target.pathname + target.search + target.hash); },
      // Through root's one relay for the platform calls: root's other routes never take docs.
      request: createRelayRequest({ base, fetch: fetcher }),
      locale: () => current.current.locale,
      read: async (url) => {
        const response = await fetch(url, { credentials: 'omit' });
        if (!response.ok) throw new Error('Documentation page unavailable');
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        const article = page.querySelector('article');
        if (!article) throw new Error('This is not a documentation page');
        article.querySelectorAll('script, style, iframe, nav').forEach((node) => node.remove());
        return (article.textContent ?? '').replace(/\s+/g, ' ').trim();
      },
      search: async (query) => {
        const { searchByWorker } = await import('@easyops-cn/docusaurus-search-local/dist/client/client/theme/searchByWorker');
        const prefix = current.current.locale === defaultLocale ? '/' : `/${current.current.locale}/`;
        const results = await searchByWorker(prefix, undefined, query, 8);
        return results.map((hit) => ({ title: hit.page?.t ?? hit.document.t, url: hit.document.u, excerpt: hit.document.t }));
      },
    }, undo);
    // A docs page is read whole: results up to 6000 characters, where the Studios keep the default.
    return createAssistant({ app: 'docs', registry, resultChars: 6000, history: undo.history,
      context: () => ({ page: current.current.location.pathname, title: document.title, locale: current.current.locale }),
      transport,
    });
  }, [access, base, defaultLocale, eventsBase, history, state.account]);
  // Welcome by name (from the config), with one short line picked per panel.
  const name = (state.config as { person?: { name?: string | null } } | null)?.person?.name ?? '';
  const [prompt] = useState(() => Math.floor(Math.random() * 4));
  const prompts = [
    translate({ id: 'orchidea.prompt.looking', message: 'What are you looking for?' }),
    translate({ id: 'orchidea.prompt.docs', message: 'Ask me about the docs.' }),
    translate({ id: 'orchidea.prompt.help', message: 'What can I help with?' }),
    translate({ id: 'orchidea.prompt.anything', message: 'Ask me anything.' }),
  ];
  // The name in bold; its own Markdown characters are dropped so they cannot reshape the line.
  const bold = name.replace(/[*_`[\]]/g, '');
  const hello = bold
    ? translate({ id: 'orchidea.helloName', message: 'Hi {name}!' }, { name: `**${bold}**` })
    : translate({ id: 'orchidea.hello', message: 'Hi!' });
  const greeting = `${hello} ${prompts[prompt]}`;
  const labels = useMemo(() => ({ greeting }), [greeting]);
  const returnTo = window.location.href;
  const link = (path: string) => { const url = new URL(`/${locale}/${path}`, base); url.searchParams.set('redirectTo', returnTo); return url.href; };
  const phone = usePhone();
  const toggle = () => { setOpen(!open); if (!open) void access.load(); };
  const chat = (layout: 'panel' | 'window') => <>
          {state.status === 'unknown' || state.status === 'loading' || state.status === 'failed' ? <OrchideaChat layout={layout}><OrchideaChatFeed>
            {state.status === 'failed' ? <OrchideaChatMessage from="orchidea">{translate({ id: 'orchidea.failed', message: 'Orchidea could not load.' })} <Button variant="link" onClick={() => void access.load()}>{translate({ id: 'orchidea.retry', message: 'Try again' })}</Button></OrchideaChatMessage> : <OrchideaChatWait>{translate({ id: 'orchidea.loading', message: 'Loading Orchidea' })}</OrchideaChatWait>}
          </OrchideaChatFeed></OrchideaChat> : <AssistantPanel assistant={assistant} account={state.account}
            signInHref={link('auth/login')} pricingHref={new URL(`/${locale}/pricing`, base).href} creditsHref={new URL(`/${locale}/credits`, base).href}
            locale={locale} surface="docs" layout={layout} labels={labels} portalClassName="orchidea-docs-portal" linkOrigins={[window.location.origin, base, new URL(publicDocs).origin]} onClose={() => setOpen(false)}
            style={layout === 'window' ? { width: 'min(380px, calc(100vw - 32px))', height: 'min(620px, calc(100dvh - 160px), var(--floating-dock-room, 100dvh))' } : undefined} />}
          {appLink && state.account ? <Button asChild><a href={appLink}>{translate({ id: 'orchidea.openInApp', message: 'Open in the app' })}</a></Button> : null}
        </>;
  return <div className={`orchidea-docs-host ${mode}`}>
    {/* Docked at the foot of the docs sidebar (its home) where there is one; elsewhere and on phones,
        the bottom-left corner is its home. Drag it anywhere; drop it back on the home, or press the
        dot left there, to dock it. On phones the chat opens in a bottom sheet, not by the button. */}
    <FloatingDock storageKey="docs.orchidea.dock" home="docs-orchidea" defaultCorner="bottom-left" homeLabel={translate({ id: 'orchidea.bringBack', message: 'Bring Orchidea back' })} placement="free" bottomClearance="8px" topClearance="72px">
      {(corner) => <div style={{ display: 'flex', flexDirection: corner.startsWith('bottom') ? 'column-reverse' : 'column', alignItems: corner.endsWith('right') ? 'flex-end' : 'flex-start', gap: 8 }}>
        <Button variant="ghost" size="icon" data-floating-dock-handle aria-label={translate({ id: 'orchidea.ask', message: 'Ask Orchidea' })} aria-expanded={open} className="orchidea-docs-dock-button" onClick={toggle}><Orchidea size={24} style={{ width: 24, height: 24 }} /></Button>
        {open && !phone ? chat('window') : null}
      </div>}
    </FloatingDock>
    {phone ? <Drawer open={open} modal={false} onOpenChange={(next) => { if (!next) setOpen(false); }}>
      <DrawerContent aria-describedby={undefined} className={`orchidea-docs-portal orchidea-docs-sheet ${mode}`}>
        <DrawerTitle className="sr-only">Orchidea</DrawerTitle>
        <div className="orchidea-docs-sheet-body">{chat('panel')}</div>
      </DrawerContent>
    </Drawer> : null}
  </div>;
}
