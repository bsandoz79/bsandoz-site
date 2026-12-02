/**
 * Identifiants et adresses des pages de réalisations, sans images : utilisés aussi par le plan du site
 * (`seo.ts`, lu par la configuration de Vite côté serveur, où les imports d'images ne fonctionnent pas).
 */
export const idsRealisations = ['crocs', 'christophe-poix-moto', 'demo-detailing', 'lumen', 'garage', 'couvreur', 'avocat', 'architecte', 'cadeaux', 'choptonchargeur', 'ordv', 'alterno'] as const;

export type IdRealisation = (typeof idsRealisations)[number];

export const cheminRealisation = (id: string) => `/realisations/${id}`;
