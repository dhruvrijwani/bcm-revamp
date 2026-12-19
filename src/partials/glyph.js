// One small mark per service, shared by the mega-menu, hub and related links.
const G = {
  'performance-marketing': '<path d="M4 26h32M8 26V20M16 26V15M24 26V18M32 26V8M22 11l10-4 1 9"/>',
  'social-media-management': '<rect x="7" y="7" width="12" height="12" rx="3"/><rect x="23" y="7" width="12" height="12" rx="6"/><rect x="7" y="23" width="28" height="10" rx="5"/>',
  'seo-aeo-geo': '<circle cx="17" cy="17" r="10"/><path d="m25 25 9 9M13 17h8M17 13v8"/>',
  'website-development-maintenance': '<rect x="5" y="8" width="30" height="24" rx="3"/><path d="M5 15h30M10 11.500h.1M14 11.500h.1M12 22l-3 3 3 3M20 22l3 3-3 3"/>',
  'ai-creatives': '<path d="M20 5c2 9 6 13 15 15-9 2-13 6-15 15-2-9-6-13-15-15 9-2 13-6 15-15Z"/>',
  'affiliate-marketing': '<circle cx="20" cy="20" r="5"/><circle cx="8" cy="9" r="3"/><circle cx="33" cy="11" r="3"/><circle cx="10" cy="33" r="3"/><circle cx="31" cy="32" r="3"/><path d="m10.500 11 6 5.500M30 13l-6 4M12 31l4.500-7M29 30l-5.500-6"/>',
};
export default (slug) => `<svg class="glyph" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${G[slug] || G['ai-creatives']}</svg>`;
