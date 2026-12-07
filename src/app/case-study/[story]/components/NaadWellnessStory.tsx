// Naad Wellness full case study (website, Eazotel CRM, Meta, Google, SEO and content, Feb–Nov 2026).
// The hero and the story sections for /case-study/naad-wellness/. The Google Ads detail lives in
// its own case study (/case-study/naad-wellness-google-ads/); the Google figures here are taken from it.
// Creatives © Naad Wellness, made by Fielmente; files in /public/case-study/naad-wellness/.
import Image from "next/image";
import Link from "next/link";
import { Container, SectionWithContainer } from "@/components/sectionComponants";

const IMG = "/case-study/naad-wellness";
const fmt = (n: number) => n.toLocaleString("en-IN");

const heroCreatives = [
  { src: `${IMG}/mental-health.webp`, alt: "Naad Wellness mental health post: a guest meditating beside the pool" },
  { src: `${IMG}/wellness-dining.webp`, alt: "Naad Wellness dining post: a chef plating a wellness meal" },
  { src: `${IMG}/floating-meditation.webp`, alt: "Naad Wellness floating meditation event poster" },
];

const startingPoint = [
  { value: "₹52.65", label: "Meta cost per 1,000 views, Feb 2025 – Jan 2026" },
  { value: "2.4%", label: "Google Ads clicks that became enquiries, at ₹906 each" },
  { value: "0 of 16", label: "Target keywords on Google page 1 (“yoga retreat in Delhi” was #45 when tracking began)" },
  { value: "No CRM", label: "No single place to see enquiries, follow-ups or where guests came from" },
];

const timeline = [
  { month: "Feb", text: "Onboarded 15 February. New website naadwellness.in live on 24 February. Eazotel CRM, Eazbot chatbot and web form set up. Holi campaign and print flexboard." },
  { month: "Mar", text: "GA4, Tag Manager and Meta pixel installed. Google search relaunched. Lead campaign launched; first SEO blogs and a monthly content calendar." },
  { month: "Apr", text: "Summer campaign and five festival topicals. “Yoga retreat in Delhi” reached #1 on Google by 3 April. 1,100 enquiries in the month." },
  { month: "May", text: "Property photo library organised into 25+ folders: rooms, hammam, salt room, yoga, food and farm. Insurance and summer campaigns." },
  { month: "Jun", text: "New monthly scope: 30 stories, 8 reels, 8 carousels. Mental health, prenatal and facial therapy series. Peak of 1,341 enquiries." },
  { month: "Jul", text: "Strategy reset toward lead quality: budget moved to Google search. Cellular health and menopause carousels; doctor and holiday reels." },
  { month: "Aug", text: "Raksha Bandhan campaign, 14 reels and an OTA content pack. Sound healing, floating meditation and inner-child sessions covered." },
  { month: "Sep", text: "40-post Instagram grid redesign. Retreat and long-weekend campaigns. Performance Max and YouTube launched; Google Business Profile posts start." },
  { month: "Oct", text: "International and NRI carousels (India Longer Stay, Golden Triangle). National brand-awareness videos and a property reel." },
  { month: "Nov", text: "Sufi Bethak campaign with post, reel and music edit. Drone and room-tour shoot. December calendar for Christmas and New Year." },
];

const results = [
  { metric: "Meta cost per 1,000 views", before: "₹52.65", after: "₹9.68", change: "−82%", period: "Meta" },
  { metric: "People reached on Meta", before: "92.6 lakh", after: "≈180 lakh", change: "1.9×, on 46% less spend", period: "Meta" },
  { metric: "Google Ads enquiries per month", before: "23", after: "556", change: "24×", period: "Google" },
  { metric: "Google Ads cost per enquiry", before: "₹906", after: "₹156", change: "−83%", period: "Google" },
  { metric: "Google Ads click-to-enquiry rate", before: "2.4%", after: "24.5%", change: "10×", period: "Google" },
  { metric: "Target keywords on Google page 1", before: "0", after: "11 of 16", change: "+11", period: "SEO" },
  { metric: "Leads called the same or next day", before: "26%", after: "93%", change: "Feb → Aug 2026", period: "Eazotel" },
];

const monthly = [
  { month: "Feb", value: 266 },
  { month: "Mar", value: 852 },
  { month: "Apr", value: 1100 },
  { month: "May", value: 1168 },
  { month: "Jun", value: 1341 },
  { month: "Jul", value: 1096 },
  { month: "Aug", value: 677 },
  { month: "Sep", value: 375 },
  { month: "Oct", value: 353 },
  { month: "Nov", value: 536, note: "to 27 Nov" },
];
const monthlyTotal = monthly.reduce((sum, m) => sum + m.value, 0);
const monthlyMax = Math.max(...monthly.map((m) => m.value));

const gallery = [
  { file: "holi-offer", month: "Feb", caption: "Holi offer" },
  { file: "rooms", month: "Feb", caption: "Rooms" },
  { file: "afternoon-tea", month: "Mar", caption: "Afternoon tea" },
  { file: "summer-offer", month: "Apr", caption: "Summer offer" },
  { file: "wellness-dining", month: "May", caption: "Wellness dining" },
  { file: "mental-health", month: "Jun", caption: "Mental health" },
  { file: "prenatal-care", month: "Jun", caption: "Prenatal care" },
  { file: "giloy", month: "Aug", caption: "Giloy" },
  { file: "floating-meditation", month: "Sep", caption: "Floating meditation" },
  { file: "retreat-26-september", month: "Sep", caption: "Retreat day" },
  { file: "golden-triangle", month: "Oct", caption: "Golden Triangle" },
  { file: "festive-offer", month: "Nov", caption: "Festive offer" },
];

const creativeCounts = [
  { value: 232, label: "Feed posts" },
  { value: 81, label: "Carousel slides" },
  { value: 71, label: "Reels and edited videos" },
  { value: 62, label: "Stories" },
  { value: 10, label: "Events and sessions covered" },
];

const sources = [
  { label: "Meta lead forms", share: 49.8 },
  { label: "Eazbot website chatbot", share: 27.6 },
  { label: "Website enquiry form", share: 19.1 },
  { label: "WhatsApp", share: 3.5 },
];

const eazotelFeatures = [
  { title: "Eazbot chatbot", body: "Answers guests on the website day and night and collects dates and party size." },
  { title: "Meta lead sync", body: "Form leads arrive in seconds, tagged with their campaign." },
  { title: "WhatsApp inbox", body: "999 guest conversations, with a guided menu for stays and day visits." },
  { title: "Pipeline and notes", body: "Stages, reasons for lost leads and call notes on every record." },
  { title: "Insights", body: "Meta and Google Analytics reports beside the leads they produce." },
  { title: "Faster follow-up", body: "Leads called the same or next day rose from 26% in February to 93% in August." },
];

export function NaadWellnessHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#17143f] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(242,102,51,0.16),transparent_57%)]" />
      <Container className="relative pb-12 pt-28 md:pb-20 md:pt-36 lg:pt-40">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#c9c6df] md:text-sm">
          <Link href="/" className="hover:text-white">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/case-study/" className="hover:text-white">Case studies</Link>
          <span aria-hidden="true">/</span>
          <span className="text-white">Naad Wellness</span>
        </nav>
        <div className="mt-10 grid min-w-0 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#ffab88]">
              <span aria-hidden="true" className="h-px w-7 bg-[#ffab88]" /> Wellness retreat case study · Fielmente × Eazotel
            </p>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,4.2vw,4rem)] font-semibold leading-[1.1] tracking-[-0.04em] text-white">
              A new website, a lead engine and <span className="text-[#ffab88]">Google’s first page in ten months.</span>
            </h1>
            <p className="mt-5 text-xl font-semibold text-white md:text-2xl">Naad Wellness, Sonipat (Delhi NCR)</p>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#d6d3e6] md:text-lg md:leading-8">
              Naad is a luxury Ayurveda and wellness retreat an hour from Delhi. We took over its marketing in February 2026 and rebuilt it end to end: website, Eazotel CRM and chatbot, Meta and Google ads, SEO, local search and every creative.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 text-xs text-[#e3e0ee] md:text-sm">
              {["Website", "Eazotel CRM", "Meta Ads", "Google Ads", "SEO & local search", "Content"].map((tag) => (
                <span key={tag} className="rounded-full border border-white/20 px-3.5 py-2">{tag}</span>
              ))}
            </div>
            <a href="#naad-results" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f26633] px-6 py-3.5 text-sm font-semibold text-[#17143f] transition hover:bg-[#ffab88]">
              Explore the results <span aria-hidden="true">↓</span>
            </a>
          </div>
          <figure className="m-0 min-w-0">
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {heroCreatives.map((c, i) => (
                <div key={c.src} className={`overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] ${i === 1 ? "translate-y-6" : ""}`}>
                  <Image src={c.src} alt={c.alt} width={560} height={700} priority={i === 0} sizes="(max-width: 1024px) 33vw, 220px" className="block h-auto w-full" />
                </div>
              ))}
            </div>
            <figcaption className="mt-10 text-xs leading-5 text-[#c9c6df]">
              Three of the 527 creatives Fielmente made for Naad in 2026. Creatives © Naad Wellness.
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-ink">{children}</p>
);

export default function NaadWellnessStory() {
  return (
    <>
      <SectionWithContainer sectionClassName="">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <Eyebrow>Before · January 2026</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">Where Naad started</h2>
            <p className="mt-4 text-base leading-8 text-[#55536E] md:text-lg">
              Naad had a beautiful property and a loyal word-of-mouth following, but its marketing could not show what was working. The old WordPress site, naadwellness.com, had no analytics. Enquiries arrived by phone and WhatsApp and were never counted. Ads were expensive, and no target keyword was on Google’s first page.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {startingPoint.map((f) => (
              <li key={f.value} className="rounded-2xl border border-[#E4E3EC] bg-[#f8f8fb] p-6">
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
            <Eyebrow>February – November 2026</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">What we did, month by month</h2>
            <p className="mt-4 text-base leading-8 text-[#55536E] md:text-lg">
              One team ran the website, the Eazotel platform, paid media, SEO and content, so every channel fed the same pipeline.
            </p>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {timeline.map((t) => (
              <li key={t.month} className="flex gap-5 rounded-2xl border border-[#E4E3EC] bg-white p-5 md:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary2 text-sm font-bold text-white">{t.month}</span>
                <p className="text-[15px] leading-7 text-[#45405f]">{t.text}</p>
              </li>
            ))}
          </ol>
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
                      <td className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#6B6886]">{r.period}</td>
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
              Meta: Feb 2025 – Jan 2026 vs 1 Feb – 18 Nov 2026. Google Ads: monthly averages, Nov 2024 – Jan 2026 vs Mar – Sep 2026, as in our{" "}
              <Link href="/case-study/naad-wellness-google-ads/" className="font-semibold text-primary2 underline">Naad Wellness Google Ads case study</Link>. SEO: Naad’s local SEO keyword tracker. Eazotel: leads first called on the day they came in or the next day.
            </div>
          </div>

          <figure className="mt-8 rounded-2xl border border-[#E4E3EC] bg-white p-5 md:p-8">
            <figcaption>
              <span className="block text-lg font-bold text-primary2">Enquiries captured in Eazotel each month</span>
              <span className="mt-1 block text-sm leading-6 text-[#55536E]">
                {fmt(monthlyTotal)} enquiries from February to November 2026. Every web form, chatbot, Meta form and WhatsApp lead lands in Eazotel. Volume peaked in June; from July, budget moved from Meta forms to Google search, where leads answer about twice as often.
              </span>
            </figcaption>
            <ul className="mt-6 flex flex-col gap-2.5" aria-label="Enquiries per month, February to November 2026">
              {monthly.map((m) => (
                <li key={m.month} className="grid grid-cols-[3rem_1fr_5.5rem] items-center gap-3 text-sm">
                  <span className="font-semibold text-primary2">{m.month}</span>
                  <span className="h-3.5 overflow-hidden rounded-full bg-[#f1eff6]">
                    <span className={`block h-full rounded-full ${m.value >= 1000 ? "bg-orange-primary" : "bg-[#8b85ad]"}`} style={{ width: `${(m.value / monthlyMax) * 100}%` }} />
                  </span>
                  <span className="text-right font-semibold text-[#45405f]">
                    {fmt(m.value)}
                    {m.note && <span className="block text-[11px] font-normal text-[#6B6886]">{m.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#6B6886]">Source: Eazotel dashboard, leads by month created. Enquiries are not confirmed bookings.</p>
          </figure>
        </div>
      </SectionWithContainer>

      <SectionWithContainer sectionClassName="">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <Eyebrow>Content</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">One look, every month</h2>
            <p className="mt-4 text-base leading-8 text-[#55536E] md:text-lg">
              Every piece follows Naad’s identity: the spiral logo, warm earth tones and the serif type of the website. A few of the 527 files we delivered in 2026:
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {gallery.map((g) => (
              <li key={g.file}>
                <figure className="m-0 overflow-hidden rounded-2xl border border-[#E4E3EC] bg-white">
                  <Image src={`${IMG}/${g.file}.webp`} alt={`Naad Wellness ${g.caption.toLowerCase()} creative, ${g.month} 2026`} width={560} height={700} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px" className="block h-auto w-full" />
                  <figcaption className="px-4 py-3 text-xs text-[#55536E]"><b className="text-primary2">{g.month}</b> · {g.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
            {creativeCounts.map((c) => (
              <li key={c.label} className="rounded-2xl bg-primary2 p-5 text-white">
                <p className="text-3xl font-bold text-orange-primary">{c.value}</p>
                <p className="mt-2 text-sm text-[#C9C7DD]">{c.label}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid items-center gap-8 rounded-2xl border border-[#E4E3EC] bg-[#f8f8fb] p-5 md:p-8 lg:grid-cols-[1.25fr_1fr]">
            <Image src={`${IMG}/instagram-grid.webp`} alt="Naad Wellness Instagram grid after the September 2026 redesign" width={1077} height={718} sizes="(max-width: 1024px) 100vw, 640px" className="block h-auto w-full rounded-xl" />
            <div>
              <h3 className="text-2xl font-semibold text-primary2">An Instagram grid that reads like the retreat</h3>
              <p className="mt-4 text-base leading-8 text-[#55536E]">
                In September we redesigned the grid around rituals, seasons and the people who stay. Instagram views grew about 7× and Facebook views about 3.6× against the year before.
              </p>
            </div>
          </div>
        </div>
      </SectionWithContainer>

      <SectionWithContainer sectionClassName="">
        <div className="mx-auto max-w-6xl rounded-2xl bg-primary2 p-6 text-white md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffab88]">Eazotel CRM</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Every enquiry in one place</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/80">
            Naad’s sales team now works every lead from one dashboard, with the source, campaign, stay dates and call notes on each record.
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white/70">Where leads come from</h3>
              <ul className="mt-4 flex flex-col gap-4">
                {sources.map((s) => (
                  <li key={s.label}>
                    <div className="mb-1.5 flex justify-between text-sm"><span>{s.label}</span><span className="font-semibold">{s.share}%</span></div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#f26633]" style={{ width: `${(s.share / sources[0].share) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-white/60">Share of all leads by source, Eazotel dashboard, 26 November 2026.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {eazotelFeatures.map((f) => (
                <li key={f.title} className="rounded-xl border border-white/15 bg-white/5 p-5">
                  <p className="font-semibold">{f.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/75">{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionWithContainer>
    </>
  );
}
