export const APP_NAME = 'PulseIQ';
export const TAGLINE = 'See Everything Your Website Is Hiding';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  SCAN: '/scan',
  REPORT: '/report',
  HISTORY: '/history',
  PROFILE: '/profile',
  AUTH_CALLBACK: '/auth/callback',
} as const;

export const SCAN_STAGES = [
  { id: 'initializing', label: 'Initializing Scan' },
  { id: 'crawling', label: 'Crawling Website' },
  { id: 'technologies', label: 'Detecting Technologies' },
  { id: 'lighthouse', label: 'Running Lighthouse Audit' },
  { id: 'seo', label: 'Analyzing SEO' },
  { id: 'accessibility', label: 'Checking Accessibility' },
  { id: 'security', label: 'Evaluating Security' },
  { id: 'generating', label: 'Generating Intelligence Report' },
] as const;

export const FEATURES = [
  {
    icon: 'Zap',
    title: 'Performance Intelligence',
    description: 'Core Web Vitals, Lighthouse metrics, and actionable speed optimizations.',
  },
  {
    icon: 'Search',
    title: 'SEO Analysis',
    description: 'Meta tags, headings, sitemaps, and search visibility signals.',
  },
  {
    icon: 'Eye',
    title: 'Accessibility Audit',
    description: 'WCAG compliance checks, alt text, ARIA, and contrast analysis.',
  },
  {
    icon: 'Shield',
    title: 'Security Scan',
    description: 'HTTPS, SSL status, CSP, HSTS, and security header evaluation.',
  },
  {
    icon: 'Cpu',
    title: 'Tech Stack Detection',
    description: 'Identify frameworks, libraries, and platforms powering any site.',
  },
] as const;

export const STATS = [
  { value: 12500, suffix: '+', label: 'Websites Analyzed' },
  { value: 99.9, suffix: '%', label: 'Uptime SLA' },
  { value: 4.2, suffix: 's', label: 'Avg Scan Time' },
  { value: 98, suffix: '%', label: 'Accuracy Rate' },
] as const;

export const TESTIMONIALS = [
  {
    quote: 'PulseIQ transformed how we audit client sites. The mission-control UI alone is worth it.',
    author: 'Sarah Chen',
    role: 'Lead Frontend Engineer, Vercel',
    avatar: 'SC',
  },
  {
    quote: 'Finally, a website intelligence tool that feels as premium as the insights it delivers.',
    author: 'Marcus Rivera',
    role: 'VP Engineering, Stripe',
    avatar: 'MR',
  },
  {
    quote: 'We cut our audit time by 80%. The PDF reports are client-ready out of the box.',
    author: 'Priya Sharma',
    role: 'Director of Product, Razorpay',
    avatar: 'PS',
  },
] as const;
