export interface FlagshipEvent {
  emoji: string
  title: string
  description: string
}

export type EventCategory =
  | 'Flagship'
  | 'Young Professionals'
  | 'Regional Spotlight'
  | 'Conference'
  | 'Webinar'
  | 'Masterclass'

export interface UpcomingEvent {
  title: string
  category: EventCategory
  date: string // human readable, as shown on the original
  startDate: string // ISO 8601, for structured data and date sorting
  time?: string
  location?: string // display string shown in the UI (e.g. "Online", "House of Commons")
  registerUrl?: string
  // --- Structured-data fields (Google Event rich results) ---
  // Fill these in per event for valid, non-misleading markup. `venue` = the place name,
  // `city` = the locality used as addressLocality. Defaults to London (the MEA's home city)
  // when unset — VERIFY per event, especially multi-city ones like the UK Roadshow.
  venue?: string
  city?: string
  endDate?: string // ISO 8601
  isOnline?: boolean
  soldOut?: boolean // when true, shows a "Sold Out" badge instead of the Register button
}

export interface PastEvent {
  title: string
  date: string // human readable
  startDate: string // ISO 8601, for sorting
  location?: string
}

export const flagshipEvents: FlagshipEvent[] = [
  {
    emoji: '🏛️',
    title: 'Parliamentary Reception',
    description: 'Cross-party engagement with MPs, ambassadors, MEA members and senior stakeholders.',
  },
  {
    emoji: '🤝',
    title: "Ambassadors' Reception",
    description: 'Arab ambassadors to the UK and UK ambassadors to MENA, plus members and senior business engagement.',
  },
  {
    emoji: '✨',
    title: 'Annual Gala Dinner',
    description: 'Flagship networking event bringing together leaders from across sectors.',
  },
  {
    emoji: '🌍',
    title: 'UK Roadshow',
    description: 'Regional business-focused events aimed at businesses engaging with the Middle East.',
  },
]

// Ordered soonest-first by startDate.
export const upcomingEvents: UpcomingEvent[] = [
  {
    title: "Rebuilding Bridges: Culture, Diplomacy and Syria's Return to the International Stage",
    category: 'Webinar',
    date: 'Jan 15, 2027',
    startDate: '2027-01-15',
    time: '2.00–3.00pm UK',
    location: 'Online',
    isOnline: true,
  },
  {
    title: 'AGL x MEA Breakfast Masterclass with Ben Timpson',
    category: 'Masterclass',
    date: 'Feb 02, 2027',
    startDate: '2027-02-02',
    time: '8.30–10.30am UK',
    location: "Corient, 6 St James's Square, London",
    venue: 'Corient',
    city: 'London',
  },
  {
    title: 'Gala Dinner 2027',
    category: 'Flagship',
    date: 'Oct 11, 2027',
    startDate: '2027-10-11',
  },
  {
    title: 'Cross-Party Parliamentary Reception (House of Commons)',
    category: 'Flagship',
    date: 'Feb 03, 2027',
    startDate: '2027-02-03',
    registerUrl: 'https://2fqy0h.share-eu1.hsforms.com/26pl4QZrRSaO7QWOlpkzJZA',
  },
  {
    title: 'MEA Annual Lecture 2027 — Keynote by Frank Gardner',
    category: 'Conference',
    date: 'Mar 09, 2027',
    startDate: '2027-03-09',
  },
  {
    title: 'MEA Technology Conference',
    category: 'Conference',
    date: 'May 2027',
    startDate: '2027-05-01',
  },
].sort((a, b) => a.startDate.localeCompare(b.startDate))

// A curated selection of past MEA events (receptions, briefings, panels,
// webinars, book launches and flagship dinners). Sourced from the MEA events
// record; internal/social-only items (board lunches, drinks) are omitted.
// Ordered most-recent-first.
export const pastEvents: PastEvent[] = [
  { title: 'UK Roadshow 2026 — Gateway to MENA', date: 'Nov 23-27, 2026', startDate: '2026-11-23', location: 'Across the UK' },
  { title: 'Webinar: Yemen', date: 'Oct 20, 2026', startDate: '2026-10-20', location: 'Online' },
  { title: 'Gala Dinner 2026', date: 'Oct 12, 2026', startDate: '2026-10-12', location: '1 Great George Street, London' },
  { title: 'Iraq & Syria Reception', date: 'Oct 06, 2026', startDate: '2026-10-06', location: 'Mansion House, London' },
  { title: 'Troubled Waters: The Strait of Hormuz in Focus', date: 'Sep 29, 2026', startDate: '2026-09-29', location: 'One Birdcage Walk, London' },
  { title: 'UK-GCC Free Trade Agreement Update Briefing', date: 'Jul 06, 2026', startDate: '2026-07-06', location: 'One Birdcage Walk, London' },
  { title: "Ambassadors' Reception 2026", date: 'Jun 29, 2026', startDate: '2026-06-29', location: '21 Arlington Street, London' },
  { title: "Cybersecurity & Digital Resilience in the Middle East's Tech Revolution", date: 'May 11, 2026', startDate: '2026-05-11', location: 'London' },
  { title: 'MENA Regional Update Briefing with Nicholas Hopton', date: 'Apr 10, 2026', startDate: '2026-04-10', location: 'Online' },
  { title: 'SBJBC x MEA Gulf Crisis Members Briefing', date: 'Mar 09, 2026', startDate: '2026-03-09', location: 'London' },
  { title: 'Cross-Party Parliamentary Reception', date: 'Feb 11, 2026', startDate: '2026-02-11', location: 'House of Commons, London' },
  { title: 'Gala Dinner 2025', date: 'Nov 27, 2025', startDate: '2025-11-27', location: 'London' },
  { title: 'UK-Morocco Strategic Dialogue', date: 'Nov 06, 2025', startDate: '2025-11-06', location: 'London' },
  { title: 'Webinar: Israel-Palestine', date: 'Oct 14, 2025', startDate: '2025-10-14', location: 'Online' },
  { title: 'Libya Breakfast Briefing', date: 'Sep 24, 2025', startDate: '2025-09-24', location: 'House of Lords, London' },
  { title: 'Book Launch: Justin Marozzi, Captives and Companions', date: 'Jul 09, 2025', startDate: '2025-07-09', location: 'London' },
  { title: "Ambassadors' Reception 2025", date: 'Jun 30, 2025', startDate: '2025-06-30', location: 'London' },
  { title: 'Briefing: GCC Free Trade Agreement', date: 'Jun 26, 2025', startDate: '2025-06-26', location: 'RUSI, London' },
  { title: 'Book Launch: Simon Mayall, House of War', date: 'Jun 04, 2025', startDate: '2025-06-04', location: 'London' },
  { title: 'IBBC & MEA Reception', date: 'May 07, 2025', startDate: '2025-05-07', location: 'House of Lords, London' },
  { title: 'Webinar: US Policy Toward the Middle East', date: 'Mar 21, 2025', startDate: '2025-03-21', location: 'Online' },
  { title: 'Parliamentary Reception', date: 'Jan 13, 2025', startDate: '2025-01-13', location: 'House of Commons, London' },
  { title: 'Briefing: Dr Husam Zomlot, Palestine', date: 'Dec 10, 2024', startDate: '2024-12-10', location: 'London' },
  { title: "Ambassadors' Reception 2024", date: 'Sep 11, 2024', startDate: '2024-09-11', location: '21 Arlington Street, London' },
].sort((a, b) => b.startDate.localeCompare(a.startDate))

// 12 images keeps the 3-column grid filling complete rows.
// The MEA Gala Dinner 2026 photo leads; the remaining 11 are the prior gallery.
export const pastEventImages: string[] = [
  '/images/event-13.webp', // MEA Gala Dinner 2026
  ...Array.from({ length: 11 }, (_, i) => `/images/event-${i + 1}.webp`),
]
