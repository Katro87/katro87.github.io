// Service pages that match a CustomWebX or Kandrex offer get a short callout to it (UTM-tagged).
// Only facts and prices published on customwebx.com and kandrex.com.
const utm = (slug: string) => `utm_source=katro87.github.io&utm_medium=referral&utm_campaign=portfolio_service&utm_content=${slug}`;
export interface CompanyCTA { eyebrow: string; title: string; text: string; href: string; label: string }
const CX = (path: string, slug: string) => `https://customwebx.com${path}?${utm(slug)}`;
const KX = (path: string, slug: string) => `https://kandrex.com${path}?${utm(slug)}`;
const cwx = (slug: string, path: string, label: string, title = 'Need a team for a bigger build?'): CompanyCTA => ({
  eyebrow: 'CUSTOMWEBX TECHNOLOGIES · MY COMPANY',
  title,
  text: 'CustomWebX builds business websites (packages from $100), custom software, CRMs, admin panels, WhatsApp, Telegram and Discord bots, AI chatbots and web scrapers, with a fixed quote before work starts.',
  href: CX(path, slug), label,
});
const kx = (slug: string, path: string, label: string, title: string): CompanyCTA => ({
  eyebrow: 'KANDREX · OUR PHONE PRODUCT',
  title,
  text: 'A dedicated US business number with browser calling and voicemail from $14.99 per 30 days (500 US minutes), and a 24/7 AI receptionist from $29.',
  href: KX(path, slug), label,
});
const MAP: Record<string, CompanyCTA> = {
  'software-development': cwx('software-development', '/services/custom-software-development.html', 'Custom software at CustomWebX'),
  'web-development': cwx('web-development', '/pricing.html', 'See website packages', 'Want it built by a team, with fixed packages?'),
  'wordpress-development': cwx('wordpress-development', '/services/web-development.html', 'Web development at CustomWebX'),
  'website-maintenance': cwx('website-maintenance', '/services/maintenance-support.html', 'Maintenance & support at CustomWebX'),
  'api-integrations': cwx('api-integrations', '/services/api-backend.html', 'API & backend development'),
  'ai-automation': cwx('ai-automation', '/services/bots-and-automation/', 'Bots & automation at CustomWebX', 'Want a bot or AI chatbot built?'),
  'lead-generation-automation': cwx('lead-generation-automation', '/services/bots-and-automation/', 'Bots & automation at CustomWebX', 'Automate lead capture with a bot or scraper'),
  'social-media-automation': cwx('social-media-automation', '/services/bots-and-automation/', 'Bots & automation at CustomWebX', 'Want posting and replies automated?'),
  'business-digital-setup': cwx('business-digital-setup', '/pricing.html', 'See website packages', 'Need a business website too?'),
  'business-phone-systems': kx('business-phone-systems', '/solutions/us-phone-number-for-small-business/', 'Kandrex business phone plans', 'Want a US business line without running a PBX?'),
  'virtual-numbers': kx('virtual-numbers', '/solutions/us-number-for-freelancers/', 'US number for freelancers', 'Need a US number for client calls?'),
};
export const companyCTA = (slug: string): CompanyCTA | undefined => MAP[slug];
