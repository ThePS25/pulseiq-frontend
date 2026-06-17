export const SCORE_DESCRIPTIONS: Record<string, string> = {
  Performance:
    'How fast your page loads and responds. Based on Core Web Vitals — loading speed, interactivity, and visual stability.',
  SEO: 'How well your page is optimized for search engines — meta tags, structure, crawlability, and mobile readiness.',
  Accessibility:
    'How usable your site is for everyone, including people using screen readers, keyboards, or assistive technology.',
  Security:
    'How well your site protects users — HTTPS, security headers, and defenses against common web attacks.',
  'Best Practices':
    'Modern web standards — secure connections, valid code, browser compatibility, and avoiding deprecated APIs.',
};

export const PERFORMANCE_METRICS: Record<string, string> = {
  firstContentfulPaint:
    'First Contentful Paint (FCP) — when the first text or image appears. Good: under 1.8s.',
  largestContentfulPaint:
    'Largest Contentful Paint (LCP) — when the main content loads. Good: under 2.5s. A Core Web Vital.',
  speedIndex:
    'Speed Index — how quickly content is visually displayed during load. Lower is better.',
  totalBlockingTime:
    'Total Blocking Time (TBT) — how long the main thread is blocked from responding to input. Good: under 200ms.',
  cumulativeLayoutShift:
    'Cumulative Layout Shift (CLS) — how much the page layout jumps while loading. Good: under 0.1. A Core Web Vital.',
  timeToInteractive:
    'Time to Interactive (TTI) — when the page becomes fully interactive and reliably responds to user input.',
};

export const SEO_METRICS: Record<string, string> = {
  'Title Tag': 'The page title shown in browser tabs and search results. Should be unique and 30–60 characters.',
  'Meta Description':
    'The snippet shown under your link in search results. Should summarize the page in 120–160 characters.',
  'Canonical URL': 'Tells search engines which URL is the primary version, preventing duplicate content issues.',
  'Open Graph': 'Meta tags that control how your page looks when shared on Facebook, LinkedIn, and similar platforms.',
  'Twitter Card': 'Meta tags that control how your page preview appears when shared on X (Twitter).',
  'robots.txt': 'A file that tells search engine crawlers which pages they may or may not access on your site.',
  'sitemap.xml': 'A map of your site’s pages that helps search engines discover and index your content faster.',
  'H1 Count': 'The main heading of the page. Best practice is exactly one H1 that describes the page topic.',
};

export const SECURITY_METRICS: Record<string, string> = {
  'Content Security Policy':
    'CSP restricts which scripts and resources can run, reducing XSS and data injection attacks.',
  'Strict Transport Security':
    'HSTS forces browsers to always use HTTPS, preventing downgrade and man-in-the-middle attacks.',
  'X Frame Options': 'Prevents your site from being embedded in iframes, protecting against clickjacking.',
  'X Content Type Options': 'Stops browsers from MIME-sniffing responses away from the declared content type.',
  'X Xss Protection': 'Legacy header that enables the browser’s built-in cross-site scripting filter.',
  'Referrer Policy': 'Controls how much referrer information is sent when users navigate away from your site.',
  'Permissions Policy': 'Restricts which browser features (camera, geolocation, etc.) your page can use.',
};

export const ACCESSIBILITY_ISSUES: Record<string, string> = {
  'Images missing alt text':
    'Alt text describes images for screen readers. Required for blind and low-vision users.',
  'Form fields without labels':
    'Every input needs a visible label or aria-label so assistive tech can identify its purpose.',
  'Interactive elements may lack ARIA labels':
    'Custom buttons and widgets need ARIA labels so screen readers announce what they do.',
  'Potential contrast issues detected':
    'Text must have sufficient color contrast against its background (WCAG AA: 4.5:1 ratio).',
  'Missing lang attribute on html element':
    'The lang attribute tells screen readers which language to use when reading the page aloud.',
};

export function getPerformanceMetricDescription(key: string): string | undefined {
  const normalized = key.replace(/\s+/g, '');
  const camelKey = normalized.charAt(0).toLowerCase() + normalized.slice(1).replace(/\s/g, '');
  return (
    PERFORMANCE_METRICS[key] ??
    PERFORMANCE_METRICS[camelKey] ??
    PERFORMANCE_METRICS[
      Object.keys(PERFORMANCE_METRICS).find(
        (k) => k.toLowerCase().replace(/\s/g, '') === normalized.toLowerCase(),
      ) ?? ''
    ]
  );
}

export function getSecurityMetricDescription(label: string): string | undefined {
  return SECURITY_METRICS[label];
}

export function getSeoMetricDescription(label: string): string | undefined {
  return SEO_METRICS[label];
}

export function getAccessibilityDescription(label: string): string | undefined {
  return (
    ACCESSIBILITY_ISSUES[label] ??
    Object.entries(ACCESSIBILITY_ISSUES).find(([k]) => label.toLowerCase().includes(k.toLowerCase()))?.[1]
  );
}
