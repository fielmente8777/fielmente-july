// Naturoville Wellness Resort full case study (Google Ads, Meta, SEO, local search, content, Eazotel
// chatbot and WhatsApp, Jun 2025 – Dec 2026). Hero and story sections for /case-study/naturoville-wellness-resort/.
// The Google Ads detail lives in its own case study (/case-study/naturoville-google-ads/).
// Full scope list ("delivered") comes from the SOW, trackers, meeting minutes and the Drive project folder.
// Figures: Naturoville's reservations enquiry tracker (all channels), meeting minutes, the SEO action-plan
// sheet and Meta reports. Marketing metrics only: no revenue or booking figures are published.
// Photos © Naturoville Wellness Resort; creatives made by Fielmente. Files in /public/case-study/naturoville/.
import Image from "next/image";
import Link from "next/link";
import { Container, SectionWithContainer } from "@/components/sectionComponants";

const IMG = "/case-study/naturoville";
const fmt = (n: number) => n.toLocaleString("en-IN");

const startingPoint = [
  { value: "0", label: "Google Ads conversions recorded from about 4,000 clicks a week (28 Jun – 4 Jul 2025)" },
  { value: "≈350", label: "Enquiries a month across every channel, January to June 2025" },
  { value: "16", label: "Domain Authority, with about 6,300 organic visits a month" },
  { value: "1 of 8", label: "Target Google Maps searches where the resort was in the top 5" },
];

const timeline = [
  { month: "Jun ’25", text: "Google Ads audit and proposal. Agreement signed on 25 June." },
  { month: "Jul ’25", text: "Overlapping campaigns paused; a new high-intent India Search campaign live on 3 July. Meta lead, WhatsApp and traffic campaigns. 800+ local citations. Eazotel lead dashboard." },
  { month: "Aug ’25", text: "264 Google Ads conversions in five days at ₹188 each. Four keywords at #1 on Google. 1,000 citations and the first 190 backlinks." },
  { month: "Sep ’25", text: "International Search scaled for Australia, the US and the Gulf. The first international guest, from South Africa. Influencer strategy for Delhi NCR creators." },
  { month: "Oct–Nov ’25", text: "Two content shoots: therapists, a guest testimonial, winter yoga, the healthy menu and an aerial film. A competitor package review. Resorts and “wellness near me” Search campaigns." },
  { month: "Jan ’26", text: "Peak organic rankings: most target keywords in Google’s top 4." },
  { month: "Mar–Apr ’26", text: "New landing page live. March was the busiest month of the engagement, with 898 enquiries." },
  { month: "Jul–Aug ’26", text: "Wedding landing page and Search campaign. A website backlink drive of 200–470 links a month. A creator stay with reels and reviews." },
  { month: "Oct–Nov ’26", text: "Meta awareness and video for wellness, weddings and the poolside cabanas. Winter shoot plan. Google Hotel Ads link started." },
  { month: "Dec ’26", text: "Two new landing pages, a pop-up enquiry form and new tracking tags." },
];

const results = [
  { channel: "All channels", metric: "Enquiries a month", before: "≈350", after: "647", change: "+85%" },
  { channel: "Google Ads", metric: "Conversions in a week", before: "0", after: "264 in 5 days", change: "₹188 each" },
  { channel: "Google Maps", metric: "naturopathy centre in rishikesh", before: "#3", after: "#1", change: "↑ 2" },
  { channel: "Google Maps", metric: "wellness retreat in uttarakhand", before: "#18", after: "#1", change: "↑ 17" },
  { channel: "Google Maps", metric: "detox ayurveda treatment rishikesh", before: "#45", after: "#3", change: "↑ 42" },
  { channel: "Google Maps", metric: "panchkarma centre in uttarakhand", before: "#25", after: "#3", change: "↑ 22" },
  { channel: "Google Maps", metric: "wellness resorts in rishikesh", before: "#30", after: "#5", change: "↑ 25" },
  { channel: "Website SEO", metric: "Domain Authority", before: "16", after: "20", change: "+4" },
  { channel: "Website SEO", metric: "Organic visits a month (estimate)", before: "6,300", after: "8,000", change: "+27%" },
];

const sources = [
  { label: "Eazotel website chatbot", count: 5121 },
  { label: "WhatsApp", count: 4514 },
  { label: "Phone", count: 428 },
  { label: "Meta lead forms", count: 351 },
  { label: "Website and Google Ads forms", count: 285 },
  { label: "Email, agents and walk-ins", count: 123 },
];
const sourceTotal = sources.reduce((a, s) => a + s.count, 0);

const systems = [
  { title: "Eazotel website chatbot", body: "Answers questions on programmes, rooms, food and travel, and captures stay dates. Almost half of all enquiries started here." },
  { title: "WhatsApp first", body: "In one tracked week, the WhatsApp button drew 173 clicks against 20 for the call button. Every page leads with WhatsApp." },
  { title: "One lead dashboard", body: "Google Ads, chatbot and WhatsApp enquiries in one list with status tags and one-tap replies for the reservations team." },
  { title: "Google Hotel Ads", body: "The booking engine is being linked to Google Ads so live room prices can appear on Search and Maps." },
];


/** Every workstream delivered for Naturoville, Jun 2025 – Dec 2026, from the SOW, trackers, meeting minutes and Drive. */
const delivered = [
  {
    title: "Strategy & reviews",
    items: [
      "Google Ads audit and growth proposal (June 2025)",
      "Brand brief: positioning, audiences, therapies and rooms",
      "Competitor and package review: Atmantan, Dharana, Six Senses Vana, Swastik",
      "Google profile audit against other Rishikesh resorts",
      "Weekly SEO and ads review meetings with written minutes",
    ],
  },
  {
    title: "Google Ads",
    items: [
      "Account rebuild: overlapping campaigns paused, conversion tracking fixed",
      "India Search, International Search, Resorts, “wellness near me” and Wedding campaigns",
      "Google Smart and local call campaigns, including Cabanas by the Pool",
      "Phrase-match keywords, auto-apply off, one landing page per offer",
      "Monthly reports and funds management",
      "Google Hotel Ads link with the booking engine (in progress)",
    ],
  },
  {
    title: "Meta Ads",
    items: [
      "Lead-form, WhatsApp, website-traffic and lookalike campaigns (2025)",
      "Cabanas by the Pool awareness and traffic for Rishikesh, Dehradun, Haridwar and Mussoorie",
      "Wedding awareness, wellness video and engagement campaigns (2026)",
      "Ad copy rewritten to show meals, therapies and consultations before price",
    ],
  },
  {
    title: "Website SEO",
    items: [
      "On-page plan: titles, descriptions, headings, alt text, schema, speed, sitemap, robots",
      "Google Analytics, Search Console and Tag Manager checks",
      "23–24 target keywords tracked every few weeks",
      "1,540 website backlinks from a monthly off-page plan",
      "Blogs and website copy with doctor profiles and guest stories",
      "Separate SEO for Cabanas by the Pool on 20 keywords",
    ],
  },
  {
    title: "Google Maps & local",
    items: [
      "11 citation rounds of about 720 listings each",
      "1,554 backlinks to the Google Business Profile",
      "Google posts and a 100 km local search radius",
      "8 map searches tracked, 7 now in the top 5",
      "A desk flyer offering 10% off the next stay for a Google review",
    ],
  },
  {
    title: "Website & landing pages",
    items: [
      "Responsive landing page with WhatsApp, call and Book Now, each tracked",
      "Resort, Cabana and wedding pages; two new landing pages in December 2026",
      "Google Tag Manager and Microsoft Clarity",
      "Videos and images moved to a CDN for speed",
      "Pop-up enquiry form and new tracking tags (December 2026)",
    ],
  },
  {
    title: "Eazotel tools",
    items: [
      "Website chatbot with an eight-menu guest flow",
      "Lead dashboard with status tags and one-tap WhatsApp replies",
      "WhatsApp Business API set-up",
      "WhatsApp and call button tracking",
    ],
  },
  {
    title: "Social media",
    items: [
      "Two accounts: Naturoville Wellness and Cabanas by the Pool",
      "Monthly calendars, captions, hashtags, scheduling and community management",
      "Up to 15 posts and 4 reels a month per account, plus stories",
      "Festive campaigns: Navratri, Diwali, Valentine’s Day, Good Friday, Christmas, New Year",
      "Highlight covers, Facebook covers, bio optimisation and Link-tree for both brands",
    ],
  },
  {
    title: "Shoots & influencers",
    items: [
      "Two October 2025 shoots: 8–10 reels, 20–25 photos and an aerial film",
      "Winter shoot and reels strategy for November to January",
      "Influencer strategy for Delhi NCR creators on barter stays",
      "Creator collaborations and a creator stay with Google and Tripadvisor reviews",
    ],
  },
  {
    title: "Print & sales material",
    items: [
      "A 5–6 page sales brochure",
      "Billboard artwork and restaurant menus",
      "Christmas dinner menu and New Year’s Eve poolside gala posters",
    ],
  },
];

const gallery = [
  { file: "post-before-you-ask.webp", w: 720, h: 900, caption: "Instagram · resort introduction", alt: "Naturoville Instagram post “Before you ask…” over a photo of the resort building and lawn" },
  { file: "post-december.webp", w: 720, h: 900, caption: "Instagram · December", alt: "Naturoville Instagram post “What if December looked a little like this?” over the resort entrance" },
  { file: "post-wellness-mode.webp", w: 720, h: 900, caption: "Instagram · wellness", alt: "Naturoville Instagram post of a guest meditating on the lawn, captioned “Wellness mode”" },
  { file: "new-year-poolside-gala.webp", w: 720, h: 720, caption: "New Year’s Eve gala", alt: "Naturoville New Year’s Eve poolside gala post showing the lit pool and cabanas at night" },
  { file: "christmas-menu.webp", w: 720, h: 1018, caption: "Christmas dinner menu", alt: "Naturoville seven-course Christmas dinner menu poster with live music and bonfire" },
  { file: "cabana-new-year.webp", w: 720, h: 1018, caption: "Cabanas by the Pool · New Year", alt: "Cabanas by the Pool New Year’s Eve poster with a guest by the pool" },
];


const content = [
  { value: "15 + 4", label: "posts and reels a month at peak, across Naturoville and Cabanas by the Pool" },
  { value: "2", label: "content shoots in October 2025, with an aerial film" },
  { value: "3,094", label: "backlinks built: 1,540 to the website, 1,554 to the Google profile" },
  { value: "11", label: "rounds of local citations, about 720 listings each" },
];

export function NaturovilleHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#17143f] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(242,102,51,0.16),transparent_57%)]" />
      <Container className="relative pb-12 pt-28 md:pb-20 md:pt-36 lg:pt-40">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#c9c6df] md:text-sm">
          <Link href="/" className="hover:text-white">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/case-study/" className="hover:text-white">Case studies</Link>
          <span aria-hidden="true">/</span>
          <span className="text-white">Naturoville Wellness Resort</span>
        </nav>
        <div className="mt-10 grid min-w-0 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#ffab88]">
              <span aria-hidden="true" className="h-px w-7 bg-[#ffab88]" /> Wellness resort case study · Fielmente × Eazotel
            </p>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,4.2vw,4rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-white">
              Enquiries up 85%, and <span className="text-[#ffab88]">#1 on Google Maps</span> for Rishikesh naturopathy.
            </h1>
            <p className="mt-5 text-xl font-semibold text-white md:text-2xl">Naturoville Wellness Resort, Rishikesh–Dehradun</p>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#d6d3e6] md:text-lg md:leading-8">
              Naturoville is a registered Ayurveda and naturopathy hospital on 23 acres in the Himalayan foothills. Since June 2025 one team has run its Google and Meta ads, SEO, Google Maps, content, chatbot and WhatsApp, so every channel feeds the same reservations desk.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 text-xs text-[#e3e0ee] md:text-sm">
              {["Google Ads", "Meta Ads", "SEO", "Google Maps", "Content & influencers", "Eazotel chatbot & WhatsApp"].map((tag) => (
                <span key={tag} className="rounded-full border border-white/20 px-3.5 py-2">{tag}</span>
              ))}
            </div>
            <a href="#naturoville-results" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f26633] px-6 py-3.5 text-sm font-semibold text-[#17143f] transition hover:bg-[#ffab88]">
              Explore the results <span aria-hidden="true">↓</span>
            </a>
          </div>
          <figure className="m-0 min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-t-[200px] rounded-b-3xl border-[3px] border-[#f26633] bg-[#242047] shadow-[0_28px_70px_-35px_rgba(0,0,0,0.6)] sm:aspect-[5/4] sm:rounded-t-[260px] lg:max-h-[560px]">
              <Image src={`${IMG}/shirodhara.webp`} alt="A therapist pouring warm oil for Shirodhara therapy at Naturoville's Ayurveda centre" fill priority sizes="(max-width: 1024px) 100vw, 520px" className="object-cover object-[50%_40%]" />
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl bg-[#17143f]/90 px-4 py-3 text-white">
                <span className="whitespace-nowrap text-sm text-[#c9c6df]">≈350 enquiries a month</span>
                <span aria-hidden="true" className="font-bold text-[#f26633]">→</span>
                <span className="whitespace-nowrap text-lg font-bold md:text-xl">647 a month</span>
              </div>
            </div>
            <figcaption className="mt-3 text-xs leading-5 text-[#c9c6df]">Shirodhara at Naturoville. Photo: Naturoville Wellness Resort. Enquiries are monthly averages from the resort’s own tracker.</figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-ink">{children}</p>
);

export default function NaturovilleStory() {
  return (
    <>
      <SectionWithContainer sectionClassName="">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <Eyebrow>Before · June 2025</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">Where Naturoville started</h2>
            <p className="mt-4 text-base leading-8 text-[#55536E] md:text-lg">
              The resort was already spending on Google Ads, but overlapping campaigns and broken conversion tracking meant nobody could see which searches brought guests. Enquiries came in by phone, WhatsApp and chat with no single view, and the resort sat outside Google’s local top 5 for most of the searches that matter.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {startingPoint.map((f) => (
              <li key={f.label} className="rounded-2xl border border-[#E4E3EC] bg-[#f8f8fb] p-6">
                <p className="text-3xl font-bold text-primary2">{f.value}</p>
                <p className="mt-3 text-sm leading-6 text-[#55536E]">{f.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </SectionWithContainer>

      <SectionWithContainer sectionClassName="">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <Eyebrow>June 2025 – December 2026</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">What we did, month by month</h2>
            <p className="mt-4 text-base leading-8 text-[#55536E] md:text-lg">
              Paid media, search, content and the Eazotel tools were run by one team and reviewed with the resort every week.
            </p>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {timeline.map((t) => (
              <li key={t.month} className="flex gap-5 rounded-2xl border border-[#E4E3EC] bg-white p-5 md:p-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary2 px-1 text-center text-[11px] font-bold leading-tight text-white">{t.month}</span>
                <p className="text-[15px] leading-7 text-[#45405f]">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </SectionWithContainer>


      <SectionWithContainer sectionClassName="">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <Eyebrow>Full scope · June 2025 – December 2026</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">Everything we delivered for Naturoville</h2>
            <p className="mt-4 text-base leading-8 text-[#55536E] md:text-lg">
              Ten workstreams, one team. This is the full list, taken from the scope of work, our trackers and every file in the project folder.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {delivered.map((d, i) => (
              <section key={d.title} className="rounded-2xl border border-[#E4E3EC] bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-primary text-sm font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-lg font-semibold text-primary2">{d.title}</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {d.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-6 text-[#45405f]">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </SectionWithContainer>

      <SectionWithContainer sectionClassName="">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <Eyebrow>Before and after</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">The results, channel by channel</h2>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E4E3EC] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#f5f3fa] text-primary2">
                  <tr>
                    {["Channel", "Measure", "Before", "After", "Change"].map((h) => (
                      <th key={h} scope="col" className="px-5 py-4 font-bold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E3EC] text-[#45405f]">
                  {results.map((r) => (
                    <tr key={r.metric}>
                      <td className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#6B6886]">{r.channel}</td>
                      <th scope="row" className="px-5 py-4 font-semibold text-primary2">{r.metric}</th>
                      <td className="px-5 py-4">{r.before}</td>
                      <td className="px-5 py-4 text-base font-bold text-primary2">{r.after}</td>
                      <td className="px-5 py-4 font-semibold text-[#257a59]">{r.change}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-[#E4E3EC] bg-[#faf9fc] px-5 py-4 text-xs leading-6 text-[#55536E] md:px-6">
              Enquiries: monthly averages, Jan–Jun 2025 vs Aug 2025 – Nov 2026, from the resort’s reservations tracker. Google Ads: 28 Jun – 4 Jul vs 11–15 Aug 2025; the full account story is in our{" "}
              <Link href="/case-study/naturoville-google-ads/" className="font-semibold text-primary2 underline">Naturoville Google Ads case study</Link>. Maps: positions checked by our team, Jul–Aug 2025 vs 2 Dec 2026. SEO: SEO-tool estimates, Jul vs Nov 2025.
            </div>
          </div>
        </div>
      </SectionWithContainer>

      <SectionWithContainer sectionClassName="">
        <div className="mx-auto max-w-6xl rounded-2xl bg-primary2 p-6 text-white md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffab88]">Eazotel chatbot and WhatsApp</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Where {fmt(sourceTotal)} enquiries came from</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/80">
            Wellness guests ask a lot before they book: which therapy, how many nights, what the food is like. Nine in ten chose to start that conversation in writing, so we built the funnel around chat and WhatsApp.
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white/70">Enquiries by source, Jul 2025 – Dec 2026</h3>
              <ul className="mt-4 flex flex-col gap-4">
                {sources.map((s) => (
                  <li key={s.label}>
                    <div className="mb-1.5 flex justify-between gap-4 text-sm"><span>{s.label}</span><span className="font-semibold">{fmt(s.count)}</span></div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#f26633]" style={{ width: `${(s.count / sources[0].count) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-white/60">Source: Naturoville reservations tracker, as logged by the team.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {systems.map((f) => (
                <li key={f.title} className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <p className="font-semibold">{f.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/75">{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionWithContainer>

      <SectionWithContainer sectionClassName="">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <Eyebrow>Content and search</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">Two brands, one calm look, every month</h2>
            <p className="mt-4 text-base leading-8 text-[#55536E] md:text-lg">
              We run Naturoville for wellness stays and Cabanas by the Pool for day visits and the poolside bar. The content sells slow mornings, real therapists and green space: what a guest escaping the city actually wants.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {gallery.map((g) => (
              <li key={g.file}>
                <figure className="m-0 overflow-hidden rounded-2xl border border-[#E4E3EC] bg-white">
                  <Image src={`${IMG}/${g.file}`} alt={g.alt} width={g.w} height={g.h} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 190px" className="block h-auto w-full" />
                  <figcaption className="px-3 py-2.5 text-[11px] leading-4 text-[#55536E]">{g.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <figure className="mt-6 overflow-hidden rounded-2xl border border-[#E4E3EC] bg-white">
            <Image src={`${IMG}/poolside-cabana.webp`} alt="A stone cabana with lounge seating beside the pool at Cabanas by the Pool, Naturoville" width={1600} height={1067} sizes="(max-width: 1152px) 100vw, 1152px" className="block h-auto max-h-[460px] w-full object-cover" />
            <figcaption className="px-4 py-3 text-xs text-[#55536E]">Cabanas by the Pool, the resort’s second brand. Photo: Naturoville Wellness Resort; creatives made by Fielmente.</figcaption>
          </figure>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {content.map((c) => (
              <li key={c.label} className="rounded-2xl bg-primary2 p-5 text-white">
                <p className="text-3xl font-bold text-orange-primary">{c.value}</p>
                <p className="mt-2 text-sm text-[#C9C7DD]">{c.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </SectionWithContainer>
    </>
  );
}
