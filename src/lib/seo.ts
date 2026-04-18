export const site = {
  name: 'Meridian',
  tagline: 'Specialty coffee, brewed to the horizon.',
  description:
    'Meridian is a specialty coffee brand launching soon. Small-lot beans, small-batch roasting, delivered with care.',
  url: import.meta.env.PUBLIC_SITE_URL ?? 'https://meridian.example.com',
  twitter: '@meridiancoffee',
};

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}/logo.svg`,
    sameAs: [],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    description: site.description,
  };
}
