// No SDK until opt-in. Avoid URLs containing arbitrary text or customer data.
export const validId = id => typeof id === 'string' && /^[1-9]\d{7,19}$/.test(id);
const paths = new Set(['/', '/zh', '/pricing', '/zh/pricing', '/whatsapp-setup', '/zh/whatsapp-setup']);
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
