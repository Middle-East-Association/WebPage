export interface Partner {
  /** Display name, used for the logo's alt text and link title. */
  name: string
  /** Path to the logo in /public/images/partners (WebP, or SVG for vector art). */
  logo: string
  /**
   * Official website. When omitted, the logo renders as a static (non-clickable)
   * tile — fill this in to make the logo link out to the organisation.
   */
  url?: string
  /**
   * Show this organisation in the shorter selection on the home page.
   * The full list always appears on the Members & Partners page.
   */
  featured?: boolean
}

// Members, partners and sponsors of the Middle East Association.
// Logos live in /public/images/partners. Add new organisations here and they
// appear automatically on the Members & Partners page and the home-page strip.
//
// URLs marked "// TODO: confirm" are best-effort guesses that should be verified
// before launch; entries with no url are shown but not yet clickable.
export const partners: Partner[] = [
  { name: 'AEI Saudi', logo: '/images/partners/aei-saudi.webp', url: 'https://www.aeisaudi.com' }, // TODO: confirm
  { name: 'Albertson', logo: '/images/partners/albertson.webp', featured: true },
  { name: 'Allurentis', logo: '/images/partners/allurentis.svg' },
  { name: 'Cambridge Management Consulting', logo: '/images/partners/cambridge-mc.webp', url: 'https://www.cambridgemc.com' }, // TODO: confirm
  { name: 'Competere', logo: '/images/partners/competere.webp' },
  { name: 'FSG', logo: '/images/partners/fsg.svg' },
  { name: 'Global Diplomacy Institute', logo: '/images/partners/global-diplomacy-institute.webp' },
  { name: 'GLocal Supplies', logo: '/images/partners/glocal-supplies.webp' },
  { name: 'Highgate', logo: '/images/partners/highgate.webp', featured: true },
  { name: 'Independent Diplomat', logo: '/images/partners/independent-diplomat.webp', url: 'https://www.independentdiplomat.org', featured: true }, // TODO: confirm
  { name: 'Initium Corporate Finance', logo: '/images/partners/initium.webp', url: 'https://www.initium.com', featured: true },
  { name: 'Inline Risk Solutions', logo: '/images/partners/inline-risk-solutions.webp' },
  { name: 'intelliNews', logo: '/images/partners/intellinews.webp', url: 'https://www.intellinews.com' }, // TODO: confirm
  { name: 'International Law Summits', logo: '/images/partners/international-law-summits.webp' },
  { name: 'J.J. Abdullah & Co', logo: '/images/partners/jj-abdullah.webp' },
  { name: 'Smart Currency Business', logo: '/images/partners/smart-currency-business.webp', url: 'https://www.smartcurrencybusiness.com', featured: true },
  { name: 'Sovereign', logo: '/images/partners/sovereign.webp', url: 'https://www.sovereigngroup.com', featured: true }, // TODO: confirm
  { name: 'The Berry', logo: '/images/partners/the-berry.webp' },
  { name: 'The National', logo: '/images/partners/the-national.webp', url: 'https://www.thenationalnews.com', featured: true }, // TODO: confirm
  { name: 'The Quorum Network', logo: '/images/partners/quorum-network.webp' },
  { name: 'Thesis', logo: '/images/partners/thesis.webp' },
  { name: 'Tony Blair Institute for Global Change', logo: '/images/partners/tony-blair-institute.webp', url: 'https://institute.global', featured: true },
  { name: 'VG Group', logo: '/images/partners/vg-group.webp', url: 'https://www.vggroup.com', featured: true },
  { name: 'Womble Bond Dickinson', logo: '/images/partners/womble-bond-dickinson.webp', url: 'https://www.womblebonddickinson.com', featured: true }, // TODO: confirm
]
