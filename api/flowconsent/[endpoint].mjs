/* eslint-disable */
// @ts-nocheck
// FlowConsent — route in-app de la bannière CXM4X75F-6HO19P38-7UJKYJCB.
// Généré par `npx flowconsent init` / `npx flowconsent update` : ne pas modifier
// à la main, la prochaine mise à jour l'écrase.
//
// Rôle : relaie les preuves de consentement, les visites et les erreurs de la
// bannière vers FlowConsent, avec la clé d'API lue dans la variable
// d'environnement FLOWCONSENT_API_KEY (côté serveur uniquement, jamais envoyée au
// navigateur). Sans cette variable, la bannière fonctionne mais rien n'est
// journalisé : la définir aussi chez l'hébergeur (production).

const FLOWCONSENT = {
  "licence": "CXM4X75F-6HO19P38-7UJKYJCB",
  "basePath": "/api/flowconsent",
  "ingestUrl": "https://bqeezckhykvtigxavkoc.supabase.co/functions/v1/sync-analytics-secure",
  "errorRelayUrl": null,
  "siteHost": "tharlam.vercel.app",
  "version": "inapp-37f6ec1cc4c9",
  "publicConfig": {
    "contract_version": 1,
    "license_code": "CXM4X75F-6HO19P38-7UJKYJCB",
    "version": "inapp-37f6ec1cc4c9",
    "config_hash": "37f6ec1cc4c9",
    "consent_version": "1.0",
    "language": {
      "urlParamName": "lang",
      "defaultLanguage": "en",
      "detectionMethod": "browser",
      "urlPathPosition": 0,
      "defaultLanguagePaths": [
        "/"
      ]
    },
    "title": null,
    "description": null,
    "buttons": {
      "accept": {
        "text": "Accept all"
      },
      "reject": {
        "text": "Reject all"
      },
      "preferences": {
        "text": "Customize"
      }
    },
    "translations": {},
    "services": {
      "brevo": {
        "category": "marketing",
        "enabled": true,
        "is_external_injection": false
      },
      "sentry": {
        "category": "marketing",
        "enabled": true,
        "is_external_injection": false
      }
    },
    "google_consent_mode": {
      "enabled": true,
      "default_state": {
        "ad_storage": "denied",
        "ad_user_data": "denied",
        "security_storage": "granted",
        "analytics_storage": "denied",
        "ad_personalization": "denied",
        "functionality_storage": "granted",
        "personalization_storage": "denied"
      },
      "wait_for_update": 500,
      "url_passthrough": true,
      "ads_data_redaction": true
    },
    "compliance": {
      "respect_dnt": true,
      "respect_gpc": true,
      "redisplay_frequency_days": 180
    },
    "consent_model": "opt-in",
    "legal": {
      "company_name": "Tharlam Manjushree School",
      "contact_email": "tharlamacademy@gmail.com",
      "privacy_policy_url": "https://tharlam.vercel.app/privacy",
      "legal_notice_url": null
    }
  }
};

const FC_MAX_BODY = 64 * 1024;
const FC_STATE = globalThis.__flowconsentInApp || (globalThis.__flowconsentInApp = { counters: new Map(), seen: new Map(), sweptAt: 0 });

function fcJson(data, status, extra) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, extra || {}),
  });
}

function fcHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function fcSha256(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return fcHex(new Uint8Array(digest));
}

function fcClientIp(request) {
  const h = request.headers;
  const forwarded = h.get('x-forwarded-for');
  return (forwarded && forwarded.split(',')[0].trim()) || h.get('x-real-ip') || h.get('cf-connecting-ip') ||
    h.get('x-vercel-forwarded-for') || h.get('x-nf-client-connection-ip') || 'unknown';
}

function fcCountry(request) {
  const h = request.headers;
  return h.get('x-vercel-ip-country') || h.get('cf-ipcountry') || h.get('x-country-code') || null;
}

function fcCity(request) {
  const raw = request.headers.get('x-vercel-ip-city') || request.headers.get('cf-ipcity');
  if (!raw) return null;
  try { return decodeURIComponent(raw); } catch (e) { return null; }
}

function fcAnonymizeIp(ip) {
  if (!ip || ip === 'unknown') return 'unknown';
  if (ip.includes('.')) { const p = ip.split('.'); p[3] = '0'; return p.join('.'); }
  if (ip.includes(':')) { const p = ip.split(':'); p[p.length - 1] = '0'; return p.join(':'); }
  return ip;
}

function fcDeviceType(userAgent) {
  if (!userAgent) return 'unknown';
  const ua = userAgent.toLowerCase();
  if (ua.includes('mobile') || ua.includes('android') || ua.includes('iphone')) return 'mobile';
  if (ua.includes('tablet') || ua.includes('ipad')) return 'tablet';
  if (ua.includes('mozilla') || ua.includes('chrome') || ua.includes('safari')) return 'desktop';
  return 'unknown';
}

function fcSweep(now) {
  if (now - FC_STATE.sweptAt < 60000) return;
  FC_STATE.sweptAt = now;
  for (const [key, entry] of FC_STATE.counters) if (entry.until < now) FC_STATE.counters.delete(key);
  for (const [key, until] of FC_STATE.seen) if (until < now) FC_STATE.seen.delete(key);
}

/** Compte un passage ; true si le plafond de la fenêtre est déjà dépassé. */
function fcOverLimit(key, limit, windowMs, now) {
  const slot = Math.floor(now / windowMs);
  const id = key + ':' + slot;
  const entry = FC_STATE.counters.get(id) || { n: 0, until: (slot + 2) * windowMs };
  if (entry.n > limit) return true;
  entry.n += 1;
  FC_STATE.counters.set(id, entry);
  return false;
}

function fcWasSeen(key, now) {
  const until = FC_STATE.seen.get(key);
  return Boolean(until && until > now);
}

function fcMarkSeen(key, ttlMs, now) {
  FC_STATE.seen.set(key, now + ttlMs);
}

function fcHostOf(value) {
  try { return new URL(value).hostname.toLowerCase(); } catch (e) { return ''; }
}

/** Même origine, site déclaré (et ses sous-domaines), poste de dev. Sans Origin : accepté (comme le routeur). */
function fcOriginAllowed(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  const host = fcHostOf(origin);
  if (!host) return false;
  const self = fcHostOf(request.url);
  const forwarded = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').split(',')[0].trim().replace(/:\d+$/, '').toLowerCase();
  if (host === self || host === forwarded) return true;
  if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host.endsWith('.localhost')) return true;
  const site = FLOWCONSENT.siteHost;
  if (site) {
    const bare = site.replace(/^www\./, '');
    if (host === site || host === bare || host.endsWith('.' + bare)) return true;
  }
  return false;
}

async function fcSync(apiKey, type, data) {
  try {
    const res = await fetch(FLOWCONSENT.ingestUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-banner-api-key': apiKey },
      body: JSON.stringify({ type: type, data: data }),
      signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined,
    });
    await res.text().catch(() => '');
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function fcIntegrityHash(event) {
  return fcSha256([
    event.bannerId,
    event.timestamp,
    event.action,
    JSON.stringify(event.preferences || {}),
    event.jurisdictionCode || '',
    event.policyVersion || '',
    event.collectionMethod || '',
  ].join('|'));
}

function fcEventId() {
  return 'evt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 11);
}

async function fcTrack(request, data, apiKey, now, cors) {
  if (!data.bannerId) return fcJson({ error: 'bannerId is required' }, 400, cors);
  if (data.bannerId !== FLOWCONSENT.licence) return fcJson({ success: false, error: 'unknown_banner' }, 400, cors);

  const ip = fcClientIp(request);
  const limited = (reason, message, retryAfter) => fcJson(
    { success: false, error: reason, message: message, retryAfter: retryAfter }, 429,
    Object.assign({ 'Retry-After': String(retryAfter) }, cors),
  );
  if (fcOverLimit('ip:' + ip, 100, 60000, now)) return limited('ip_limit', 'Too many requests from your IP address. Please try again in 60 seconds.', 60);
  if (fcOverLimit('banner', 10000, 3600000, now)) return limited('banner_quota', 'This banner has reached its hourly event limit.', 3600);
  if (data.userId && data.userId !== 'anonymous' && fcOverLimit('user:' + String(data.userId).slice(0, 200), 20, 3600000, now)) {
    return limited('user_spam', 'You have changed your consent preferences too many times. Please try again later.', 3600);
  }

  const clientEventId = typeof data.eventId === 'string' && data.eventId.length <= 200 ? data.eventId : null;
  if (clientEventId && fcWasSeen('evt:' + clientEventId, now)) return fcJson({ success: true, duplicate: true }, 200, cors);
  if (!apiKey) return fcJson({ success: false, error: 'not_configured', message: 'FLOWCONSENT_API_KEY is not set on the server.' }, 503, cors);

  const timestamp = now;
  const userAgent = request.headers.get('user-agent') || 'unknown';
  const iso = new Date(timestamp).toISOString();
  const maxConsentDays = Number(data.maxConsentDays) > 0 ? Number(data.maxConsentDays) : null;
  const event = {
    id: fcEventId(),
    bannerId: FLOWCONSENT.licence,
    timestamp: timestamp,
    action: data.action || 'unknown',
    consent: data.consent || {},
    preferences: data.preferences || {},
    googleConsentMode: data.googleConsentMode || null,
    userId: data.userId || null,
    userFingerprint: await fcSha256(ip + '|' + userAgent),
    ip: fcAnonymizeIp(ip),
    country: fcCountry(request) || 'unknown',
    city: fcCity(request) || 'unknown',
    userAgent: userAgent,
    language: data.language || 'unknown',
    screenResolution: data.screenResolution || 'unknown',
    referrer: data.referrer || 'unknown',
    pageUrl: data.pageUrl || 'unknown',
    bannerVersion: data.bannerVersion || FLOWCONSENT.version,
    jurisdictionCode: data.jurisdictionCode || null,
    regulationName: data.regulationName || null,
    consentModelUsed: data.consentModelUsed || null,
    collectionMethod: data.collectionMethod || 'banner',
    policyVersion: data.policyVersion || data.consentVersion || null,
    consentExpiresAt: maxConsentDays ? new Date(timestamp + maxConsentDays * 86400000).toISOString() : null,
  };
  const deviceType = fcDeviceType(userAgent);
  const prefsServices = event.preferences && event.preferences.services;
  const services = prefsServices && typeof prefsServices === 'object'
    ? Object.entries(prefsServices).map(([id, enabled]) => ({ id: id, enabled: !!enabled }))
    : null;

  // La preuve d'abord : si elle n'arrive pas, le navigateur la garde et la renvoie.
  const proofStored = await fcSync(apiKey, 'event', {
    id: event.id,
    timestamp: iso,
    action: event.action,
    consent: event.consent,
    preferences: event.preferences,
    google_consent_mode: event.googleConsentMode,
    user_id: event.userId,
    user_fingerprint: event.userFingerprint,
    ip_anonymized: event.ip,
    country: event.country,
    city: event.city,
    user_agent: event.userAgent,
    language: event.language,
    screen_resolution: event.screenResolution,
    referrer: event.referrer,
    page_url: event.pageUrl,
    banner_version: event.bannerVersion,
    config_hash: data.configHash || null,
    device_type: deviceType,
    services: services,
    jurisdiction_code: event.jurisdictionCode,
    regulation_name: event.regulationName,
    consent_model_used: event.consentModelUsed,
    collection_method: event.collectionMethod,
    policy_version: event.policyVersion,
    consent_expires_at: event.consentExpiresAt,
    integrity_hash: await fcIntegrityHash(event),
  });
  if (!proofStored) return fcJson({ success: false, error: 'ingest_failed' }, 502, cors);
  if (clientEventId) fcMarkSeen('evt:' + clientEventId, 10 * 60000, now);

  const isAccept = event.action === 'accept';
  await fcSync(apiKey, 'consent', {
    timestamp: iso,
    analytics: isAccept || (event.preferences && event.preferences.analytics === true),
    marketing: isAccept || (event.preferences && event.preferences.marketing === true),
    functional: !(event.preferences && event.preferences.functional === false),
    country: event.country,
    device_type: deviceType,
  });
  return fcJson({ success: true, eventId: event.id, message: 'Consent tracked successfully' }, 200, cors);
}

const FC_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function fcVisit(request, data, apiKey, now, cors) {
  if (!data.bannerId) return fcJson({ error: 'bannerId is required' }, 400, cors);
  if (data.bannerId !== FLOWCONSENT.licence) return fcJson({ success: false, error: 'unknown_banner' }, 400, cors);
  if (!apiKey) return fcJson({ success: true, tracked: false, reason: 'not_configured' }, 200, cors);
  const ip = fcClientIp(request);
  if (fcOverLimit('visit-ip:' + ip, 100, 60000, now)) return fcJson({ success: false, error: 'rate_limited' }, 429, Object.assign({ 'Retry-After': '60' }, cors));
  const userAgent = request.headers.get('user-agent') || '';
  let sessionId;
  if (typeof data.sessionId === 'string' && FC_UUID_RE.test(data.sessionId)) {
    sessionId = data.sessionId.toLowerCase();
  } else {
    // Sel du jour dérivé de la clé (secret serveur) : pas d'identifiant stable d'un jour à l'autre.
    const salt = await fcSha256(apiKey + '|' + new Date(now).toISOString().slice(0, 10));
    const hex = await fcSha256(salt + '|' + ip + '|' + userAgent + '|' + FLOWCONSENT.licence);
    sessionId = hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16) + '-' + hex.slice(16, 20) + '-' + hex.slice(20, 32);
  }
  const seenKey = 'visit:' + sessionId;
  const seen = fcWasSeen(seenKey, now);
  fcMarkSeen(seenKey, 30 * 60000, now);
  if (seen) return fcJson({ success: true, tracked: false, reason: 'Session already counted' }, 200, cors);
  await fcSync(apiKey, 'visit', {
    session_id: sessionId,
    timestamp: new Date(now).toISOString(),
    country: fcCountry(request),
    user_agent: null,
    referrer: null,
    language: null,
    device_type: fcDeviceType(userAgent),
  });
  return fcJson({ success: true, tracked: true }, 200, cors);
}

async function fcError(request, data, now, cors) {
  if (!data.message) return fcJson({ error: 'message is required' }, 400, cors);
  const ip = fcClientIp(request);
  if (fcOverLimit('error:' + ip, 10, 60000, now)) {
    return fcJson({ success: false, reason: 'rate_limited', message: 'Too many error reports. Please try again later.' }, 429, cors);
  }
  if (FLOWCONSENT.errorRelayUrl) {
    const cut = (v, n) => String(v == null ? '' : v).slice(0, n);
    try {
      const res = await fetch(FLOWCONSENT.errorRelayUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'User-Agent': cut(request.headers.get('user-agent'), 300) },
        body: JSON.stringify({
          licenseCode: FLOWCONSENT.licence,
          errorType: cut(data.errorType || 'Error', 60),
          message: cut(data.message, 300),
          url: cut(data.url, 500),
          bannerVersion: cut(data.bannerVersion || FLOWCONSENT.version, 20),
          context: { phase: cut((data.context && data.context.phase) || 'runtime', 40) },
        }),
        signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(5000) : undefined,
      });
      await res.text().catch(() => '');
    } catch (e) {
      // relais facultatif
    }
  }
  return fcJson({ success: true }, 200, cors);
}

function createFlowConsentHandler(getApiKey) {
  return async function flowconsent(request) {
    const now = Date.now();
    fcSweep(now);
    const method = String(request.method || 'GET').toUpperCase();
    const segments = fcHostOf(request.url) ? new URL(request.url).pathname.split('/').filter(Boolean) : [];
    const endpoint = '/' + (segments[segments.length - 1] || '');
    const origin = request.headers.get('origin');
    const allowed = fcOriginAllowed(request);
    const cors = origin && allowed
      ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' }
      : {};
    if (method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (method === 'GET' && endpoint === '/health') {
      return fcJson({ status: 'ok', licence: FLOWCONSENT.licence, version: FLOWCONSENT.version, configured: Boolean(getApiKey()) }, 200, cors);
    }
    if (method === 'GET' && endpoint === '/config') {
      return fcJson(FLOWCONSENT.publicConfig, 200, Object.assign({ 'Cache-Control': 'public, max-age=300' }, cors));
    }
    if (method !== 'POST' || !['/track', '/consent', '/visit', '/error'].includes(endpoint)) {
      return fcJson({ error: 'not_found' }, 404, cors);
    }
    if (!allowed) return fcJson({ success: false, error: 'origin_not_allowed' }, 403);
    if (Number(request.headers.get('content-length') || 0) > FC_MAX_BODY) return fcJson({ error: 'payload_too_large' }, 413, cors);
    let data = null;
    try {
      const text = await request.text();
      if (text.length > FC_MAX_BODY) return fcJson({ error: 'payload_too_large' }, 413, cors);
      data = JSON.parse(text);
    } catch (e) {
      data = null;
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return fcJson({ error: 'invalid_json' }, 400, cors);
    const apiKey = (getApiKey() || '').trim();
    if (endpoint === '/visit') return fcVisit(request, data, apiKey, now, cors);
    if (endpoint === '/error') return fcError(request, data, now, cors);
    return fcTrack(request, data, apiKey, now, cors);
  };
}

const handle = createFlowConsentHandler(() => process.env.FLOWCONSENT_API_KEY);

export function GET(request) { return handle(request); }
export function POST(request) { return handle(request); }
export function OPTIONS(request) { return handle(request); }

// Default Web-standard export for the Build Output API nodejs runtime
// (see buildCommand in root vercel.json): dispatch by method.
export default function handler(request) {
  const method = String(request?.method || "GET").toUpperCase();
  if (method === "POST") return POST(request);
  if (method === "OPTIONS") return OPTIONS(request);
  return GET(request);
}
