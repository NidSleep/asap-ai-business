// No SDK until opt-in. Avoid URLs containing arbitrary text or customer data.
export const validId = id => typeof id === 'string' && /^[1-9]\d{7,19}$/.test(id);
// The same eligible pages in every language (privacy pages are never measured).
const paths = new Set(['', '/zh', '/ms'].flatMap(p => [p || '/', p + '/pricing', p + '/whatsapp-setup']));
function safePage(url) {
  if (url.origin !== 'https://tronsales.ai' || url.username || url.password || !paths.has(url.pathname)) return false;
  if (url.hash && !/^#(top|main|pain|how|features|pricing|faq)$/.test(url.hash)) return false;
  // Closed set of public channel labels; no campaign names or free-form tags.
  return Array.from(url.searchParams).every(([key, value]) => {
    if (key === 'fbclid') return /^[A-Za-z0-9_-]{5,512}$/.test(value);
    if (key === 'utm_source') return /^(facebook|instagram|meta|fb|ig)$/i.test(value);
    if (key === 'utm_medium') return /^(cpc|social|paid|paid_social)$/i.test(value);
    return false;
  });
}
export function canMeasure(id, choice, location, referrer) {
  if (!validId(id) || choice !== 'yes') return false;
  try {
    if (!safePage(new URL(location))) return false;
    if (!referrer) return true;
    const from = new URL(referrer);
    return safePage(from) || (from.protocol === 'https:' && from.href === from.origin + '/' && !from.port);
  } catch { return false; }
}
// Never emit Contact, Schedule or Lead for merely opening another application.
const intents = new Set(['demo','guided','enterprise','diy']);
// A choice that could not be saved still binds this page: an unsaved decline (or an
// unsaved allow) must not let an older stored "yes" come back on pageshow or storage
// events. The next successful write clears it, so the visitor can retry or re-authorise.
// The flag is in memory only: if the browser can neither write nor remove, a full reload
// reads storage again; the visitor sees the warning and can decline again.
export function createChoice(storage, key) {
  let pending = false;
  function read() {
    if (pending) return 'no';
    try {
      const saved = storage().getItem(key);
      return saved === 'yes' || saved === 'no' ? saved : null;
    } catch { return 'no'; }
  }
  function write(value) {
    try {
      storage().setItem(key, value === 'yes' ? 'yes' : 'no');
      pending = false;
      return true;
    } catch {
      pending = true;
      // Clear a stale "yes" behind an unsaved decline; never erase a saved "no".
      if (value !== 'yes') { try { storage().removeItem(key); } catch { /* still declined for this page */ } }
      return false;
    }
  }
  return {read, write};
}
export function createMeter(id, install) {
  let send;
  let active = false;
  let viewed = false;
  function sync(choice, url, ref) {
    if (!canMeasure(id, choice, url, ref)) {
      if (active) {
        active = false;
        send('consent','revoke');
      }
      return;
    }
    if (active) return;
    if (!send) {
      send = install();
      send('set','autoConfig',false,id);
      send('init',id);
    } else {
      send('consent','grant');
    }
    active = true;
    if (!viewed) {
      send('trackSingle',id,'PageView');
      viewed = true;
    }
  }
  function click(choice, url, ref, intent) {
    if (active && intents.has(intent) && canMeasure(id, choice, url, ref)) {
      send('trackSingleCustom',id,'WhatsAppClick',{intent});
    }
  }
  return {sync,click};
}
