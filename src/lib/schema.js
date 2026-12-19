// JSON-LD generated from the data files.
export const organization = ({ site }) => ({
  '@context': 'https://schema.org', '@type': 'Organization', '@id': site.origin + '/#organization',
  name: site.name, legalName: site.legalName, url: site.origin + '/', logo: site.origin + '/favicon.png',
  description: site.description, email: site.email, telephone: site.phone, foundingDate: String(site.foundingYear),
  sameAs: site.social.map((s) => s.url),
  address: site.offices.map((o) => ({ '@type': 'PostalAddress', streetAddress: o.street, addressLocality: o.city, addressRegion: o.region, postalCode: o.postalCode, addressCountry: 'IN' })),
});
export const breadcrumb = ({ site }, trail) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.label, item: site.origin + t.url })),
});
export const service = ({ site }, s) => ({
  '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, url: `${site.origin}/services/${s.slug}/`,
  description: s.seo.description, areaServed: 'IN', provider: { '@id': site.origin + '/#organization' },
});
export const faqPage = (items) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
export const article = ({ site, images }, p) => ({
  '@context': 'https://schema.org', '@type': 'Article', headline: p.title, datePublished: p.date, dateModified: p.modified,
  mainEntityOfPage: site.origin + p.url, description: p.excerpt,
  ...(p.image && images[p.image] ? { image: site.origin + images[p.image].webp.at(-1)[0] } : {}),
  author: { '@type': 'Organization', name: site.name }, publisher: { '@id': site.origin + '/#organization' },
});
