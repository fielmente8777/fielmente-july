// Service types used across industries. Each builder takes an industry profile and returns
// page content tailored to it (guests, booking channels, searches, peak seasons, review sites).

import type { IndustryProfile, ServiceKey, ServiceType } from "@/@types/@industryTemplateType";
import { serviceAngle } from "./angles";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const q = (s: string) => `“${s}”`;

/** Wording that differs between places guests stay overnight and places they visit (restaurants, venues, tours). */
const STAY_PREFIXES = ["hotel", "resort", "homestay-villa", "wellness-retreat"];
const isStay = (I: IndustryProfile) => STAY_PREFIXES.includes(I.prefix);
const isFood = (I: IndustryProfile) => I.prefix === "restaurant" || I.prefix === "cloud-kitchen";
/** When to ask for a review: "check-out", "the meal", "the event", "the trip". */
const afterVisit = (I: IndustryProfile) =>
  isStay(I) ? "check-out" : isFood(I) ? "the meal" : I.prefix === "wedding-venue" ? "the event" : "the trip";
const duringVisit = (I: IndustryProfile) =>
  isStay(I) ? "during the stay" : isFood(I) ? "during service" : I.prefix === "wedding-venue" ? "during the event" : "during the trip";

/** Short plural used in titles, e.g. "ChatGPT Ads for Homestays & Villas". */
const SHORT_PLURAL: Record<string, string> = {
  hotel: "Hotels",
  resort: "Resorts",
  restaurant: "Restaurants",
  "homestay-villa": "Homestays & Villas",
  "wellness-retreat": "Wellness Retreats",
  "wedding-venue": "Wedding Venues",
  travel: "Travel Companies",
  "cloud-kitchen": "Cloud Kitchens",
};
const shortPlural = (I: IndustryProfile) => SHORT_PLURAL[I.prefix] ?? cap(I.plural);

/** ChatGPT Ads: what a guest in each industry might ask, and what to promote in reply. */
const CHATGPT_ANGLE: Record<string, { ask: string; offer: string; note?: string; faq?: string }> = {
  hotel: { ask: "a quiet business hotel near Cyber City with airport pickup", offer: "corporate rates, long-stay deals and weekend packages" },
  resort: { ask: "a family resort within four hours of Delhi with a pool and activities for kids", offer: "weekend packages, meal plans and school-holiday offers" },
  restaurant: { ask: "a rooftop restaurant in Udaipur for an anniversary dinner", offer: "set menus, chef's tables, festive dinners and private dining" },
  "homestay-villa": { ask: "a pet-friendly villa in Goa with a private pool for six friends", offer: "whole-villa stays, long-weekend packages and workations" },
  "wellness-retreat": {
    ask: "a beginner-friendly yoga retreat in Rishikesh for a week",
    offer: "programme dates, retreat packages and early-bird prices",
    faq: "Yes, with care. Campaigns avoid health claims and medical topics, and promote what ChatGPT ads can show: yoga holidays, programme dates and retreat packages.",
    note: "OpenAI keeps ads away from health and mental-health conversations, so retreat campaigns are built around travel, yoga and holiday-planning questions rather than medical ones, and claims stay within ad policy.",
  },
  "wedding-venue": { ask: "a destination wedding venue near Jaipur for 250 guests", offer: "wedding packages, venue tours and planner offers" },
  travel: { ask: "a six-day Ladakh trip with a bike rental in July", offer: "fixed departures, custom itineraries and group tours" },
  "cloud-kitchen": {
    ask: "healthy weekday lunch delivery in Gurugram under ₹300",
    offer: "meal subscriptions, office lunches and party orders",
    faq: "Usually as a small test. Subscriptions, office lunches and catering suit ChatGPT better than single delivery orders, which people still place in the apps.",
    note: "Few people order tonight's dinner through an AI assistant, so for most cloud kitchens ChatGPT ads are a small test for subscriptions, office lunches and catering rather than a daily-order channel.",
  },
};
const chatgptAngle = (I: IndustryProfile) => CHATGPT_ANGLE[I.prefix] ?? { ask: I.searches[0], offer: "your best offers" };

/** Blog guides linked from each industry's ChatGPT Ads page. */
const chatgptGuides = (I: IndustryProfile) => {
  const g = (title: string, slug: string, body: string) => ({ title, body, href: `/${slug}/` });
  const byPrefix: Record<string, ReturnType<typeof g>> = {
    hotel: g("ChatGPT Ads for hotels in India", "chatgpt-ads-for-hotels-resorts-in-india-complete-2026-guide", "The complete 2026 guide for hotels and resorts."),
    resort: g("ChatGPT Ads for resorts", "chatgpt-ads-for-resorts-a-direct-booking-playbook", "A direct-booking playbook for resorts."),
    "wellness-retreat": g("ChatGPT Ads for wellness resorts", "chatgpt-ads-for-wellness-and-ayurveda-resorts", "Campaign ideas for wellness and Ayurveda retreats."),
    "wedding-venue": g("Advertising a wedding venue on ChatGPT", "how-to-advertise-a-destination-wedding-resort-on-chatgpt", "How destination wedding venues can use ChatGPT Ads."),
    "homestay-villa": g("ChatGPT Ads for boutique stays", "chatgpt-ads-for-boutique-hotels-campaign-structure-and-budget", "Campaign structure and budget for smaller properties."),
  };
  return [
    byPrefix[I.prefix] ?? g("ChatGPT sponsored ads explained", "chatgpt-sponsored-ads-explained-for-indian-businesses", "What ChatGPT ads are and how Indian businesses can use them."),
    g("ChatGPT Ads cost in India", "chatgpt-ads-cost-in-india-minimum-budget-and-pricing", "Minimum budgets, pricing and what a fair test costs."),
  ];
};

export const serviceTypes: Record<ServiceKey, ServiceType> = {
  "google-ads": {
    key: "google-ads",
    label: "Google Ads",
    icon: "search",
    image: "/images/GOOGLE-ADS-10.webp",
    card: (I) => `Search and Maps ads that reach ${I.guests} ready to ${I.bookAction}`,
    products: ["hotel-call-management-system", "hotel-whatsapp-marketing", "hotel-crm"],
    platforms: (I) => (isStay(I) ? ["google-ads", "google-hotels"] : ["google-ads", "google-maps"]),
    guides: (I) =>
      isStay(I)
        ? [
            { title: "Google Hotel Ads", body: "Your direct rate in Google's hotel price results, bid for profit.", href: "/google-hotel-ads-agency/" },
            { title: "Google Hotel Center", body: "Organic booking links and accurate rates on Search and Maps.", href: "/google-hotel-center/" },
            { title: "ChatGPT Ads", body: "Sponsored placements for guests who plan trips with AI.", href: "/chatgpt-ads-agency/" },
          ]
        : [
            { title: "ChatGPT Ads", body: "Sponsored placements for people who plan with AI.", href: "/chatgpt-ads-agency/" },
            { title: "Meta ads for hospitality", body: "Facebook and Instagram ads judged on enquiries and bookings.", href: "/hospitality-meta-ads-agency/" },
          ],
    build: (I) => ({
      heroTitle: `${I.name} Google Ads that turn searches into ${I.guests}`,
      heroLede: `Show up when people search ${q(I.searches[0])} or ${q(I.searches[1])}, then send them straight to call, WhatsApp or ${I.bookAction}. Every rupee is tracked to an enquiry.`,
      without: [
        `Competitors and ${I.channels.split(",")[0]} take the top ad slots for your own area`,
        "Broad keywords waste budget on people who will never visit",
        "Calls and WhatsApp chats from ads are not counted, so nobody knows what works",
      ],
      withList: [
        `Campaigns built around high-intent searches near your ${I.noun}`,
        "Negative keywords and location targeting that cut wasted spend every week",
        "Calls, WhatsApp chats, forms and bookings tracked as separate conversions",
      ],
      featuresLede: `Google Ads set up and run by people who only work with hospitality, so the ads speak to ${I.audience}.`,
      features: [
        { icon: "search", title: "Search campaigns", body: `Ads for searches like ${q(I.searches[2] ?? I.searches[0])}, grouped by intent so each ad matches what was searched.` },
        { icon: "pin", title: "Google Maps and local ads", body: `Your ${I.noun} pinned at the top of Maps for nearby searches, with directions and click-to-call.` },
        { icon: "target", title: "Brand protection", body: `Your name searched? Your ad shows first, not an aggregator or ${I.channels.split(",")[0]}.` },
        { icon: "phone", title: "Call and WhatsApp tracking", body: "Call extensions, WhatsApp buttons and forms each tracked, so budgets follow real enquiries." },
        { icon: "calendar", title: "Budgets that follow demand", body: `More spend around ${I.peaks}; less on quiet days that never convert.` },
        { icon: "bars", title: "Weekly optimisation", body: "Search terms reviewed every week, waste blocked, best ads given more budget." },
      ],
      steps: [
        { title: "Account audit", body: "Current campaigns, search terms, tracking and wasted spend reviewed." },
        { title: "Tracking first", body: "Calls, WhatsApp, forms and bookings set up as conversions before scaling." },
        { title: "Launch", body: "Intent-based campaigns, ads and landing pages go live with a test budget." },
        { title: "Optimise and scale", body: "Weekly search-term cleanup, bid changes and budget moved to what converts." },
      ],
      measure: ["Enquiries and cost per enquiry", "Calls and WhatsApp chats from ads", `${cap(I.bookAction)} actions on your website`, "Search impression share for your key terms"],
      faqs: [
        { q: `How much should a ${I.noun} spend on Google Ads?`, a: "Start with a test budget you are comfortable with for one to two months. We scale only the campaigns that bring enquiries at a cost you are happy with." },
        { q: "Do you charge a percentage of ad spend?", a: "We agree a fixed monthly management fee upfront, so our advice on budget is never tied to spending more." },
        { q: "Who owns the Google Ads account?", a: "You do. We work inside your account, and everything we build stays with you." },
        { q: "How soon will we see enquiries?", a: "Search ads can bring enquiries within the first week. The first month is about learning which searches convert; results usually improve from month two." },
      ],
    }),
  },
  /* ── Social Media Management ─────────────────────────────── */
  "social-media-management": {
    key: "social-media-management",
    label: "Social Media Management",
    icon: "share",
    image: "/home/social-media-management.png",
    card: (I) => `Instagram and Facebook that make ${I.guests} want to ${I.bookAction}`,
    products: ["hotel-social-media-management-tool", "hotel-conversational-tool"],
    platforms: () => ["instagram", "facebook"],
    build: (I) => ({
      heroTitle: `${I.name} social media that turns followers into ${I.guests}`,
      heroLede: `We plan, create and manage your ${I.noun}'s Instagram and Facebook — showing off your ${I.showcase} — and make it easy for people to ${I.bookAction} straight from a post or DM.`,
      without: [
        "Posting whenever someone finds the time",
        "Beautiful photos, but no reason to book now",
        `DMs from interested ${I.guests} answered late, or never`,
      ],
      withList: [
        `A monthly calendar planned around ${I.peaks}`,
        "Reels and posts with a clear next step — enquire, book, visit",
        "Every DM answered quickly and tracked as a lead",
      ],
      featuresLede: `Built for ${I.plural}, run by a team that knows hospitality.`,
      features: [
        { icon: "calendar", title: "Monthly content calendar", body: `Posts, reels and stories planned around ${I.peaks}, offers and events.` },
        { icon: "camera", title: "Reels and creatives", body: `Short videos and designs that show off your ${I.showcase}.` },
        { icon: "pen", title: "Captions in your voice", body: "On-brand captions, hashtags and calls to action for every post." },
        { icon: "chats", title: "Community and DMs", body: "Comments and messages answered, with enquiries passed to your team." },
        { icon: "megaphone", title: "Boosts for key posts", body: "Small paid boosts behind the posts most likely to drive enquiries." },
        { icon: "bars", title: "Monthly reporting", body: "Reach, engagement, profile visits and enquiries — not just likes." },
      ],
      steps: [
        { title: "Audit and strategy", body: `We review your profiles and a few competing ${I.plural}, then agree goals and tone.` },
        { title: "Content plan", body: "A monthly calendar for approval, with themes, formats and offers." },
        { title: "Create and publish", body: "We produce, schedule and post — you approve before anything goes live." },
        { title: "Engage and improve", body: "We manage comments and DMs and double down on what works." },
      ],
      measure: ["Reach and engagement per post", "Profile visits and link clicks", "DMs and enquiries from social", `${cap(I.guests)} who mention finding you on Instagram`],
      faqs: [
        { q: "Do you shoot photos and videos?", a: `Yes. We can plan and run shoots at your ${I.noun}, or work with your existing content.` },
        { q: "How many posts do we get each month?", a: "It depends on the plan. We agree a monthly number of posts, reels and stories before we start." },
        { q: "Will we approve posts before they go live?", a: "Always. You approve the calendar and the posts." },
        { q: "Can social media really bring bookings?", a: `Yes, when every post gives people a reason and a way to ${I.bookAction} — and every DM is answered quickly.` },
      ],
    }),
  },

  /* ── Local SEO ───────────────────────────────────────────── */
  "local-seo": {
    key: "local-seo",
    label: "Local SEO",
    icon: "pin",
    image: "/home/local-seo.png",
    card: (I) => `Show up on Google Maps when ${I.guests} search nearby`,
    products: ["hotel-local-seo", "hotel-call-management-system"],
    platforms: (I) => (isFood(I) ? ["google-business-profile", "zomato", "swiggy"] : ["google-business-profile", "google"]),
    build: (I) => ({
      heroTitle: `${I.name} local SEO that puts you on the map — literally`,
      heroLede: `When ${I.guests} search ${q(I.searches[0])} or ${q(I.searches[1])}, Google Maps decides who they call. We optimise your Google Business Profile and local presence so it's you.`,
      without: [
        "An incomplete or outdated Google Business Profile",
        "Name, address and phone that differ across listings",
        `Competing ${I.plural} ranking above you in the map pack`,
      ],
      withList: [
        "A complete, active Google Business Profile",
        "Consistent details across every directory and platform",
        "More calls, direction requests and website visits from Maps",
      ],
      featuresLede: "Everything that decides whether you show up in the local results.",
      features: [
        { icon: "pin", title: "Google Business Profile optimisation", body: "Categories, services, photos, attributes and descriptions set up properly." },
        { icon: "list", title: "Citations and NAP consistency", body: "Your name, address and phone number correct everywhere they appear." },
        { icon: "star", title: "Review strategy", body: `A simple system to get more reviews on ${I.reviewSites} — and reply to them.` },
        { icon: "news", title: "Posts and offers", body: "Regular Google posts for offers, events and news." },
        { icon: "search", title: "Local keyword pages", body: `Website pages for searches like ${q(I.searches[2])}.` },
        { icon: "bars", title: "Local ranking reports", body: "Where you rank on the map for your key searches, month by month." },
      ],
      steps: [
        { title: "Local audit", body: "Your profile, listings, reviews and rankings against nearby competitors." },
        { title: "Fix the foundations", body: "Profile, categories, photos and consistent details everywhere." },
        { title: "Build signals", body: "Reviews, posts, local pages and citations, every month." },
        { title: "Track and grow", body: "Rankings, calls and direction requests reported monthly." },
      ],
      measure: ["Map-pack rankings for your key searches", "Calls and direction requests from Google", "Website clicks from your profile", "Review count and rating"],
      faqs: [
        { q: "How long does local SEO take?", a: "Profile fixes can show results within weeks; rankings for competitive searches usually build over two to four months." },
        { q: "Do you handle fake or unfair reviews?", a: "We help you respond professionally and report reviews that break Google's policies." },
        { q: "We have more than one location. Can you help?", a: "Yes. Each location gets its own optimised profile and local page." },
        { q: "Is this different from website SEO?", a: "Yes. Local SEO focuses on Google Maps and nearby searches; website SEO focuses on your site ranking in the main results." },
      ],
    }),
  },

  /* ── Website SEO ─────────────────────────────────────────── */
  "website-seo": {
    key: "website-seo",
    label: "Website SEO",
    icon: "search",
    image: "/home/website-seo.png",
    card: (I) => `Rank your website for the searches ${I.guests} actually make`,
    products: ["hotel-cms", "hotel-booking-engine"],
    platforms: () => ["google", "google-search-console", "google-analytics"],
    build: (I) => ({
      heroTitle: `${I.name} SEO that brings ${I.guests} to your own website`,
      heroLede: `Rank for the searches that lead to bookings — like ${q(I.searches[1])} — so ${I.guests} land on your site, not on ${I.channels.split(",")[0]}.`,
      without: [
        `Aggregators and ${I.channels.split(",")[0]} outrank your own website`,
        "Slow pages and technical errors hold rankings back",
        "Content that doesn't answer what people search for",
      ],
      withList: [
        "Pages built around high-intent searches in your area",
        "A fast, technically sound site Google can crawl easily",
        "Organic traffic that turns into enquiries and bookings",
      ],
      featuresLede: "Technical, on-page and content SEO, done for hospitality.",
      features: [
        { icon: "zap", title: "Technical SEO", body: "Speed, mobile, indexing, schema markup and site structure fixed." },
        { icon: "search", title: "Keyword research", body: `The searches ${I.audience} use when planning, mapped to pages.` },
        { icon: "file", title: "On-page optimisation", body: "Titles, headings, copy and internal links for every key page." },
        { icon: "pen", title: "Content and blogs", body: "Guides and articles that rank and lead readers to book." },
        { icon: "link", title: "Authority building", body: "Relevant links from travel, local and industry sites." },
        { icon: "line", title: "Rank and traffic tracking", body: "Keyword positions, organic traffic and conversions every month." },
      ],
      steps: [
        { title: "SEO audit", body: "Technical health, content gaps and competitor rankings." },
        { title: "Strategy", body: "Target keywords mapped to pages, with priorities." },
        { title: "Fix and build", body: "Technical fixes, page optimisation and new content." },
        { title: "Grow", body: "Monthly content, links and reporting." },
      ],
      measure: ["Rankings for target keywords", "Organic traffic to key pages", "Enquiries and bookings from organic search", "Core Web Vitals and technical health"],
      faqs: [
        { q: "How long before SEO shows results?", a: "Technical fixes help quickly, but meaningful ranking gains usually take three to six months." },
        { q: "Do you write the content?", a: "Yes, with your input on what makes your property special." },
        { q: "Will you change our website?", a: "We make SEO changes to your existing site, or rebuild it if the platform is holding you back." },
        { q: "Do you guarantee #1 rankings?", a: "No honest agency can. We commit to a clear plan, the work, and transparent reporting." },
      ],
    }),
  },

  /* ── AI Search Optimization ──────────────────────────────── */
  "ai-search-optimization": {
    key: "ai-search-optimization",
    label: "AI Search Optimization",
    icon: "sparkles",
    image: "/home/ai-search-optimization.png",
    card: () => `Get recommended by ChatGPT, Gemini and Google AI Overviews`,
    products: ["hotel-cms", "hotel-local-seo"],
    platforms: () => ["chatgpt", "gemini", "perplexity", "google"],
    build: (I) => ({
      heroTitle: `Get your ${I.noun} recommended by AI search`,
      heroLede: `More ${I.guests} now ask ChatGPT, Gemini or Google's AI Overviews where to go. We make sure your ${I.noun} is understood, trusted and recommended when they do.`,
      without: [
        "AI assistants don't mention you — or get your details wrong",
        "Website content AI tools can't easily read or quote",
        "No idea how you appear in AI answers",
      ],
      withList: [
        "Clear, structured information AI tools can use",
        "Consistent facts across your site, listings and reviews",
        "Regular checks on how AI assistants describe you",
      ],
      featuresLede: "Generative engine optimisation (GEO) for hospitality brands.",
      features: [
        { icon: "brain", title: "AI visibility audit", body: `How ChatGPT, Gemini and Perplexity answer questions like ${q(I.searches[1])}.` },
        { icon: "file", title: "Answer-ready content", body: "FAQ and guide content written the way people ask questions." },
        { icon: "layers", title: "Structured data", body: "Schema markup so machines understand your offering, location and prices." },
        { icon: "badge", title: "Entity consistency", body: `The same facts across your website and your listings on ${I.reviewSites}.` },
        { icon: "star", title: "Reviews and mentions", body: "Signals AI tools rely on: reviews, press and trusted mentions." },
        { icon: "bars", title: "AI answer tracking", body: "Monthly checks on where and how you're recommended." },
      ],
      steps: [
        { title: "Audit AI answers", body: `We test the questions ${I.guests} ask and record who gets recommended.` },
        { title: "Fix the facts", body: "Correct and align your information everywhere it appears." },
        { title: "Publish answer content", body: "Pages and FAQs that answer real questions clearly." },
        { title: "Track and refine", body: "Re-test every month and adjust." },
      ],
      measure: ["Mentions in AI answers for key questions", "Accuracy of facts AI tools share", "Traffic from AI assistants and AI Overviews", "Growth in branded searches"],
      faqs: [
        { q: "What is AI search optimisation?", a: "Also called GEO, it's making sure AI assistants like ChatGPT and Gemini understand and recommend your business when people ask for suggestions." },
        { q: "Is it different from SEO?", a: "It builds on SEO, but focuses on clear facts, structured data and trusted mentions that AI tools use to form answers." },
        { q: "Can you guarantee ChatGPT will recommend us?", a: "No one can guarantee what an AI says, but you can make it far more likely by giving it clear, consistent, trusted information." },
        { q: "Do we still need regular SEO?", a: "Yes. Strong SEO and a good Google profile are the foundation AI search relies on." },
      ],
    }),
  },

  /* ── Preopening Marketing ────────────────────────────────── */
  "preopening-marketing": {
    key: "preopening-marketing",
    label: "Preopening Marketing",
    icon: "rocket",
    image: "/home/preopening-marketing.png",
    card: (I) => `Open your ${I.noun} with bookings already on the calendar`,
    products: ["hotel-booking-engine", "hotel-cms", "hotel-channel-manager"],
    platforms: () => ["google-ads", "instagram", "google-business-profile"],
    build: (I) => ({
      heroTitle: `Preopening marketing that opens your ${I.noun} with bookings in hand`,
      heroLede: `The months before opening decide your first year. We build your brand, website, listings and launch campaigns so ${I.guests} are booking before the doors open.`,
      without: [
        "Opening day arrives with an empty calendar",
        "Website, listings and booking engine ready too late",
        "No audience built before launch",
      ],
      withList: [
        "A launch plan working back from opening day",
        "Website, booking engine and OTA listings live early",
        "A waitlist and launch offers that fill the first months",
      ],
      featuresLede: "Everything a new property needs, in the right order.",
      features: [
        { icon: "palette", title: "Brand and positioning", body: "Name, identity and a clear promise for your target guests." },
        { icon: "devices", title: "Website and booking engine", body: "Live early, taking enquiries and pre-launch bookings." },
        { icon: "layers", title: "Listings setup", body: `Google profile and ${I.channels.split(",").slice(0, 2).join(" and ")} listings ready for launch.` },
        { icon: "users", title: "Waitlist and launch offers", body: "Build an audience and reward early bookers." },
        { icon: "megaphone", title: "Launch campaigns", body: "Social, ads and PR timed to the opening." },
        { icon: "calendar", title: "Launch timeline", body: "A week-by-week plan from 120 days out to the first month open." },
      ],
      steps: [
        { title: "Positioning", body: "Who you're for, what makes you different, and your launch pricing." },
        { title: "Build the foundations", body: "Brand, website, booking engine, listings and content." },
        { title: "Build demand", body: "Social, waitlist, PR and influencer previews." },
        { title: "Launch and learn", body: "Launch campaigns, then optimise from real bookings." },
      ],
      measure: ["Waitlist sign-ups before launch", "Bookings on the books at opening", "Occupancy in the first 90 days", "Cost per booking by channel"],
      faqs: [
        { q: "When should we start preopening marketing?", a: "Ideally four to six months before opening, so there's time to build the brand, website and listings properly." },
        { q: "Can you take pre-launch bookings?", a: "Yes. The booking engine can take bookings for dates after your opening day." },
        { q: "Do you also help with rebranding an existing property?", a: "Yes. A relaunch follows much the same plan." },
        { q: "Do you handle OTA setup?", a: "Yes. We set up and optimise your listings so they're ready on day one." },
      ],
    }),
  },

  /* ── OTA Management ──────────────────────────────────────── */
  "ota-management": {
    key: "ota-management",
    label: "OTA Management",
    icon: "layers",
    image: "/home/ota-management.png",
    card: (I) => `Better rankings and conversion on ${I.channels.split(",")[0]} and other OTAs`,
    products: ["hotel-channel-manager", "hotel-booking-engine"],
    platforms: (I) => (I.prefix === "homestay-villa" ? ["airbnb", "booking", "makemytrip", "agoda"] : ["booking", "makemytrip", "agoda", "expedia"]),
    guides: () => [
      { title: "OTA ads", body: "Booking.com, Agoda and Expedia sponsored listings, for need dates only.", href: "/ota-ads-management/" },
      { title: "Hotel metasearch", body: "Your direct rate on Google, Tripadvisor, trivago and Kayak.", href: "/hotel-metasearch-marketing-agency/" },
      { title: "Google Hotel Center", body: "Organic booking links that put your direct rate beside the OTAs.", href: "/google-hotel-center/" },
    ],
    build: (I) => ({
      heroTitle: `${I.name} OTA management that ranks higher and sells smarter`,
      heroLede: `We manage your listings on ${I.channels} — content, rates, promotions and reviews — so you win more OTA bookings while building your direct share.`,
      without: [
        "Listings with weak photos and incomplete content",
        "Promotions switched on without a plan",
        "Rates and availability out of sync across extranets",
      ],
      withList: [
        "Complete, high-converting listings on every OTA",
        "Promotions and visibility programmes used deliberately",
        "Rates and inventory managed from one place",
      ],
      featuresLede: "Day-to-day extranet management by a team that does it every day.",
      features: [
        { icon: "camera", title: "Listing content", body: "Photos, descriptions, amenities and room details that convert." },
        { icon: "percent", title: "Promotions and deals", body: "The right promotions for your dates — not every discount the OTA suggests." },
        { icon: "trend", title: "Ranking and visibility", body: "Content score, reviews and programmes that lift your position." },
        { icon: "star", title: "Review responses", body: "Every OTA review answered professionally." },
        { icon: "refresh", title: "Rate and inventory updates", body: "Kept in sync through the channel manager." },
        { icon: "bars", title: "OTA performance reports", body: "Bookings, revenue, conversion and commission by channel." },
      ],
      steps: [
        { title: "Listing audit", body: "Content score, ranking, conversion and reviews on each OTA." },
        { title: "Optimise", body: "Content, photos, room mapping and policies fixed." },
        { title: "Manage weekly", body: "Rates, promotions, reviews and extranet messages." },
        { title: "Balance with direct", body: "Grow OTA revenue while shifting repeat guests to direct." },
      ],
      measure: ["OTA ranking and visibility", "Listing conversion rate", "Bookings and revenue by OTA", "Commission paid as a share of revenue"],
      faqs: [
        { q: "Which OTAs do you manage?", a: `The ones that matter for your market — typically ${I.channels}.` },
        { q: "Won't more OTA bookings hurt direct bookings?", a: "Not when it's managed well. OTAs bring discovery; we then give guests reasons to book direct next time." },
        { q: "Do we need a channel manager?", a: "It's strongly recommended so rates and availability stay in sync. We can set up ours or work with yours." },
        { q: "Who talks to the OTA market managers?", a: "We can, on your behalf, with your approval on commercial decisions." },
      ],
    }),
  },

  /* ── OTA Listing ─────────────────────────────────────────── */
  "ota-listing": {
    key: "ota-listing",
    label: "OTA Listing",
    icon: "clipboard",
    image: "/industry/Bookingman.webp",
    heroPhoto: true,
    card: () => `Get listed correctly on every major OTA`,
    products: ["hotel-channel-manager"],
    platforms: (I) => (I.prefix === "homestay-villa" ? ["airbnb", "booking", "makemytrip", "agoda"] : ["booking", "makemytrip", "agoda", "goibibo"]),
    build: (I) => ({
      heroTitle: `Get your ${I.noun} listed on every OTA that matters — properly`,
      heroLede: `We set up your property on ${I.channels}, with the right room mapping, photos, policies and rates, so you're bookable everywhere from day one.`,
      without: [
        "Weeks lost to OTA paperwork and back-and-forth",
        "Rooms mapped wrongly, causing booking errors",
        "Thin listings that rank at the bottom",
      ],
      withList: [
        "Listings live quickly on the OTAs you choose",
        "Rooms, rates and policies mapped correctly",
        "Complete content that ranks and converts from the start",
      ],
      featuresLede: "A clean start on every channel.",
      features: [
        { icon: "clipboard", title: "Account setup", body: "Registration, documents and verification handled with you." },
        { icon: "bed", title: "Room and rate mapping", body: "Room types and rate plans set up consistently across channels." },
        { icon: "camera", title: "Photos and descriptions", body: "Professional content uploaded and optimised for each OTA." },
        { icon: "file", title: "Policies and taxes", body: "Cancellation, child, pet and tax settings configured correctly." },
        { icon: "link", title: "Channel manager connection", body: "Each OTA connected so inventory stays in sync." },
        { icon: "check", title: "Go-live checks", body: "Test bookings and a final review before you go live." },
      ],
      steps: [
        { title: "Choose channels", body: "Which OTAs suit your market and guests." },
        { title: "Prepare content", body: "Photos, descriptions, rooms and policies in one pack." },
        { title: "Set up and connect", body: "Listings created and connected to the channel manager." },
        { title: "Test and launch", body: "Test bookings, then live — with a handover to management." },
      ],
      measure: ["Time to go live on each OTA", "Listing content scores", "First bookings per channel", "Booking errors (target: zero)"],
      faqs: [
        { q: "How long does it take to list on an OTA?", a: "Usually one to three weeks per OTA, depending on verification." },
        { q: "What documents do we need?", a: "Typically ownership or lease proof, GST and bank details, and property photos. We'll send a checklist." },
        { q: "Can you fix our existing listings?", a: "Yes — that's our OTA management service." },
        { q: "Do you charge a commission on OTA bookings?", a: "No. OTAs charge their own commission; our fee is for the setup work." },
      ],
    }),
  },

  /* ── Revenue Management ──────────────────────────────────── */
  "revenue-management": {
    key: "revenue-management",
    label: "Revenue Management",
    icon: "line",
    image: "/images/SEO-15.webp",
    heroPhoto: true,
    card: () => `The right rate, on the right channel, every night`,
    products: ["hotel-channel-manager", "hotel-booking-engine"],
    platforms: () => ["booking", "expedia", "agoda", "makemytrip"],
    build: (I) => ({
      heroTitle: `${I.name} revenue management that earns more from every room`,
      heroLede: `We set and adjust your rates by demand, day and channel — around ${I.peaks} — so you stop leaving money on the table on busy nights and sitting empty on quiet ones.`,
      without: [
        "The same rate all week, whatever the demand",
        "Selling out early at a low rate on peak dates",
        "Pricing decided by gut feel or by the OTA",
      ],
      withList: [
        "Rates that move with demand, events and pickup",
        "Minimum stays and restrictions used on peak dates",
        "A direct rate that's always the best-value option",
      ],
      featuresLede: "Pricing discipline, without hiring a full-time revenue manager.",
      features: [
        { icon: "line", title: "Dynamic pricing", body: "Daily rate recommendations based on demand and bookings on hand." },
        { icon: "search", title: "Competitor rate tracking", body: `Rates of comparable ${I.plural} monitored across channels.` },
        { icon: "calendar", title: "Event and season calendar", body: `Pricing plans for ${I.peaks} and local events.` },
        { icon: "layers", title: "Channel mix", body: "How much to sell through each OTA versus direct." },
        { icon: "percent", title: "Restrictions and packages", body: "Minimum stays, closed-to-arrival and packages on the right dates." },
        { icon: "bars", title: "Revenue reporting", body: "Occupancy, ADR and RevPAR against last year and your competitors." },
      ],
      steps: [
        { title: "Revenue audit", body: "Past performance, pricing, segments and channel mix." },
        { title: "Pricing strategy", body: "Rate structure, seasons, rules and targets." },
        { title: "Daily management", body: "Rates and restrictions adjusted as bookings come in." },
        { title: "Monthly review", body: "What worked, what didn't, and next month's plan." },
      ],
      measure: ["Occupancy", "Average daily rate (ADR)", "Revenue per available room (RevPAR)", "Direct share of room revenue"],
      faqs: [
        { q: "Do we need a revenue manager on staff?", a: "Not necessarily. We act as your remote revenue team, working with your front office and owners." },
        { q: "Will you change rates without asking?", a: "We agree rules and limits with you first, then make day-to-day changes within them." },
        { q: "What data do you need?", a: "Past occupancy and rates, current bookings, and access to your channel manager or extranets." },
        { q: "Does it work for small properties?", a: "Yes. Smaller properties often gain the most from simple, disciplined pricing." },
      ],
    }),
  },

  /* ── Website Development ─────────────────────────────────── */
  "website-development": {
    key: "website-development",
    label: "Website Development",
    icon: "devices",
    image: "/home/website-development.png",
    card: (I) => `A fast, beautiful website built to ${I.bookAction}`,
    products: ["hotel-cms", "hotel-booking-engine", "hotel-ai-chatbot"],
    build: (I) => ({
      heroTitle: `A ${I.noun} website built to turn visitors into ${I.guests}`,
      heroLede: `Beautiful is not enough. We build fast, mobile-first websites that show off your ${I.showcase} and make it effortless to ${I.bookAction} — with SEO and tracking built in.`,
      without: [
        "A slow website that looks dated on mobile",
        "Booking or enquiry buried three clicks deep",
        "Every small change needs a developer",
      ],
      withList: [
        "A fast, mobile-first site in your brand",
        "Clear calls to action on every page — book, WhatsApp, call",
        "An easy CMS so your team can update offers themselves",
      ],
      featuresLede: "Design, development, content and tracking — in one project.",
      features: [
        { icon: "palette", title: "Custom design", body: `A design that feels like your ${I.noun}, not a template.` },
        { icon: "devices", title: "Mobile-first and fast", body: "Built for phones, where most people browse and book." },
        { icon: "calendarCheck", title: "Booking and enquiries", body: `Booking engine, WhatsApp and enquiry forms so people can ${I.bookAction} easily.` },
        { icon: "search", title: "SEO built in", body: "Clean structure, schema markup and on-page SEO from day one." },
        { icon: "file", title: "Easy content management", body: `Update ${isStay(I) ? "rooms, menus, offers" : isFood(I) ? "menus, offers, events" : "packages, offers, pages"} and photos without code.` },
        { icon: "target", title: "Tracking set up", body: "Analytics and conversion tracking for every enquiry and booking." },
      ],
      steps: [
        { title: "Discovery", body: `Your ${I.plural.split(" ")[0]} goals, audience and must-have pages.` },
        { title: "Design", body: "Page designs for approval on desktop and mobile." },
        { title: "Build and content", body: "Development, copy, photos and integrations." },
        { title: "Launch and train", body: "Testing, launch, redirects and a handover to your team." },
      ],
      measure: ["Page speed and Core Web Vitals", "Conversion rate from visit to enquiry or booking", "Direct bookings through the website", "Organic traffic after launch"],
      faqs: [
        { q: "How long does a website take?", a: "Most hospitality websites take four to eight weeks, depending on size and content." },
        { q: "Can we update the website ourselves?", a: "Yes. Every site comes with an easy CMS and a short training session." },
        { q: "Will we lose our Google rankings?", a: "No — we plan redirects and SEO carefully so you keep, and usually improve, your rankings." },
        { q: "Do you provide hosting and maintenance?", a: "Yes, as an optional plan." },
      ],
    }),
  },

  /* ── Sales & Marketing Automation ────────────────────────── */
  "sales-marketing-automation": {
    key: "sales-marketing-automation",
    label: "Sales & Marketing Automation",
    icon: "workflow",
    image: "/home/sales-marketing-automation.png",
    card: (I) => `Every enquiry followed up automatically, every ${I.guests.replace(/s$/, "")} remembered`,
    products: ["hotel-crm", "hotel-whatsapp-marketing", "hotel-email-marketing"],
    platforms: () => ["whatsapp", "instagram"],
    build: (I) => ({
      heroTitle: `${I.name} sales and marketing automation that never drops a lead`,
      heroLede: `Enquiries arrive from Google, Instagram, WhatsApp and calls. We set up the CRM and automations that reply instantly, follow up on time and bring past ${I.guests} back.`,
      without: [
        "Leads scattered across phones, inboxes and notebooks",
        "Follow-ups depend on someone remembering",
        `Past ${I.guests} never hear from you again`,
      ],
      withList: [
        "Every enquiry captured in one CRM, from every channel",
        "Instant replies and timed follow-ups on WhatsApp and email",
        "Birthday, anniversary and return-visit campaigns on autopilot",
      ],
      featuresLede: "Built on the Eazotel CRM, WhatsApp and email tools.",
      features: [
        { icon: "inbox", title: "Lead capture", body: "Website, Google Ads, Meta lead forms, WhatsApp and calls in one place." },
        { icon: "zap", title: "Instant replies", body: "An immediate WhatsApp or email reply to every new enquiry." },
        { icon: "refresh", title: "Follow-up sequences", body: "Timed nudges until the lead books or says no." },
        { icon: "users", title: "Lead stages and assignment", body: "See every lead's stage and who owns it." },
        { icon: "repeat", title: "Guest re-engagement", body: `Campaigns that bring past ${I.guests} back directly.` },
        { icon: "bars", title: "Pipeline reporting", body: "Leads, conversion and revenue by source." },
      ],
      steps: [
        { title: "Map your funnel", body: "Where leads come from and how your team handles them today." },
        { title: "Set up the CRM", body: "Sources, stages, team and templates." },
        { title: "Build automations", body: "Replies, follow-ups and re-engagement journeys." },
        { title: "Optimise", body: "Review conversion by source and improve the weakest step." },
      ],
      measure: ["Time to first reply", "Lead-to-booking conversion", "Revenue from repeat guests", "Leads lost without follow-up (target: zero)"],
      faqs: [
        { q: "Which tools do you use?", a: "The Eazotel CRM, WhatsApp marketing and email marketing — all on one dashboard." },
        { q: "Can it connect to our existing systems?", a: "Often yes. Tell us what you use and we'll confirm how leads and bookings can flow in." },
        { q: "Will automated messages feel robotic?", a: "No. We write them in your voice and keep them short, helpful and timed sensibly." },
        { q: "Is WhatsApp automation allowed?", a: "Yes, through the official WhatsApp Business API with approved templates." },
      ],
    }),
  },

  /* ── Content Creation ────────────────────────────────────── */
  "content-creation": {
    key: "content-creation",
    label: "Content Creation",
    icon: "camera",
    image: "/home/content-creation.png",
    card: (I) => `Photos, reels and copy that make people want to ${I.bookAction}`,
    products: ["hotel-social-media-management-tool", "hotel-cms"],
    platforms: () => ["instagram", "youtube"],
    build: (I) => ({
      heroTitle: `${I.name} content that makes people want to ${I.bookAction}`,
      heroLede: `Photography, reels and copy that capture your ${I.showcase} — made for Instagram, your website, ads and ${isStay(I) ? "OTA listings" : "listings"}.`,
      without: [
        "Old or phone-shot photos across every channel",
        "No reels, while competitors post every week",
        "Copy that sounds like every other listing",
      ],
      withList: [
        "A library of professional photos and short videos",
        "Reels planned around what your guests love",
        "Copy that sounds like you, everywhere",
      ],
      featuresLede: `Planned for how ${I.audience} discover and choose.`,
      features: [
        { icon: "camera", title: "Photography", body: `${isStay(I) ? "Rooms, spaces, food" : "Spaces, food"} and people — shot to sell your ${I.showcase}.` },
        { icon: "sparkles", title: "Reels and short video", body: "Scroll-stopping short videos for Instagram and ads." },
        { icon: "pen", title: "Copywriting", body: "Website, listing, ad and social copy in your brand voice." },
        { icon: "palette", title: "Design", body: "Social creatives, offer banners and brochures." },
        { icon: "calendar", title: "Shoot planning", body: `Shot lists and schedules planned around ${I.peaks}.` },
        { icon: "layers", title: "Organised library", body: "All assets delivered, named and sized for each channel." },
      ],
      steps: [
        { title: "Creative brief", body: "What to show, for whom, and where it will be used." },
        { title: "Shoot", body: "A planned photo and video shoot at your property." },
        { title: "Edit and write", body: "Edited photos, cut reels and copy for each channel." },
        { title: "Deliver and publish", body: "A ready-to-use library, or we publish it for you." },
      ],
      measure: ["Engagement on new content", "Conversion on updated listings and pages", "Ad performance with new creatives", "Content published per month"],
      faqs: [
        { q: "Do you travel for shoots?", a: "Yes. We shoot across India; travel is planned into the quote." },
        { q: "Do we own the photos and videos?", a: "Yes, you get full usage rights for your marketing." },
        { q: "Can you use our existing photos?", a: "Yes. We'll review what you have and only shoot what's missing." },
        { q: "Do you provide models?", a: "We can arrange models or feature your real staff and guests, with consent." },
      ],
    }),
  },

  /* ── Branding ────────────────────────────────────────────── */
  branding: {
    key: "branding",
    label: "Branding",
    icon: "palette",
    image: "/images/Girlwithpen.webp",
    heroPhoto: true,
    card: (I) => `A brand ${I.guests} remember — and choose over the rest`,
    products: ["hotel-cms"],
    build: (I) => ({
      heroTitle: `${I.name} branding that makes you the obvious choice`,
      heroLede: `When every ${I.noun} in the area looks the same online, the brand decides. We shape your positioning, name, identity and voice so the right ${I.guests} choose you — and pay for it.`,
      without: [
        `Looks and sounds like every other ${I.noun} nearby`,
        "Competing on price because nothing else stands out",
        "A different look on every channel",
      ],
      withList: [
        "A clear position: who you're for and why you're different",
        "A distinctive identity used consistently everywhere",
        "A brand that supports better rates",
      ],
      featuresLede: "Strategy first, then design.",
      features: [
        { icon: "target", title: "Positioning", body: `Your ideal ${I.guests}, your promise and how you differ from competitors.` },
        { icon: "pen", title: "Naming and messaging", body: "Name, tagline and key messages that stick." },
        { icon: "palette", title: "Visual identity", body: "Logo, colours, typography and photography style." },
        { icon: "chat", title: "Brand voice", body: "How you write and speak, from Instagram to WhatsApp." },
        { icon: "file", title: "Brand guidelines", body: "A clear guide for your team and partners." },
        { icon: "layers", title: "Rollout", body: "Website, signage, stationery, menus and social templates." },
      ],
      steps: [
        { title: "Discovery", body: "Interviews, guest insights and competitor review." },
        { title: "Strategy", body: "Positioning, personality and messaging for approval." },
        { title: "Identity", body: "Logo and visual system, refined with your feedback." },
        { title: "Rollout", body: "Guidelines and assets for every touchpoint." },
      ],
      measure: ["Brand recall and direct (branded) searches", "Rate you can command against competitors", "Consistency across channels", "Guest feedback on first impressions"],
      faqs: [
        { q: "Do we need a full rebrand?", a: "Not always. Sometimes a sharper position and a refresh of the identity is enough." },
        { q: "How long does branding take?", a: "Typically four to eight weeks for strategy and identity." },
        { q: "Will you help roll it out?", a: "Yes — website, social templates, signage and print." },
        { q: "Do you work with new properties?", a: "Yes. Branding is part of our preopening service for new properties." },
      ],
    }),
  },

  /* ── Performance Marketing ───────────────────────────────── */
  "performance-marketing": {
    key: "performance-marketing",
    label: "Performance Marketing",
    icon: "target",
    image: "/images/GOOGLE-ADS-10.webp",
    card: () => `Google and Meta ads that bring enquiries at a lower cost`,
    products: ["hotel-booking-engine", "hotel-call-management-system", "hotel-crm"],
    platforms: (I) => (isFood(I) ? ["google-ads", "meta", "zomato", "swiggy"] : ["google-ads", "meta", "chatgpt", "tripadvisor"]),
    guides: (I) => [
      { title: "ChatGPT Ads", body: "Sponsored placements in ChatGPT, tested against your other channels.", href: "/chatgpt-ads-agency/" },
      { title: "Meta ads for hospitality", body: "Facebook and Instagram ads judged on enquiries and bookings.", href: "/hospitality-meta-ads-agency/" },
      isFood(I)
        ? { title: "Zomato and Swiggy ads", body: "In-app ads on the delivery apps, judged on cost per order.", href: "/zomato-swiggy-ads-agency/" }
        : { title: "Hotel metasearch", body: "Google, Tripadvisor, trivago and Kayak run as one plan.", href: "/hotel-metasearch-marketing-agency/" },
    ],
    build: (I) => ({
      heroTitle: `${I.name} performance marketing that pays for itself`,
      heroLede: `Google Ads and Meta ads built around people ready to ${I.bookAction} — with landing pages and tracking that turn clicks into enquiries. Across our hospitality accounts, cost per enquiry fell from ₹650 in 2024 to ₹192 in 2026.`,
      without: [
        "Ad spend that brings clicks, but few enquiries",
        "Calls and WhatsApp chats from ads not tracked",
        "Budgets flat all year, whatever the demand",
      ],
      withList: [
        "Search-first campaigns aimed at people ready to book",
        "Every call, WhatsApp chat and booking click tracked",
        `Budgets that follow ${I.peaks}`,
      ],
      featuresLede: "The same playbook behind our Google Ads case studies.",
      features: [
        { icon: "search", title: "Google Search and Maps ads", body: `Show up for searches like ${q(I.searches[1])} at the moment of intent.` },
        { icon: "megaphone", title: "Meta ads", body: "Facebook and Instagram campaigns for discovery, offers and retargeting." },
        { icon: "devices", title: "Landing pages", body: "One page per offer, built to be enquired from on mobile." },
        { icon: "target", title: "Conversion tracking", body: "Calls, WhatsApp, forms and booking clicks tracked separately." },
        { icon: "calendar", title: "Seasonal budgeting", body: "Spend moved into the dates when enquiries are cheapest." },
        { icon: "bars", title: "Clear reporting", body: "Enquiries, cost per enquiry and bookings — every month." },
      ],
      steps: [
        { title: "Audit the whole path", body: "Account, search terms, landing pages, tracking and booking flow." },
        { title: "Fix tracking first", body: "Every enquiry route tracked, so bidding optimises for real results." },
        { title: "Launch search-first", body: "High-intent campaigns first, then discovery and retargeting." },
        { title: "Scale with the season", body: "More budget where the cost per enquiry is lowest." },
      ],
      measure: ["Enquiries per month", "Cost per enquiry", "Click-to-enquiry rate", "Bookings and revenue from ads"],
      faqs: [
        { q: "What budget do we need?", a: "It depends on your market and goals. Many properties start small, prove the cost per enquiry, and then scale." },
        { q: "Google Ads or Meta ads?", a: "Usually Google first, because people are already searching; Meta works well for discovery, offers and retargeting." },
        { q: "Do we own the ad account?", a: "Always. It stays in your name; we manage it with access you grant." },
        { q: "Can we get an audit?", a: "Yes. We'll review your account, landing page and tracking and send a target cost per enquiry." },
      ],
    }),
  },

  /* ── Sales & Marketing Consultation ──────────────────────── */
  "sales-marketing-consultation": {
    key: "sales-marketing-consultation",
    label: "Sales & Marketing Consultation",
    icon: "handshake",
    image: "/images/Contact.webp",
    card: (I) => `An expert plan for growing your ${I.noun}'s revenue`,
    products: ["hotel-crm"],
    build: (I) => ({
      heroTitle: `${I.name} sales and marketing consulting, from people who've run hotels`,
      heroLede: `Not sure where your marketing money should go? We audit your channels, pricing, sales process and digital presence, and give you a clear, prioritised plan to grow ${I.goal}.`,
      without: [
        "Spending on marketing without knowing what works",
        "A different agency for every channel, with no plan tying it together",
        "Sales that rely on walk-ins and OTAs",
      ],
      withList: [
        "A clear picture of what drives your revenue",
        "A prioritised 90-day plan with owners and budgets",
        "A sales process your team can run every week",
      ],
      featuresLede: "Hospitality operators and marketers on the same team.",
      features: [
        { icon: "search", title: "Revenue and channel audit", body: `Where your ${I.guests} come from and what each channel really costs.` },
        { icon: "target", title: "Positioning review", body: `How you compare to the ${I.plural} guests weigh you against.` },
        { icon: "clipboard", title: "90-day growth plan", body: "Priorities, budgets, owners and targets." },
        { icon: "users", title: "Sales process and training", body: "Enquiry handling, follow-ups and corporate and group sales." },
        { icon: "handshake", title: "Partnerships", body: "Corporate, travel-trade and local partnerships worth pursuing." },
        { icon: "bars", title: "Monthly reviews", body: "Optional ongoing reviews to keep the plan on track." },
      ],
      steps: [
        { title: "Discovery", body: "Interviews with owners and team, plus your data." },
        { title: "Audit", body: "Channels, pricing, digital presence and sales process." },
        { title: "Plan", body: "A written 90-day plan, presented and discussed." },
        { title: "Support", body: "Optional hands-on help to deliver it." },
      ],
      measure: ["Revenue and direct share against plan", "Cost of acquisition by channel", "Enquiry-to-booking conversion", "Progress on the 90-day plan"],
      faqs: [
        { q: "Who runs the consultation?", a: "Fielmente's founding team, with backgrounds in hotel operations at international chains, alongside our marketing specialists." },
        { q: "Is it a one-off or ongoing?", a: "Either. Many clients start with a one-off audit and plan, then add monthly reviews." },
        { q: "Do you also deliver the plan?", a: "We can — or your existing team and agencies can, using our plan." },
        { q: "What do you need from us?", a: "Access to recent performance data and time with the owner and key staff." },
      ],
    }),
  },

  /* ── PR & Communication ──────────────────────────────────── */
  "pr-communication": {
    key: "pr-communication",
    label: "PR & Communication",
    icon: "news",
    image: "/images/Contact2.webp",
    heroPhoto: true,
    card: (I) => `Press, features and stories that build trust in your ${I.noun}`,
    products: ["hotel-social-media-management-tool"],
    build: (I) => ({
      heroTitle: `${I.name} PR that gets you talked about for the right reasons`,
      heroLede: `Features in travel and lifestyle media, launches and events, and clear communication when things go wrong — PR that builds the trust ${I.guests} look for before they ${I.bookAction}.`,
      without: [
        "No press coverage, however good the experience",
        "Launches and events that go unnoticed",
        "No plan when a negative story or review spreads",
      ],
      withList: [
        "Stories pitched to the media your guests read",
        "Launches and events planned for coverage",
        "A ready plan for crisis communication",
      ],
      featuresLede: "Earned media that supports your marketing.",
      features: [
        { icon: "news", title: "Media relations", body: "Story ideas and pitches to travel, food and lifestyle media." },
        { icon: "pen", title: "Press releases and kits", body: "Clear, newsworthy releases and a ready media kit." },
        { icon: "rocket", title: "Launches and events", body: "Openings, new menus, retreats and festivals planned for coverage." },
        { icon: "users", title: "Media and influencer visits", body: "Hosted visits planned and managed end to end." },
        { icon: "shield", title: "Crisis communication", body: "A plan and support when something goes wrong." },
        { icon: "bars", title: "Coverage reporting", body: "Features, reach and links earned, month by month." },
      ],
      steps: [
        { title: "Story mining", body: "What makes your property newsworthy." },
        { title: "Plan", body: "A calendar of stories, launches and target media." },
        { title: "Pitch and host", body: "Outreach, media visits and follow-ups." },
        { title: "Amplify", body: "Coverage shared across your website and social." },
      ],
      measure: ["Features and mentions earned", "Estimated reach of coverage", "Links from media sites", "Branded search growth"],
      faqs: [
        { q: "Can you guarantee coverage?", a: "No one can guarantee editorial coverage, but good stories pitched well land consistently." },
        { q: "Which publications do you target?", a: "The travel, food, lifestyle and regional media your guests actually read." },
        { q: "Do you handle negative press?", a: "Yes. Crisis communication support is part of the service." },
        { q: "Does PR help SEO?", a: "Yes. Links and mentions from reputable media sites help your rankings and AI search visibility." },
      ],
    }),
  },

  /* ── Influencer Marketing ────────────────────────────────── */
  "influencer-marketing": {
    key: "influencer-marketing",
    label: "Influencer Marketing",
    icon: "users",
    image: "/images/Grilwithsocial.webp",
    heroPhoto: true,
    card: (I) => `Creators your ${I.guests} trust, showing why you're worth it`,
    products: ["hotel-social-media-management-tool"],
    platforms: () => ["instagram", "youtube"],
    build: (I) => ({
      heroTitle: `${I.name} influencer marketing that brings real ${I.guests}`,
      heroLede: `The right creators can fill dates faster than any ad. We find creators whose audience matches your ${I.guests}, manage the collaboration and measure the enquiries it brings.`,
      without: [
        `Complimentary ${isStay(I) ? "stays" : isFood(I) ? "meals" : "visits"} given to anyone with followers`,
        "No brief, so content misses what makes you special",
        "No way to know if a collaboration brought bookings",
      ],
      withList: [
        "Creators chosen for audience fit, not follower count",
        "Clear briefs and deliverables for every collaboration",
        "Tracked links and codes to measure enquiries",
      ],
      featuresLede: `Creators who speak to ${I.audience}.`,
      features: [
        { icon: "search", title: "Creator research", body: "Audience location, age and engagement checked before any offer." },
        { icon: "file", title: "Briefs and agreements", body: "Deliverables, timelines and usage rights agreed up front." },
        { icon: "calendar", title: "Visit coordination", body: "Dates, experiences and hosting planned with your team." },
        { icon: "camera", title: "Content reuse", body: "Rights to reuse creator content on your channels and ads." },
        { icon: "link", title: "Tracked offers", body: "Unique links and codes to see what each creator drives." },
        { icon: "bars", title: "Results reporting", body: "Reach, engagement, enquiries and bookings per creator." },
      ],
      steps: [
        { title: "Goals and audience", body: "Which dates, offers and guests you want to reach." },
        { title: "Shortlist", body: "Vetted creators for your approval." },
        { title: "Collaborate", body: "Briefs, visits and content, managed end to end." },
        { title: "Measure", body: "Results per creator, and who to work with again." },
      ],
      measure: ["Reach and engagement of creator content", "Clicks and enquiries from tracked links", "Bookings using creator codes", "Content assets gained for reuse"],
      faqs: [
        { q: "Do we have to pay influencers?", a: "Sometimes. Smaller creators often work for a stay or meal; larger ones charge fees. We advise on what's worth it." },
        { q: "How do you avoid fake followers?", a: "We check audience quality, engagement and location before recommending anyone." },
        { q: "Can we reuse their content?", a: "Yes, when usage rights are agreed up front — which we always include." },
        { q: "Micro or macro influencers?", a: "Usually several well-matched micro-creators beat one big name for bookings." },
      ],
    }),
  },

  /* ── Social Media AI Automation ──────────────────────────── */
  "social-media-ai-automation": {
    key: "social-media-ai-automation",
    label: "Social Media AI Automation",
    icon: "bot",
    image: "/images/SMM-08.webp",
    heroPhoto: true,
    card: () => `AI that answers comments and DMs and captures leads 24/7`,
    products: ["hotel-conversational-tool", "hotel-ai-chatbot", "hotel-ai-reservation-desk"],
    platforms: () => ["instagram", "whatsapp", "facebook"],
    build: (I) => ({
      heroTitle: `Social media AI automation that answers every DM, day and night`,
      heroLede: `Instagram and Facebook DMs are where many ${I.guests} ask about rates and availability. AI automation replies instantly, answers common questions, shares offers and captures the lead for your team.`,
      without: [
        "DMs answered hours later, after the guest booked elsewhere",
        "The same questions answered by hand, all day",
        "Comments asking 'price?' left unanswered",
      ],
      withList: [
        "Instant replies to DMs and comments, 24/7",
        "Answers from your hotel's own information",
        "Qualified leads passed to your team with full context",
      ],
      featuresLede: "Automation on Meta's official APIs, with your team always in control.",
      features: [
        { icon: "bot", title: "AI DM replies", body: "Instant, accurate answers to questions about rooms, rates, timings and offers." },
        { icon: "chat", title: "Comment-to-DM", body: "Comments like 'price?' trigger a helpful DM with details." },
        { icon: "zap", title: "Story and ad replies", body: "Replies to story mentions and ad comments, automatically." },
        { icon: "inbox", title: "Lead capture", body: "Dates, guests and contact details saved to the CRM." },
        { icon: "handshake", title: "Human hand-off", body: "Your team takes over any conversation at any time." },
        { icon: "bars", title: "Conversation reports", body: "Volumes, response times and leads from social." },
      ],
      steps: [
        { title: "Build the knowledge base", body: "Your rooms, rates, policies and FAQs." },
        { title: "Design the flows", body: "Greetings, keywords, offers and hand-off rules." },
        { title: "Connect Instagram and Facebook", body: "Through Meta's official business APIs." },
        { title: "Review and improve", body: "Monthly review of conversations and missed questions." },
      ],
      measure: ["Response time on DMs and comments", "Conversations handled without staff", "Leads captured from social", "Bookings from social conversations"],
      faqs: [
        { q: "Is this allowed by Instagram?", a: "Yes. It runs through Meta's official APIs for business accounts." },
        { q: "Will guests know it's automated?", a: "Replies are clearly from your property's assistant, and a person can step in at any time." },
        { q: "What if the AI doesn't know the answer?", a: "It hands the conversation to your team instead of guessing." },
        { q: "Does it work with WhatsApp too?", a: "Yes. The same assistant can answer on WhatsApp and your website." },
      ],
    }),
  },

  /* ── Online Reputation Management ────────────────────────── */
  "online-reputation-management": {
    key: "online-reputation-management",
    label: "Online Reputation Management",
    icon: "star",
    image: "/industry/cloud-kitchen-1.png",
    card: () => `More great reviews, and every review answered well`,
    products: ["hotel-local-seo", "hotel-ai-front-desk", "hotel-guest-request-management"],
    platforms: (I) => (isFood(I) ? ["google-business-profile", "zomato", "swiggy", "tripadvisor"] : ["google-business-profile", "tripadvisor", "booking"]),
    build: (I) => ({
      heroTitle: `${I.name} reputation management that turns reviews into bookings`,
      heroLede: `Guests read reviews on ${I.reviewSites} before they ${I.bookAction}. We help you earn more five-star reviews, answer every review well and fix the issues behind the bad ones.`,
      without: [
        "Happy guests leave without writing a review",
        "Negative reviews sit unanswered for weeks",
        "The same complaints repeat, month after month",
      ],
      withList: [
        "A simple system that invites happy guests to review",
        "Every review answered professionally, fast",
        "Monthly insights on what guests love and what to fix",
      ],
      featuresLede: "Reviews, responses and the operations behind them.",
      features: [
        { icon: "star", title: "Review generation", body: `Well-timed review requests by WhatsApp and email after ${afterVisit(I)}.` },
        { icon: "chat", title: "Review responses", body: `Personal, on-brand replies on ${I.reviewSites}.` },
        { icon: "bell", title: "Alerts", body: "Instant alerts for new negative reviews." },
        { icon: "brain", title: "Sentiment insights", body: "Themes in what guests praise and complain about." },
        { icon: "shield", title: "Issue recovery", body: `Catch problems ${duringVisit(I)}, before they become reviews.` },
        { icon: "bars", title: "Reputation reports", body: "Ratings, volumes and response rates across platforms." },
      ],
      steps: [
        { title: "Reputation audit", body: "Ratings, reviews and responses on every platform." },
        { title: "Set up the system", body: "Review requests, alerts and response guidelines." },
        { title: "Respond and recover", body: `Replies every week, and issues fixed ${duringVisit(I)}.` },
        { title: "Improve operations", body: "Monthly insights shared with your team." },
      ],
      measure: ["Average rating on each platform", "New reviews per month", "Response rate and time", "Recurring complaint themes"],
      faqs: [
        { q: "Can you remove bad reviews?", a: "We can report reviews that break platform policies. For genuine reviews, a good response and fixing the issue works far better." },
        { q: "Do you write fake reviews?", a: "Never. We only help you invite real guests to share their experience." },
        { q: "Which platforms do you cover?", a: `${I.reviewSites}, plus any others that matter for your market.` },
        { q: "How fast do you respond to reviews?", a: "We agree a response time with you — typically within a day or two, faster for negative reviews." },
      ],
    }),
  },

  /* ── Zomato & Swiggy Management (restaurants, cloud kitchens) ── */
  "zomato-swiggy-management": {
    key: "zomato-swiggy-management",
    label: "Zomato & Swiggy Management",
    icon: "utensils",
    image: "/industry/cloud-kitchen-2.png",
    heroPhoto: true,
    card: () => `More orders and better ratings on Zomato and Swiggy`,
    products: ["hotel-whatsapp-marketing", "hotel-insights-analytics", "hotel-social-media-management-tool"],
    platforms: () => ["zomato", "swiggy"],
    guides: () => [
      { title: "Zomato and Swiggy ads", body: "How we run in-app ads for orders and margin, with what each app charges.", href: "/zomato-swiggy-ads-agency/" },
      { title: "ChatGPT Ads", body: "Sponsored placements in ChatGPT, and when they make sense for food businesses.", href: "/chatgpt-ads-agency/" },
      { title: "Meta ads for restaurants", body: "Local Facebook and Instagram ads that fill tables and drive orders.", href: "/hospitality-meta-ads-agency/" },
    ],
    build: (I) => ({
      heroTitle: `Zomato and Swiggy management that grows ${I.noun} orders`,
      heroLede: `We run your listings on Zomato and Swiggy — menu, photos, offers, in-app ads and ratings — so your ${I.noun} ranks higher in the apps and turns more menu views into orders, while we build repeat customers you can reach directly.`,
      without: [
        "Menus with missing photos and unclear dish descriptions",
        "Discounts and in-app ads that eat margin without clear returns",
        "Ratings that slip because complaints go unanswered",
      ],
      withList: [
        "Complete listings with photos, descriptions and the right categories",
        "Offers and in-app ads judged on orders and margin, not just views",
        "Ratings and reviews watched and answered every week",
      ],
      featuresLede: `Everything that decides how your ${I.noun} ranks and converts inside the delivery apps.`,
      features: [
        { icon: "list", title: "Menu set-up", body: "Menu structure, dish names, descriptions and add-ons that make your best sellers easy to order." },
        { icon: "camera", title: "Dish photography", body: "Food photos shot or briefed for the apps, so every top dish has a picture." },
        { icon: "percent", title: "Offers and discounts", body: "Promotions planned around your margins and the hours you need to fill." },
        { icon: "target", title: "In-app ads", body: "Zomato and Swiggy ads tested on small budgets and scaled only when orders follow." },
        { icon: "star", title: "Ratings and reviews", body: "Replies to reviews, and the kitchen issues behind low ratings flagged to your team." },
        { icon: "bars", title: "Weekly reports", body: "Orders, conversion from menu views, average order value and ad returns, week by week." },
      ],
      steps: [
        { title: "Listing audit", body: "Menu, photos, offers, ads, ratings and how you rank for your cuisines." },
        { title: "Fix the basics", body: "Menu, photos, descriptions, categories and timings brought up to standard." },
        { title: "Offers and ads", body: `Promotions and in-app ads tested around ${I.peaks}.` },
        { title: "Review and grow", body: "Weekly numbers, more of what works, and repeat customers moved to your own channels." },
      ],
      measure: ["Orders per week on each app", "Conversion from menu views to orders", "Average order value", "Rating on Zomato and Swiggy", "Return on in-app ad spend"],
      faqs: [
        { q: "Do you also manage dine-out and table-booking listings?", a: `Yes. For ${I.plural} that take reservations, we keep dine-out and table-booking listings up to date alongside delivery.` },
        { q: "Can you lower our commission?", a: "Commission is set in your contract with each app. We work on what you control: ranking, conversion, order value and how much you spend on discounts and ads." },
        { q: "What access do you need?", a: "Manager access to your Zomato and Swiggy partner dashboards, so we can update menus, run offers and read the reports." },
        { q: "Can you help us get orders outside the apps?", a: "Yes. Alongside the apps we can set up Google, WhatsApp and a direct ordering link, so repeat customers can order from you directly." },
      ],
    }),
  },

  /* ── Weddings & Events Marketing (hotels, resorts) ───────── */
  "weddings-events-marketing": {
    key: "weddings-events-marketing",
    label: "Weddings & Events Marketing",
    icon: "calendarCheck",
    image: "/home/im8.webp",
    heroPhoto: true,
    card: () => `Wedding, event and MICE enquiries that turn into site visits`,
    products: ["hotel-crm", "hotel-whatsapp-marketing", "hotel-call-management-system"],
    platforms: () => ["instagram", "google-ads", "meta"],
    build: (I) => ({
      heroTitle: `${I.name} wedding and event marketing that fills your calendar`,
      heroLede: `Couples, families, planners and companies look months ahead for the right venue. We put your ${I.noun} in front of them, show what an event with you looks like, and move every enquiry to a site visit fast.`,
      without: [
        "Wedding and event enquiries mixed in with room bookings, and answered late",
        "No page with capacities, spaces, menus or photos of real events",
        "Wedding portals and planners deciding who sees your venue",
      ],
      withList: [
        "A weddings and events page with spaces, capacities, menus and packages",
        "Search, Instagram and portal campaigns timed to when couples and planners start looking",
        "Every enquiry answered on WhatsApp within minutes and moved to a site visit",
      ],
      featuresLede: `Marketing for the events that can fill your ${I.noun} in a single booking.`,
      features: [
        { icon: "calendarCheck", title: "Weddings and events page", body: "Spaces, capacities, décor options, menus and real event photos, with an enquiry form that asks the right questions." },
        { icon: "search", title: "Search campaigns", body: "Ads for wedding, party and corporate-event searches in the cities your guests come from." },
        { icon: "camera", title: "Real-event content", body: "Reels and galleries from events you have hosted, always with the hosts' permission." },
        { icon: "handshake", title: "Planner and MICE outreach", body: "Pitch material and outreach to wedding planners and corporate event teams in your source cities." },
        { icon: "star", title: "Portal listings and reviews", body: "Complete profiles on the wedding portals that matter in your market, with reviews from past hosts." },
        { icon: "chat", title: "Enquiry to site visit", body: "WhatsApp replies, follow-ups and site-visit booking, tracked in a CRM so no lead goes cold." },
      ],
      steps: [
        { title: "Venue audit", body: "Spaces, capacities, packages, past events and how enquiries are handled today." },
        { title: "Build the offer", body: "Wedding and event packages, a dedicated page and an enquiry flow." },
        { title: "Launch campaigns", body: `Search, social and portal campaigns that start well before ${I.peaks}.` },
        { title: "Convert and report", body: "Enquiries, site visits and confirmed events reported every month." },
      ],
      measure: ["Wedding and event enquiries", "Site visits booked", "Confirmed events and their value", "Cost per enquiry by channel"],
      faqs: [
        { q: "Do you market corporate events and offsites too?", a: "Yes. MICE (meetings, incentives, conferences and exhibitions) gets its own pages and campaigns aimed at company admin and HR teams and event agencies." },
        { q: "Which wedding portals do you work with?", a: "We choose portals by your market and budget, and judge each one on the enquiries and bookings it brings, not on listing views." },
        { q: "Can you photograph events at our property?", a: "Yes. We shoot or brief real-event photos and reels, always with the hosts' permission." },
        { q: "How far ahead should we start?", a: "Many couples book a venue six months or more before the wedding, so campaigns should run well ahead of the season." },
      ],
    }),
  },

  /* ── Social Media Reservation Automation (restaurants) ───── */
  "social-media-reservation-automation": {
    key: "social-media-reservation-automation",
    label: "Social Media Reservation Automation",
    icon: "calendarCheck",
    image: "/industry/online-mobile.webp",
    card: () => `Take table bookings straight from Instagram and WhatsApp`,
    products: ["hotel-conversational-tool", "hotel-whatsapp-marketing", "hotel-ai-chatbot"],
    platforms: () => ["instagram", "whatsapp"],
    build: (I) => ({
      heroTitle: `Table reservations straight from Instagram and WhatsApp`,
      heroLede: `People discover your ${I.noun} on Instagram and want to book there and then. Automation replies to DMs, offers slots, confirms the table and sends a reminder — without anyone picking up the phone.`,
      without: [
        "DMs asking for a table on Saturday answered too late",
        "Bookings on paper or in a staff member's phone",
        "No-shows with no reminder sent",
      ],
      withList: [
        "Instant replies with available times",
        "Reservations confirmed on WhatsApp in a few taps",
        "Reminders that reduce no-shows",
      ],
      featuresLede: "From Instagram DM to confirmed table in one conversation.",
      features: [
        { icon: "chat", title: "Instagram DM booking", body: "Replies to 'table for 4 tonight?' with available slots." },
        { icon: "calendarCheck", title: "WhatsApp confirmation", body: "Booking details confirmed on WhatsApp." },
        { icon: "bell", title: "Reminders", body: "A reminder before the booking, with directions." },
        { icon: "users", title: "Party and occasion details", body: "Guest count, occasion and preferences captured." },
        { icon: "sparkles", title: "Event and offer promotion", body: `Share events and offers for ${I.peaks} in the same chat.` },
        { icon: "bars", title: "Reservation reports", body: "Bookings from social, by day and by campaign." },
      ],
      steps: [
        { title: "Set your slots", body: "Seating times, capacity and booking rules." },
        { title: "Design the flow", body: "Greeting, booking questions, confirmation and reminder." },
        { title: "Connect channels", body: "Instagram and WhatsApp on official business APIs." },
        { title: "Promote it", body: "'Book via DM' on your profile, posts and ads." },
      ],
      measure: ["Reservations from Instagram and WhatsApp", "Response time to booking requests", "No-show rate", "Covers from social campaigns"],
      faqs: [
        { q: "Does it work with our current reservation system?", a: "Tell us which system you use and we'll confirm how bookings can be passed to it." }, // REVIEW
        { q: "Can guests change or cancel?", a: "Yes, by replying in the same WhatsApp conversation." },
        { q: "Do we need a WhatsApp Business account?", a: "Yes. We set up the official WhatsApp Business API for you." },
        { q: "Can it handle large party or event enquiries?", a: "It collects the details and passes them to your team to confirm." },
      ],
    }),
  },

  /* ── ChatGPT Ads (every industry) ─────────────────────────── */
  "chatgpt-ads": {
    key: "chatgpt-ads",
    label: "ChatGPT Ads",
    icon: "bot",
    image: "/agency/hotel-booking-phone.jpg",
    heroPhoto: true,
    card: (I) => `Sponsored placements in ChatGPT for ${I.guests} planning with AI`,
    products: ["hotel-crm", "hotel-whatsapp-marketing", "hotel-ai-reservation-desk"],
    platforms: () => ["chatgpt"],
    meta: (I) => ({
      title: `ChatGPT Ads for ${shortPlural(I)} | Fielmente`,
      description: `ChatGPT Ads for ${shortPlural(I).toLowerCase()}: Ads Manager set-up, offers built around guests' questions, landing pages and tracking from ad to booking.`,
    }),
    intro: (I) => {
      const a = chatgptAngle(I);
      return [
        `ChatGPT now shows ads to adults on its no-cost and Go plans. Since 31 August 2026, businesses in India can buy them directly in OpenAI's Ads Manager, and by 21 October 2026 ChatGPT ads ran in 89 countries, including the UK, much of Europe, the Middle East and Southeast Asia. The ads are labelled as sponsored and sit apart from ChatGPT's answer, and OpenAI says they don't change what ChatGPT recommends.`,
        `That makes them a new way to reach ${I.audience} at the moment they're planning. Someone might ask ChatGPT for ${a.ask}. Instead of keywords, ChatGPT ads use the context of the conversation, so we build campaigns around the questions your ${I.guests} actually ask and the ${a.offer} that answer them.`,
        ...(a.note ? [a.note] : []),
      ];
    },
    guides: (I) => [
      { title: "ChatGPT Ads agency", body: "How we run ChatGPT Ads across hospitality, with availability by market and what to measure.", href: "/chatgpt-ads-agency/" },
      ...chatgptGuides(I),
    ],
    build: (I) => {
      const a = chatgptAngle(I);
      const result = isFood(I) && I.prefix === "cloud-kitchen" ? "orders" : isStay(I) ? "bookings" : I.prefix === "restaurant" ? "reservations" : "confirmed bookings";
      return {
        heroTitle: `ChatGPT Ads for ${shortPlural(I).toLowerCase()} that reach ${I.guests} while they plan`,
        heroLede: `When someone asks ChatGPT for ${a.ask}, a clearly labelled ad can appear next to the answer. We set up and run ChatGPT Ads for your ${I.noun}, write offers that fit the question, send clicks to a page built to convert, and track every enquiry back to the ad.`,
        without: [
          "No presence where more travellers and diners now plan, compare and decide",
          "Clicks from AI tools landing on a home page with no clear next step",
          "No way to tell whether ChatGPT traffic turned into enquiries or just visits",
        ],
        withList: [
          `Campaigns built around the questions your ${I.guests} ask ChatGPT, not just keywords`,
          `Ads for ${a.offer}, each sent to a page that answers the same question`,
          `Enquiries and ${result} tracked from the ad, and compared with Google and Meta`,
        ],
        featuresLede: `Everything a ChatGPT Ads campaign for a ${I.noun} needs, from the account to the report.`,
        features: [
          { icon: "badge", title: "Ads Manager set-up", body: "Your ChatGPT Ads account, billing, brand details and policy checks, set up in your business's name so you own the data." },
          { icon: "chats", title: "Context and audiences", body: `ChatGPT ads match the context of a conversation rather than single keywords. We map the planning questions behind ${a.ask} and group them into ad sets.` },
          { icon: "pen", title: "Ad copy and offers", body: `Short, specific ads for ${a.offer}, with the price, dates or proof a planner wants to see before clicking.` },
          { icon: "devices", title: "Landing pages", body: "A focused page for each offer, with the answer in the first screen and WhatsApp, call and booking buttons that track." },
          { icon: "target", title: "Conversion tracking", body: "OpenAI's pixel and Conversions API where available, plus tagged links, so enquiries and bookings are counted once." },
          { icon: "bars", title: "Comparison reporting", body: "Cost per click, cost per enquiry and cost per booking from ChatGPT, set against your Google, Meta and OTA costs." },
        ],
        steps: [
          { title: "Check fit and eligibility", body: "We confirm ChatGPT Ads are open in the markets you target and that your offers meet OpenAI's ad policies." },
          { title: "Tracking and page first", body: "Pixel, tagged links, WhatsApp and call tracking, and a landing page for the first offer." },
          { title: "Small, time-boxed test", body: "Four to six weeks on a fixed budget, with two or three ad sets built around different planning questions." },
          { title: "Scale or stop", body: "We scale what beats your other channels on cost per enquiry and cost per booking, and stop what doesn't." },
        ],
        measure: [
          "Impressions, clicks and cost per click",
          "Enquiries by WhatsApp, call and form, and cost per enquiry",
          `${cap(result)} traced back to ChatGPT ads`,
          "Cost per booking compared with Google, Meta and OTA commission",
          "Which conversation contexts and offers convert best",
        ],
        faqs: [
          { q: "Are ChatGPT ads available in India?", a: "Yes. OpenAI opened self-serve buying in Ads Manager to businesses in India, Europe, the Middle East and North Africa on 31 August 2026, and by 21 October 2026 ChatGPT ads were running in 89 countries. Availability still changes, so we confirm your target markets before planning spend." },
          { q: "Who sees ChatGPT ads?", a: "Adults using ChatGPT's no-cost and Go plans. Plus, Pro and Enterprise users see no ads. OpenAI says it doesn't show ads to users under 18 and keeps them away from sensitive topics such as health, mental health and politics." },
          { q: `Will advertising make ChatGPT recommend our ${I.noun}?`, a: "No. Ads are labelled as sponsored and shown separately from the answer, and OpenAI says advertising doesn't influence what ChatGPT recommends. Getting mentioned in the answers themselves is a separate job, covered by our AI search optimisation service." },
          { q: "How much budget do we need?", a: "Enough for a meaningful test, not a big launch. We usually run four to six weeks on a fixed daily budget, measure cost per enquiry against your other channels, and only then decide whether to scale." },
          a.faq
            ? { q: `Is ChatGPT advertising right for every ${I.noun}?`, a: a.faq }
            : { q: "What should we promote on ChatGPT?", a: `Offers that answer a planning question clearly: ${a.offer}. Vague brand ads rarely work, because the person has just asked something specific.` },
        ],
      };
    },
  },

  /* ── Tripadvisor Ads (hotels, resorts, restaurants) ───────── */
  "tripadvisor-ads": {
    key: "tripadvisor-ads",
    label: "Tripadvisor Ads",
    icon: "globe",
    image: "/agency/dubai-marina.jpg",
    heroPhoto: true,
    card: (I) => `Sponsored Tripadvisor placements for travellers choosing ${I.plural}`,
    products: ["hotel-crm", "hotel-whatsapp-marketing", "hotel-insights-analytics"],
    platforms: () => ["tripadvisor"],
    meta: (I) => ({
      title: `Tripadvisor Ads for ${shortPlural(I)} | Fielmente`,
      description: isFood(I)
        ? `Tripadvisor Ads for restaurants: top placements on your city's restaurant pages, listing fixes, review replies and tracked reservations.`
        : `Tripadvisor Ads for ${shortPlural(I).toLowerCase()}: Sponsored Placements by traveller country and dates, listing fixes, review replies and direct bookings.`,
    }),
    intro: (I) =>
      isFood(I)
        ? [
            `Visitors deciding where to eat in a new city still open Tripadvisor, read the reviews and pick from the top of the list. Tripadvisor Ads put your ${I.noun} at the top of your city's restaurant pages and next to ${I.plural} nearby, for diners looking in your area, filtered by cuisine, price range and meal.`,
            "You pay only for clicks to your listing, within a daily budget you set, billed monthly with no long contract. We make sure the listing those clicks land on is worth visiting, then turn the visit into a reservation on WhatsApp or your own booking page.",
          ]
        : [
            `International guests often compare ${I.plural} on Tripadvisor before they book, especially for a first trip to a destination. Tripadvisor Sponsored Placements lift your ${I.noun} above competitors in those searches, and you choose who sees them: travellers from particular countries, families, couples or solo travellers, by booking window, check-in day and length of stay.`,
            "We pair the ads with a complete listing, quick replies to reviews and direct links to your own website, so the travellers you pay to reach can book with you rather than through an OTA.",
          ],
    guides: (I) => [
      { title: "Tripadvisor Ads agency", body: "How we run Tripadvisor ads for hotels and restaurants, with targeting, budgets and results.", href: "/tripadvisor-ads-agency/" },
      { title: "Case study: Syah Udaipur", body: "Tripadvisor ads, a reservation landing page and lead tracking for a six-seat fine-dining restaurant.", href: "/case-study/syah-udaipur-tripadvisor-ads/" },
      isFood(I)
        ? { title: "Restaurant reputation management", body: "More reviews on Google, Zomato and Tripadvisor, every review answered.", href: serviceHref(I, "online-reputation-management") }
        : { title: "Hotel metasearch marketing", body: "Google, Tripadvisor, trivago and Kayak price comparison, run as one plan.", href: "/hotel-metasearch-marketing-agency/" },
    ],
    build: (I) =>
      isFood(I)
        ? {
            heroTitle: `Tripadvisor Ads that fill your ${I.noun} with visitors to your city`,
            heroLede: `Travellers choose where to eat on Tripadvisor. We run Tripadvisor Ads for your ${I.noun}, keep the listing they land on sharp, and turn the click into a confirmed table.`,
            without: [
              "Visitors to your city never scroll far enough to find you on Tripadvisor",
              "A listing with old photos, missing menu and unanswered reviews",
              "No idea whether Tripadvisor sends real reservations",
            ],
            withList: [
              "Ads at the top of your city's restaurant pages for diners looking nearby",
              "A complete listing with photos, menu, hours and replies to every review",
              "Reservations from Tripadvisor tracked on WhatsApp and your booking page",
            ],
            featuresLede: "What we set up and run for a restaurant on Tripadvisor.",
            features: [
              { icon: "list", title: "Listing clean-up", body: "Cuisine, price range, hours, menu, photos and booking link brought up to date before any spend." },
              { icon: "target", title: "Ad targeting", body: "Diners looking for a place to eat in your area, matched on your cuisine, price range and meal type." },
              { icon: "wallet", title: "Daily budget control", body: "A daily budget within Tripadvisor's limits, paid per click to your listing, adjusted for tourist seasons." },
              { icon: "calendarCheck", title: "Reservation path", body: "A booking page or WhatsApp link that asks for date, time and guests, so a click becomes a table." },
              { icon: "star", title: "Reviews and replies", body: `Replies to new reviews within days, and a plan to ask happy diners for reviews after ${afterVisit(I)}.` },
              { icon: "bars", title: "Reporting", body: "Ad views, page visits, click-through rate and spend from Tripadvisor, joined with the reservations they produced." },
            ],
            steps: [
              { title: "Listing audit", body: "Photos, menu, details, reviews and where you rank among restaurants in your city." },
              { title: "Fix and connect", body: "Listing updates, a reservation page and tracking before the first ad runs." },
              { title: "Launch", body: "A daily budget timed to tourist peaks, with targeting by cuisine, price and meal." },
              { title: "Review monthly", body: "Clicks, cost and reservations each month, with budget moved to the seasons that pay." },
            ],
            measure: ["Ad views and page visits from ads", "Click-through rate and cost per click", "Reservations from Tripadvisor", "Review count and rating", "Cost per reservation"],
            faqs: [
              { q: "How are Tripadvisor Ads for restaurants charged?", a: "Per click to your Tripadvisor page, within a daily budget you set inside Tripadvisor's minimum and maximum. Billing is monthly, there's no long-term commitment and you can cancel at any time." },
              { q: "Where do the ads appear?", a: "Across Tripadvisor's website and app, for example at the top of your city's restaurant pages, on the category page for your area and among restaurants near the diner." },
              { q: "Do ads improve our Tripadvisor ranking?", a: "No. Ads are labelled as sponsored and sit apart from your organic position, which depends mainly on your reviews. That's why we work on reviews and replies alongside the ads." },
              { q: "Is it worth it in India?", a: "In cities with many international and domestic tourists, such as Udaipur, Jaipur, Goa, Kochi or Rishikesh, it can be. We start small and judge it on reservations, not clicks." },
            ],
          }
        : {
            heroTitle: `Tripadvisor Ads that bring international guests to your ${I.noun}`,
            heroLede: `Travellers from abroad compare ${I.plural} on Tripadvisor before they book. We run Tripadvisor Sponsored Placements for your ${I.noun}, targeted by the countries your guests come from, and send them to book with you directly.`,
            without: [
              `Your ${I.noun} buried below competitors when overseas travellers search your destination`,
              "Tripadvisor clicks sent to an OTA instead of your own website",
              "A listing with dated photos and reviews left without a reply",
            ],
            withList: [
              "Sponsored Placements targeted by country, traveller type, trip dates and length of stay",
              "Direct links to your own website and booking engine where your plan allows",
              "A listing with fresh photos, offers and a reply to every review",
            ],
            featuresLede: `What we set up and run for a ${I.noun} on Tripadvisor.`,
            features: [
              { icon: "list", title: "Listing and profile", body: "Photos, amenities, room details, offers and contact details brought up to date before any spend." },
              { icon: "globe", title: "Country targeting", body: "Campaigns for the countries your guests travel from, timed to their holidays and booking windows." },
              { icon: "users", title: "Traveller targeting", body: "Families, couples or solo travellers, by check-in day, length of stay and how far ahead they book." },
              { icon: "link", title: "Direct booking links", body: "Clicks routed to your own website and booking engine wherever Tripadvisor allows, instead of an OTA." },
              { icon: "star", title: "Reviews and replies", body: `Replies to new reviews, and a plan to ask happy guests for reviews after ${afterVisit(I)}.` },
              { icon: "bars", title: "Reporting", body: "Impressions, clicks, click-through rate, average cost per click and spend, joined with the enquiries and bookings that followed." },
            ],
            steps: [
              { title: "Market check", body: "Which countries your guests come from, when they book and how you rank on Tripadvisor today." },
              { title: "Listing and links", body: "Profile updates, review replies and direct booking links set up first." },
              { title: "Launch by market", body: "Sponsored Placements for your main source countries, with budgets set per market." },
              { title: "Review monthly", body: "Cost per click and bookings by market, with budget moved toward the countries that book." },
            ],
            measure: ["Impressions and clicks by country", "Click-through rate and average cost per click", "Visits to your website from Tripadvisor", "Enquiries and direct bookings from Tripadvisor", "Review count, rating and reply rate"],
            faqs: [
              { q: "What are Tripadvisor Sponsored Placements?", a: `Paid placements that lift your ${I.noun} in Tripadvisor searches. You set a daily budget and Tripadvisor reports impressions, clicks, click-through rate and average cost per click.` },
              { q: "Can we target travellers from specific countries?", a: "Yes. Campaigns can target travellers in chosen countries, as well as traveller type, booking window, check-in days, length of stay and people searching nearby destinations." },
              { q: "Do ads improve our Tripadvisor ranking?", a: "No. Sponsored Placements are labelled and separate from your organic position, which depends mainly on reviews. We work on reviews alongside the ads." },
              { q: "Is Tripadvisor worth it for Indian properties?", a: "For destinations with many international visitors, such as Rajasthan, Goa, Kerala and the Himalayas, often yes. We start with your main source markets and judge the spend on enquiries and bookings." },
            ],
          },
  },
};

export const serviceSlug = (I: IndustryProfile, key: ServiceKey) => I.paths?.[key] ?? `${I.slug}/${I.prefix}-${key}`;

/** A service page's content: the template text for the industry, with any page-specific overrides on top. */
export const serviceContent = (I: IndustryProfile, key: ServiceKey) => {
  const { metaTitle: _t, metaDescription: _d, intro: _i, ...content } = I.overrides?.[key] ?? {};
  const base = serviceTypes[key].build(I);
  // Industry-specific FAQs first (data/angles), then the template's own: two of them when the page has
  // its own set, all of them when it only adds one or two.
  const angle = serviceAngle(I.prefix, key);
  const faqs = angle
    ? [...angle.faqs, ...base.faqs.filter((f) => !angle.faqs.some((a) => a.q === f.q)).slice(0, angle.faqs.length >= 3 ? 2 : undefined)]
    : base.faqs;
  return { ...base, faqs, ...content };
};

/** Opening paragraphs for a service page: a page override, else the industry's own copy plus the template's. */
export const serviceIntro = (I: IndustryProfile, key: ServiceKey): string[] =>
  I.overrides?.[key]?.intro ?? [...(serviceAngle(I.prefix, key)?.intro ?? []), ...(serviceTypes[key].intro?.(I) ?? [])];

/** Full href for an industry's service: its own page, or the existing/agency page that covers it. */
export const serviceHref = (I: IndustryProfile, key: ServiceKey) => {
  const target = I.existing?.[key] ?? serviceSlug(I, key);
  return target.startsWith("/") ? target : `/industries-we-serve/${target}/`;
};
