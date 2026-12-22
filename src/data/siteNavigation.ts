export const SITE_NAVIGATION = [
  { label: 'Home', to: 'hero', showInFooter: false },
  { label: 'Work', to: 'projects', showInFooter: true },
  { label: 'Experience', to: 'experience', showInFooter: true },
  { label: 'Skills', to: 'skills', showInFooter: false },
  { label: 'Research', to: 'research', showInFooter: true },
  { label: 'About', to: 'about', showInFooter: false },
  { label: 'Contact', to: 'contact', showInFooter: true },
] as const;

export const FOOTER_NAVIGATION = SITE_NAVIGATION.filter(
  (item) => item.showInFooter,
);
