// ================================================
//  Netflix Clone — Mock Content Data
// ================================================

const CONTENT = [
  // ── Action & Thriller ──────────────────────────
  {
    id: 1,
    title: "Dark Meridian",
    genre: ["Action", "Thriller"],
    rating: "TV-MA",
    year: 2024,
    duration: "1h 58m",
    match: 97,
    synopsis: "A rogue intelligence agent uncovers a global conspiracy that reaches the highest levels of government. With allies compromised and nowhere to turn, she must use every skill in her arsenal to expose the truth — or die trying.",
    cast: ["Zara Voss", "Marcus Tane", "Elena Cruz"],
    poster: "assets/images/poster_action_1.png",
    hero: "assets/images/hero_banner_1.png",
    featured: true,
    category: ["trending", "action", "topPicks"]
  },
  {
    id: 2,
    title: "Steel Horizon",
    genre: ["Action", "War"],
    rating: "TV-14",
    year: 2023,
    duration: "2h 12m",
    match: 94,
    synopsis: "Based on true events, this visceral war epic follows a special forces unit trapped behind enemy lines with dwindling supplies and one mission: get everyone home alive.",
    cast: ["Damien Cole", "Yusuf Adeyemi", "Sophie Hart"],
    poster: "assets/images/poster_action_2.png",
    hero: "assets/images/hero_banner_2.png",
    featured: false,
    category: ["trending", "action"]
  },
  {
    id: 3,
    title: "Cipher",
    genre: ["Thriller", "Crime"],
    rating: "TV-MA",
    year: 2024,
    duration: "1h 44m",
    match: 92,
    synopsis: "A cryptologist receives an anonymous message encoded with a cipher that only she can crack — one that leads her into a deadly game of cat and mouse with a ghost no one can find.",
    cast: ["Nina Solano", "Kai Morrow"],
    poster: "assets/images/poster_crime_1.png",
    hero: "assets/images/hero_banner_1.png",
    featured: false,
    category: ["trending", "crime", "topPicks"]
  },
  // ── Sci-Fi ─────────────────────────────────────
  {
    id: 4,
    title: "Void Protocol",
    genre: ["Sci-Fi", "Adventure"],
    rating: "TV-PG",
    year: 2024,
    duration: "2h 5m",
    match: 96,
    synopsis: "In the year 2187, humanity's last colony ship is pulled off course by an anomaly in deep space. The crew discovers they are not alone — and the universe is far stranger than anyone imagined.",
    cast: ["Aria Chen", "Dax Novak", "Commander Rell"],
    poster: "assets/images/poster_scifi_1.png",
    hero: "assets/images/hero_banner_2.png",
    featured: true,
    category: ["trending", "scifi", "topPicks"]
  },
  {
    id: 5,
    title: "Neon Pantheon",
    genre: ["Sci-Fi", "Drama"],
    rating: "TV-14",
    year: 2023,
    duration: "Season 1",
    match: 89,
    synopsis: "In a future where memories can be bought and sold, a memory architect discovers a suppressed recollection that could rewrite history — and erase her own existence.",
    cast: ["Leila Marsh", "Oren Tao", "Simone Vance"],
    poster: "assets/images/poster_scifi_2.png",
    hero: "assets/images/hero_banner_1.png",
    featured: false,
    category: ["scifi", "drama", "originals"]
  },
  {
    id: 6,
    title: "Last Signal",
    genre: ["Sci-Fi", "Horror"],
    rating: "TV-MA",
    year: 2024,
    duration: "Season 1",
    match: 91,
    synopsis: "A research station on the edge of the solar system receives a transmission from beyond the heliopause. What they decode changes everything — and unleashes something that was never meant to be found.",
    cast: ["Tobias Wren", "Mila Dorn"],
    poster: "assets/images/poster_horror_1.png",
    hero: "assets/images/hero_banner_2.png",
    featured: false,
    category: ["scifi", "horror", "originals"]
  },
  // ── Drama ──────────────────────────────────────
  {
    id: 7,
    title: "The Weight of Water",
    genre: ["Drama", "Family"],
    rating: "TV-14",
    year: 2023,
    duration: "Season 1",
    match: 88,
    synopsis: "A sweeping family saga spanning three generations of a coastal fishing family in Ireland. When a long-buried secret surfaces, it threatens to unravel the bonds that have held them together for decades.",
    cast: ["Fiona Brennan", "Patrick O'Malley", "Sienna Walsh"],
    poster: "assets/images/poster_drama_1.png",
    hero: "assets/images/hero_banner_1.png",
    featured: false,
    category: ["drama", "originals", "topPicks"]
  },
  {
    id: 8,
    title: "Glass Houses",
    genre: ["Drama", "Mystery"],
    rating: "TV-MA",
    year: 2024,
    duration: "Season 2",
    match: 93,
    synopsis: "The prestigious Hartwell family appears perfect from the outside. But when the youngest daughter goes missing, detective Priya Shah uncovers a web of lies, addiction, and long-hidden violence.",
    cast: ["Priya Shah", "James Hartwell", "Claire Moss"],
    poster: "assets/images/poster_drama_2.png",
    hero: "assets/images/hero_banner_2.png",
    featured: false,
    category: ["drama", "crime", "originals"]
  },
  {
    id: 9,
    title: "Meridian Blue",
    genre: ["Drama", "Romance"],
    rating: "TV-14",
    year: 2023,
    duration: "1h 52m",
    match: 85,
    synopsis: "Two strangers meet on a cross-country train journey and share a single transformative night of honesty, vulnerability, and unexpected connection.",
    cast: ["Lena Farrow", "Nate Rios"],
    poster: "assets/images/poster_drama_3.png",
    hero: "assets/images/hero_banner_1.png",
    featured: false,
    category: ["drama", "romance"]
  },
  // ── Comedy ─────────────────────────────────────
  {
    id: 10,
    title: "Absolute Disaster",
    genre: ["Comedy", "Sitcom"],
    rating: "TV-14",
    year: 2024,
    duration: "Season 3",
    match: 90,
    synopsis: "Four wildly incompatible roommates accidentally start a catering company and somehow become the city's most sought-after event planners — despite catastrophic results at every single event.",
    cast: ["Jade Liu", "Marcus Webb", "Priti Kapoor", "Leo Santos"],
    poster: "assets/images/poster_comedy_1.png",
    hero: "assets/images/hero_banner_1.png",
    featured: false,
    category: ["comedy", "trending"]
  },
  {
    id: 11,
    title: "Office Chaos",
    genre: ["Comedy", "Mockumentary"],
    rating: "TV-14",
    year: 2023,
    duration: "Season 2",
    match: 86,
    synopsis: "A documentary crew follows the employees of the world's most dysfunctional startup as they attempt to build an app that supposedly solves every human problem simultaneously.",
    cast: ["Benny Park", "Sandra Quinn", "Dev Malhotra"],
    poster: "assets/images/poster_comedy_2.png",
    hero: "assets/images/hero_banner_2.png",
    featured: false,
    category: ["comedy", "originals"]
  },
  // ── Horror ─────────────────────────────────────
  {
    id: 12,
    title: "The Hollow",
    genre: ["Horror", "Supernatural"],
    rating: "TV-MA",
    year: 2024,
    duration: "Season 1",
    match: 95,
    synopsis: "When the Calloway family moves into their ancestral home in the remote highlands, they begin experiencing terrifying visions. The house has been waiting for them — and it won't let go.",
    cast: ["Ellen Gray", "Thomas Calloway", "Young Moira"],
    poster: "assets/images/poster_horror_1.png",
    hero: "assets/images/hero_banner_2.png",
    featured: true,
    category: ["horror", "trending", "originals"]
  },
  {
    id: 13,
    title: "Undertow",
    genre: ["Horror", "Thriller"],
    rating: "TV-MA",
    year: 2023,
    duration: "1h 37m",
    match: 87,
    synopsis: "A coastal town is terrorized by a series of drownings that investigators cannot explain. Marine biologist Dr. Sam Ito dives deeper — literally and figuratively — than anyone should.",
    cast: ["Sam Ito", "Chief Reyes", "Marta Flynn"],
    poster: "assets/images/poster_horror_2.png",
    hero: "assets/images/hero_banner_1.png",
    featured: false,
    category: ["horror", "crime"]
  },
  // ── Documentary ────────────────────────────────
  {
    id: 14,
    title: "Invisible Hands",
    genre: ["Documentary"],
    rating: "TV-14",
    year: 2024,
    duration: "1h 28m",
    match: 91,
    synopsis: "An eye-opening investigation into the hidden supply chains that power our everyday lives — and the human cost behind every product we take for granted.",
    cast: ["Narrated by Amara Osei"],
    poster: "assets/images/poster_drama_1.png",
    hero: "assets/images/hero_banner_1.png",
    featured: false,
    category: ["documentary", "trending"]
  },
  {
    id: 15,
    title: "Deep Blue Unknown",
    genre: ["Documentary", "Nature"],
    rating: "TV-G",
    year: 2023,
    duration: "1h 15m",
    match: 94,
    synopsis: "Follow a team of ocean explorers as they descend to the deepest unexplored trenches on Earth and encounter creatures science never imagined could exist.",
    cast: ["Dr. Yuki Tanaka", "Marine Crew"],
    poster: "assets/images/poster_scifi_2.png",
    hero: "assets/images/hero_banner_2.png",
    featured: false,
    category: ["documentary", "originals"]
  },
  // ── Anime ──────────────────────────────────────
  {
    id: 16,
    title: "Phantom Ronin",
    genre: ["Anime", "Action"],
    rating: "TV-MA",
    year: 2024,
    duration: "Season 1",
    match: 98,
    synopsis: "In a feudal Japan that never was, a masterless samurai with supernatural abilities wanders the land seeking redemption — only to discover his past holds a secret that could destroy everything.",
    cast: ["Kenji Hayashi", "Voice of Kuro"],
    poster: "assets/images/poster_action_2.png",
    hero: "assets/images/hero_banner_2.png",
    featured: false,
    category: ["anime", "action", "trending", "topPicks"]
  },
  {
    id: 17,
    title: "Crystal Arc",
    genre: ["Anime", "Fantasy"],
    rating: "TV-PG",
    year: 2023,
    duration: "Season 2",
    match: 93,
    synopsis: "A young girl discovers she can manipulate crystallized emotions and is recruited into a guild of elemental wielders tasked with preventing the world's emotional collapse.",
    cast: ["Luna", "Master Ryu", "Tavi"],
    poster: "assets/images/poster_scifi_1.png",
    hero: "assets/images/hero_banner_1.png",
    featured: false,
    category: ["anime", "scifi", "originals"]
  },
  // ── Continue Watching (user's list) ────────────
  {
    id: 18,
    title: "Rogue Signal",
    genre: ["Thriller", "Espionage"],
    rating: "TV-MA",
    year: 2024,
    duration: "Season 1",
    match: 95,
    synopsis: "A signals intelligence officer at a black site intercepts a transmission that shouldn't exist — one that proves her own agency has gone rogue.",
    cast: ["Hana Park", "Director Walsh"],
    poster: "assets/images/poster_crime_1.png",
    hero: "assets/images/hero_banner_2.png",
    featured: false,
    progress: 65,
    category: ["continueWatching", "action", "trending"]
  },
  {
    id: 19,
    title: "Beyond the Ridge",
    genre: ["Drama", "Western"],
    rating: "TV-14",
    year: 2023,
    duration: "Season 2",
    match: 88,
    synopsis: "A former outlaw turned frontier sheriff must protect her town from a ruthless railroad baron willing to burn everything down to get what he wants.",
    cast: ["Mae Colton", "Sheriff Cruz", "Baron Remington"],
    poster: "assets/images/poster_drama_2.png",
    hero: "assets/images/hero_banner_1.png",
    featured: false,
    progress: 30,
    category: ["continueWatching", "drama"]
  },
  {
    id: 20,
    title: "Frequency",
    genre: ["Sci-Fi", "Mystery"],
    rating: "TV-14",
    year: 2024,
    duration: "Season 1",
    match: 90,
    synopsis: "A radio operator in 1987 makes contact with someone claiming to be transmitting from 2024. As they exchange information, both realize they can change each other's timelines — with dangerous consequences.",
    cast: ["Dan Cooper", "Future Dana"],
    poster: "assets/images/poster_scifi_2.png",
    hero: "assets/images/hero_banner_2.png",
    featured: false,
    progress: 80,
    category: ["continueWatching", "scifi", "trending"]
  }
];

// ── Row Definitions ─────────────────────────────
const ROWS = [
  { id: "continueWatching", label: "Continue Watching for You", numbered: false, large: false },
  { id: "trending",         label: "Trending Now",              numbered: true,  large: false },
  { id: "topPicks",         label: "Top Picks for You",         numbered: false, large: false },
  { id: "originals",        label: "Netflix Originals",         numbered: false, large: true  },
  { id: "action",           label: "Action & Thriller",         numbered: false, large: false },
  { id: "scifi",            label: "Sci-Fi & Fantasy",          numbered: false, large: false },
  { id: "drama",            label: "Drama",                     numbered: false, large: false },
  { id: "comedy",           label: "Comedies",                  numbered: false, large: false },
  { id: "horror",           label: "Horror",                    numbered: false, large: false },
  { id: "anime",            label: "Anime",                     numbered: false, large: false }
];

// ── Featured Hero Titles ────────────────────────
const FEATURED = CONTENT.filter(c => c.featured);

// ── Helpers ─────────────────────────────────────
function getByCategory(cat) {
  return CONTENT.filter(c => c.category.includes(cat));
}

function getById(id) {
  return CONTENT.find(c => c.id === id);
}
