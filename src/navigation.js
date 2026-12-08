export const NAV_SECTIONS = ['home', 'features', 'product', 'clients'];

export const getNavigationLinks = (copy) =>
  NAV_SECTIONS.map((section) => ({ section, href: `#${section}`, title: copy[section] }));
