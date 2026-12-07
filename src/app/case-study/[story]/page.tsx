import {
  Container,
  SectionWithContainer,
} from "@/components/sectionComponants";
import Image from "next/image";
import { casStudiesData } from "./components/caseData";
import CtaSection from "@/components/commonSections/CtaSection";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudyChart from "./components/CaseStudyChart";
import CaseStudyKpis, { kpisFromResults } from "./components/CaseStudyKpis";
import NaadWellnessStory, { NaadWellnessHero } from "./components/NaadWellnessStory";

interface Params {
  params: Promise<{ story: string }>;
}

export async function generateStaticParams() {
  const path = casStudiesData;

  return path.map((post) => ({
    story: post.slug,
  }));
}

const SITE = "https://fielmente.com";
/** Site paths get the domain; full URLs (e.g. Unsplash photos) are used as they are. */
const abs = (src: string) => (/^https?:\/\//.test(src) ? src : `${SITE}${src}`);
/** Social preview size for Unsplash photos; other images as they are. */
const ogSrc = (src: string) =>
  src.startsWith("https://images.unsplash.com/") ? `${src.split("?")[0]}?w=1200&h=630&fit=crop&q=80&fm=jpg` : src;

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;
  const data = casStudiesData.find((item) => item.slug === params.story);
  if (!data) return { title: "Case study not found", robots: { index: false, follow: false } };
  const title = data.metaData?.title || `${data.title} | Fielmente`;
  const description = data.metaData?.description || data.description;
  const url = `${SITE}/case-study/${data.slug}/`;
  const image = data.hotelImg && data.hotelImg !== "/banner.jpg" ? data.hotelImg : "/fielmente_logo.png";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Fielmente", locale: "en_IN", type: "article", images: [{ url: ogSrc(image), width: 1200, height: 630, alt: data.title }] },
    // A case study with no write-up yet stays out of Google until it has one.
    robots: data.data?.length ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function Page(props: Params) {
  const params = await props.params;
  const data = casStudiesData.find((item) => item.slug === params.story);

  if (!data) {
    notFound();
  }

  const url = `${SITE}/case-study/${data.slug}/`;
  const results = data.data?.find((d) => /^results/i.test(d.title));
  const kpis = kpisFromResults(results?.lists);
  const hasKpis = kpis.length > 0 || (data.metrics?.length ?? 0) > 0;
  // The three case studies after this one (wrapping round), so every case study is linked from three
  // others. Before, every page linked the same first three and newer case studies were linked from none.
  const withStory = casStudiesData.filter((c) => c.data?.length);
  const at = withStory.findIndex((c) => c.slug === data.slug);
  const others = [1, 2, 3].map((n) => withStory[(Math.max(at, 0) + n) % withStory.length]).filter((c) => c && c.slug !== data.slug);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: data.title,
    description: data.metaData?.description || data.description,
    url,
    mainEntityOfPage: url,
    image: abs(data.hotelImg && data.hotelImg !== "/banner.jpg" ? data.hotelImg : data.img),
    author: { "@type": "Organization", name: "Fielmente", url: `${SITE}/` },
    publisher: { "@type": "Organization", name: "Fielmente", logo: { "@type": "ImageObject", url: `${SITE}/fielmente_logo.png` } },
    about: { "@type": "Organization", name: data.title.replace(/^.*?:\s*/, "") },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Case studies", item: `${SITE}/case-study/` },
      { "@type": "ListItem", position: 3, name: data.title, item: url },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {data.slug === "naad-wellness" ? (
        <NaadWellnessHero />
      ) : data.slug === "villa-antilla-black-friday-2026" ? (
        <section className="relative isolate overflow-hidden bg-[#17143f] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(242,102,51,0.17),transparent_57%)]" />
          <Container className="relative pb-12 pt-28 md:pb-20 md:pt-36 lg:pt-40">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#c9c6df] md:text-sm">
              <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span>
              <Link href="/case-study/" className="hover:text-white">Case studies</Link><span aria-hidden="true">/</span>
              <span className="text-white">Villa Antilla</span>
            </nav>
            <div className="mt-10 grid min-w-0 items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
              <div className="min-w-0">
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#ffab88]"><span aria-hidden="true" className="h-px w-7 bg-[#ffab88]" /> International hospitality case study</p>
                <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,4.5vw,4.35rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white">From incomplete tracking to <span className="text-[#ffab88]">4.6× reported ROAS.</span></h1>
                <p className="mt-5 text-xl font-semibold text-white md:text-2xl">Villa Antilla, Spain</p>
                <p className="mt-4 max-w-xl text-base leading-7 text-[#d6d3e6] md:text-lg md:leading-8">How Fielmente combined conversion tracking, multilingual advertising and Eazotel email marketing to support 51% year-on-year Black Friday shop revenue growth.</p>
                <div className="mt-6 flex flex-wrap gap-2.5 text-xs text-[#e3e0ee] md:text-sm">
                  {["Google Ads", "Meta Ads", "Eazotel email", "Spain & France"].map(tag => <span key={tag} className="rounded-full border border-white/20 px-3.5 py-2">{tag}</span>)}
                </div>
                <a href="#villa-results" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f26633] px-6 py-3.5 text-sm font-semibold text-[#17143f] transition hover:bg-[#ffab88]">Explore the results <span aria-hidden="true">↓</span></a>
              </div>
              <figure className="m-0 min-w-0 rounded-[24px] border border-white/15 bg-[#242047] p-5 shadow-[0_28px_70px_-35px_rgba(0,0,0,0.6)] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#ffab88]">Black Friday 2026</span>
                  <span className="text-xs text-[#c9c6df]">16 Nov – 2 Dec</span>
                </div>
                <div className="mt-6">
                  <p className="text-[clamp(3rem,5.8vw,5.25rem)] font-bold leading-none tracking-[-0.06em] text-white">€5,805</p>
                  <p className="mt-3 text-sm font-medium text-[#d6d3e6]">Reported ad-attributed purchase value</p>
                  <p className="mt-1 text-xs text-[#c9c6df]">€1,273 combined Google &amp; Meta media spend</p>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="min-w-0 rounded-xl bg-white/5 p-4"><p className="text-3xl font-bold tracking-tight text-[#ffab88] md:text-4xl">8.8×</p><p className="mt-2 text-xs leading-5 text-[#d6d3e6]">Spain Google PMax ROAS</p></div>
                  <div className="min-w-0 rounded-xl bg-white/5 p-4"><p className="text-3xl font-bold tracking-tight text-[#ffab88] md:text-4xl">+51%</p><p className="mt-2 text-xs leading-5 text-[#d6d3e6]">Shop revenue growth YoY</p></div>
                </div>
                <div className="mt-7 border-t border-white/15 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#d6d3e6]">Online shop revenue</p>
                  {[{year:"2025",value:"€9,335",width:"66.4%",color:"#8b85ad"},{year:"2026",value:"€14,051",width:"100%",color:"#f26633"}].map(row => <div key={row.year} className="mt-4"><div className="mb-1.5 flex justify-between text-xs text-white"><span>{row.year}</span><span className="font-semibold">{row.value}</span></div><div className="h-2.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full" style={{width:row.width,backgroundColor:row.color}}/></div></div>)}
                </div>
                <figcaption className="mt-5 text-xs leading-5 text-[#c9c6df]">Reported figures from the campaign report. Shop revenue covers all channels and is not additive to ad-attributed sales.</figcaption>
              </figure>
            </div>
          </Container>
        </section>
      ) : data.slug === "pearl-courtyard-varanasi-google-business-profile-calls" ? (
        <section className="relative overflow-hidden bg-[#17143f] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(242,102,51,0.14),transparent_55%)]" />
          <Container className="relative pb-10 pt-28 md:pb-16 md:pt-36 lg:pt-40">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/70">
              <Link href="/" className="transition hover:text-white">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/case-study/" className="transition hover:text-white">Case studies</Link>
              <span aria-hidden="true">/</span>
              <span className="text-white">Pearl Courtyard</span>
            </nav>
            <div className="mt-8 grid items-center gap-8 md:mt-12 lg:grid-cols-[1fr_1.04fr] lg:gap-14">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffa685]">
                  <span aria-hidden="true" className="h-px w-7 bg-[#ffa685]" />
                  Hotel marketing case study
                </p>
                <h1 className="mt-5 text-[clamp(2.35rem,4.4vw,4.3rem)] font-semibold leading-[1.09] tracking-[-0.035em]">
                  Turning Google searches into <span className="text-[#ffa685]">direct hotel bookings.</span>
                </h1>
                <p className="mt-5 text-xl font-medium text-white md:text-2xl">Pearl Courtyard, Varanasi</p>
                <p className="mt-4 max-w-xl text-[16px] leading-7 text-white/75 md:text-[17px] md:leading-8">
                  How Fielmente shifted a well-reviewed city hotel from a website-first advertising approach to a Google Business Profile and phone-first reservation strategy.
                </p>
                <div className="mt-7 flex flex-wrap gap-x-3 gap-y-2 text-xs font-medium text-white/80 md:text-sm">
                  {["Google Ads", "Google Business Profile", "Direct phone enquiries"].map((tag) => (
                    <span key={tag} className="rounded-full border border-white/20 px-3.5 py-2">{tag}</span>
                  ))}
                </div>
                <a href="#pearl-results" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f26633] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d95626]">
                  Explore the results <span aria-hidden="true">↓</span>
                </a>
              </div>
              <figure className="relative m-0 min-w-0">
                <div className="overflow-hidden rounded-2xl bg-[#302c4c] ring-1 ring-white/15 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.5)] md:rounded-[28px]">
                  <Image
                    src="https://landing.pearlcourtyard.com/assets/pearl-lobby-front.webp"
                    alt="Pearl Courtyard Varanasi's Victorian-inspired lobby and marble reception desk"
                    width={1098}
                    height={683}
                    unoptimized
                    priority
                    className="aspect-[1.45] h-auto w-full object-cover object-center"
                  />
                  <div className="flex items-center gap-3 border-t border-white/10 bg-[#242045] px-5 py-4 md:px-6">
                    <Image src="https://landing.pearlcourtyard.com/assets/pearl-logo.webp" alt="Pearl Courtyard logo" width={49} height={44} unoptimized className="h-10 w-auto rounded-md bg-white p-1 object-contain"/>
                    <div className="min-w-0"><p className="text-sm font-semibold text-white">Pearl Courtyard</p><p className="mt-0.5 text-xs text-white/65">Godowlia, Varanasi · Client property photography</p></div>
                  </div>
                </div>
                <figcaption className="mt-3 text-xs leading-relaxed text-white/55">Reception at Pearl Courtyard, from the hotel’s own landing page.</figcaption>
              </figure>
            </div>
          </Container>
        </section>
      ) : data.slug === "syah-udaipur-tripadvisor-ads" ? (
        <section className="bg-white">
          <Container className="py-14 md:py-20">
            <Link href="/case-study/" className="text-sm font-medium text-orange-ink hover:underline">← Case studies</Link>
            <div className="mt-8 max-w-5xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-ink">Restaurant marketing case study · Fielmente × Eazotel</p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight text-primary2 md:text-6xl">Syah Udaipur: From #9 to #5 on Tripadvisor in under two months</h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#55536E]">A four-position climb into Udaipur’s Top 5 restaurants, alongside Fielmente’s Tripadvisor sponsored advertising, dedicated reservation website and Eazotel guest engagement.</p>
              <div className="mt-8 flex flex-wrap gap-3">{["Tripadvisor Advertising","Landing Page","Eazotel"].map(t=><span key={t} className="rounded-full border border-[#E4E3EC] bg-[#f8f8fb] px-4 py-2 text-sm font-medium text-primary2">{t}</span>)}</div>
            </div>
          </Container>
        </section>
      ) : (
        <div className="w-full mx-auto relative lg:aspect-[4/1.8] md:aspect-4/2 aspect-4/3.5">
          <Image src={data?.hotelImg || data.img} alt={data.hotelImgAlt ?? data.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[#111609]/30 flex items-center justify-center"><Container className="md:space-y-16 space-y-5"><Link href="/case-study/" className="text-sm text-white/80">Case studies</Link><h1 className="lg:text-[2.5rem]/[3.5rem] lg:max-w-2xl text-white font-semibold text-[1.5rem]/[2.2rem]">{data?.title}</h1>{data.description && <p className="max-w-2xl text-white/90 text-base md:text-lg">{data.description}</p>}</Container></div>
        </div>
      )}

      {hasKpis && (
        <SectionWithContainer sectionClassName="">
          <h2 id={data.slug === "naad-wellness" ? "naad-results" : data.slug === "villa-antilla-black-friday-2026" ? "villa-results" : data.slug === "pearl-courtyard-varanasi-google-business-profile-calls" ? "pearl-results" : undefined} className="mb-5 scroll-mt-28 text-[1.75rem]/[2.5rem] text-primary2 font-semibold">Results at a glance</h2>
          <CaseStudyKpis kpis={kpis} metrics={data.metrics} />
          {data.metricsNote && (
            <p className="mt-4 text-sm/relaxed text-[#55536E]">{data.metricsNote}</p>
          )}
          {data.monthly && data.monthly.length > 0 && (
            <div className="mt-8">
              <CaseStudyChart
                title={`${data.title.replace(/^.*?:\s*/, "")}: enquiries per month`}
                data={data.monthly}
                highlightFrom={data.monthlyHighlightFrom}
                note={data.monthlyNote}
              />
            </div>
          )}
        </SectionWithContainer>
      )}

      {data.slug === "naad-wellness" && <NaadWellnessStory />}

      {data.slug === "pearl-courtyard-varanasi-google-business-profile-calls" && (
        <SectionWithContainer sectionClassName="">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-ink">Reservation-desk evidence · November 2026</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">More than enquiries: the conversions and room nights behind the reports</h2>
              <p className="mt-4 text-base leading-8 text-[#55536E]">Pearl Courtyard's own team shared two room-night query snapshots and dated Google and WhatsApp reservation reports. The figures below preserve the units and dates used in those messages instead of combining all contacts into a single inflated result.</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {[
                { label: "Reservation team snapshot A", enquiries: "58", converted: "26", rate: "45%" },
                { label: "Reservation team snapshot B", enquiries: "51", converted: "15", rate: "29%" },
              ].map((report) => (
                <div key={report.label} className="rounded-2xl border border-[#e6e3ed] bg-[#faf9fc] p-6 md:p-8">
                  <h3 className="text-base font-semibold text-primary2">{report.label}</h3>
                  <p className="mt-1 text-xs text-[#686278]">Reporting period not supplied · room-night queries, not Google calls</p>
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    <div><p className="text-3xl font-bold text-primary2">{report.enquiries}</p><p className="mt-2 text-xs leading-5 text-[#686278]">Room-night queries</p></div>
                    <div><p className="text-3xl font-bold text-primary2">{report.converted}</p><p className="mt-2 text-xs leading-5 text-[#686278]">Converted room-night queries</p></div>
                    <div><p className="text-3xl font-bold text-orange-primary">{report.rate}</p><p className="mt-2 text-xs leading-5 text-[#686278]">Reported conversion ratio</p></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#e6e3ed] bg-white">
              <div className="border-b border-[#e6e3ed] px-6 py-6 md:px-8">
                <h3 className="text-2xl font-semibold text-primary2">Dated calls, converted enquiries and revenue</h3>
                <p className="mt-2 text-sm leading-7 text-[#55536E]">Source: reservation-team WhatsApp updates. “Converted” and revenue are hotel-reported; figures are not matched to Google Ads billing or independently audited booking ledgers.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[690px] text-left text-sm">
                  <thead className="bg-[#f5f3fa] text-primary2">
                    <tr>{["Date", "Source", "Calls / enquiries", "Converted", "Room nights", "Reported revenue"].map(h => <th key={h} scope="col" className="px-5 py-4 font-bold">{h}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-[#e6e3ed] text-[#45405f]">
                    <tr><th scope="row" className="px-5 py-5 font-semibold">20 Nov 2026</th><td className="px-5 py-5">Google calls</td><td className="px-5 py-5">13</td><td className="px-5 py-5 font-semibold">3</td><td className="px-5 py-5">11</td><td className="px-5 py-5 font-semibold">₹1,39,000</td></tr>
                    <tr><th scope="row" className="px-5 py-5 font-semibold">22 Nov 2026</th><td className="px-5 py-5">Google calls</td><td className="px-5 py-5">21</td><td className="px-5 py-5 font-semibold">6</td><td className="px-5 py-5">11</td><td className="px-5 py-5 font-semibold">₹1,19,100</td></tr>
                    <tr><th scope="row" className="px-5 py-5 font-semibold">22 Nov 2026</th><td className="px-5 py-5">WhatsApp enquiries</td><td className="px-5 py-5">3</td><td className="px-5 py-5 font-semibold">3</td><td className="px-5 py-5">16</td><td className="px-5 py-5 font-semibold">₹1,76,000</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="border-t border-[#e6e3ed] bg-[#faf9fc] px-6 py-5 text-sm leading-7 text-[#45405f] md:px-8"><strong className="text-primary2">Google only, across the two specifically dated reports:</strong> 34 calls, 9 marked converted, 22 room nights and ₹2,58,100 hotel-reported revenue. This sum covers 20 and 22 November, not every day in between. WhatsApp results remain a separate channel.</div>
            </div>

            <div className="mt-6 rounded-2xl border-l-4 border-orange-primary bg-[#f8f7fb] p-6 text-sm leading-7 text-[#45405f]">
              <p className="text-lg font-bold text-primary2">The hotel's 50-calls-per-day goal</p>
              <p className="mt-2">The hotel asked Fielmente to achieve 50 calls per day, and the team reports reaching that objective. The supplied images document 51 and 58 <strong>room-night queries</strong>, not 51 and 58 verified calls. The dated Google-only reports show 13 calls on 20 November and 21 on 22 November. A day-specific call log is needed to confirm a 50-Google-call day; no such day is established by these screenshots.</p>
            </div>
          </div>
        </SectionWithContainer>
      )}

      {data.slug === "syah-udaipur-tripadvisor-ads" && (
        <SectionWithContainer sectionClassName="">
          <section className="mx-auto max-w-6xl space-y-7" aria-labelledby="syah-ranking">
            <div className="max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-ink">Tripadvisor ranking evidence · 30 November 2026</p>
              <h2 id="syah-ranking" className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">From #9 to #5 of 961 restaurants in Udaipur</h2>
              <p className="mt-4 text-base leading-8 text-[#55536E]">In under two months, Syah moved up four positions during our engagement. Its listing shows a 5.0 rating across 327 reviews, placing it in the top 1% by restaurant rank.</p>
            </div>
            <div className="grid items-center gap-4 rounded-2xl border border-[#E4E3EC] bg-[#f8f8fb] p-6 text-center sm:grid-cols-3 md:p-8">
              <div><p className="text-xs font-semibold uppercase tracking-wider text-[#55536E]">Starting rank</p><p className="mt-2 text-5xl font-bold text-primary2">#9</p><p className="mt-2 text-sm text-[#55536E]">October 2026 · team-reported</p></div>
              <div><p className="text-3xl font-bold text-[#257a59]">↑ 4 positions</p><p className="mt-2 text-sm text-[#55536E]">Under two months</p></div>
              <div><p className="text-xs font-semibold uppercase tracking-wider text-[#55536E]">Current rank</p><p className="mt-2 text-5xl font-bold text-[#257a59]">#5</p><p className="mt-2 text-sm text-[#55536E]">30 November 2026 · listing screenshot</p></div>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-[#E4E3EC] bg-white shadow-sm">
              <a href="/images/blog/syah-udaipur-tripadvisor-ranking-30-nov-2026.png" target="_blank" rel="noopener noreferrer" aria-label="Open original Tripadvisor ranking screenshot at full resolution">
                <Image src="/images/blog/syah-udaipur-tripadvisor-ranking-30-nov-2026.png" alt="Original Tripadvisor screenshot showing Syah Udaipur ranked number 5 of 961 restaurants, with a 5.0 rating from 327 reviews and a separate sponsored ad above the listing" width={2048} height={1505} sizes="(max-width: 768px) 100vw, 1100px" className="block h-auto w-full object-contain" />
              </a>
              <figcaption className="border-t border-[#E4E3EC] px-5 py-4 text-sm leading-6 text-[#55536E]">Original campaign-team screenshot, 30 November 2026. The listing rank is visible below the restaurant name; the banner marked “Ad” is separate paid visibility. Click to view the full screenshot.</figcaption>
            </figure>
            <p className="text-sm leading-7 text-[#55536E]">The starting rank of #9 is reported by the team. This screenshot verifies the #5 listing rank, not a causal link between paid advertising and organic rank.</p>
          </section>
        </SectionWithContainer>
      )}

      {data.slug === "syah-udaipur-tripadvisor-ads" && (
        <SectionWithContainer sectionClassName="">
          <article className="mx-auto max-w-6xl space-y-16">
            <header className="mx-auto max-w-4xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-ink">The complete guest journey</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-primary2 md:text-5xl">How a traveller discovers Syah Udaipur — and takes the next step toward a table</h2>
              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#55536E]">From Tripadvisor sponsored visibility to the restaurant's own digital experience, Fielmente and Eazotel connect discovery, consideration and direct guest enquiries.</p>
            </header>
            <div className="grid gap-7 rounded-2xl border border-[#E4E3EC] bg-white p-7 md:grid-cols-2 md:p-10">
              <div className="flex flex-col justify-center">
                <span className="text-sm font-bold text-orange-ink">01 / DISCOVER</span>
                <h3 className="mt-4 text-3xl font-semibold text-primary2">Visibility while diners choose where to eat</h3>
                <p className="mt-5 text-lg leading-8 text-[#55536E]">Tripadvisor sponsored placements help Syah reach travellers researching Udaipur restaurants. The campaign drives discovery; it does not imply an organic number-one ranking.</p>
              </div>
              <div className="flex items-center">
                <div className="w-full rounded-2xl border border-[#E4E3EC] bg-[#f8f8fb] p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-orange-ink">Campaign journey infographic</p>
                  <div className="mt-6 space-y-3">{[{n:"01",t:"Tripadvisor sponsored placement"},{n:"02",t:"Visitor clicks to Syah website"},{n:"03",t:"Guest explores dining experience"},{n:"04",t:"Direct reservation enquiry"}].map(x=><div key={x.n} className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm"><span className="text-lg font-bold text-orange-primary">{x.n}</span><span className="font-semibold text-primary2">{x.t}</span></div>)}</div>
                  <p className="mt-5 text-xs text-[#55536E]">Illustrative guest journey; not confirmed booking attribution.</p>
                </div>
              </div>
            </div>
            <div className="space-y-7">
              <div className="max-w-3xl"><span className="text-sm font-bold tracking-[0.2em] text-orange-ink">02 / EXPERIENCE</span><h3 className="mt-3 text-3xl font-semibold text-primary2 md:text-4xl">A branded landing page, not another crowded listing</h3><p className="mt-4 text-lg leading-8 text-[#55536E]">Once guests arrive at the reservation website, Syah can tell its own story with culinary imagery, tasting-menu details and clear reservation calls to action.</p></div>
              <div className="overflow-hidden rounded-3xl border border-[#E4E3EC] bg-[#f6f2eb] p-4 md:p-8"><div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#dcd6cb] bg-white shadow-xl"><div className="flex items-center gap-2 border-b bg-[#fafafa] px-4 py-3"><span className="h-3 w-3 rounded-full bg-[#edb6ac]"/><span className="h-3 w-3 rounded-full bg-[#f3dc9c]"/><span className="h-3 w-3 rounded-full bg-[#b8d8b9]"/><span className="ml-3 truncate text-xs text-[#777]">reserve.syahudaipur.com</span></div><div className="relative"><Image src="/our-work/sites/reserve-syahudaipur-com.webp" alt="Full Syah Udaipur reservation website screenshot" width={1440} height={2400} sizes="(max-width: 1024px) 100vw, 850px" className="block h-auto w-full object-contain"/></div></div></div>
            </div>
            <div className="rounded-2xl bg-primary2 p-8 text-white md:p-12">
              <span className="text-sm font-semibold uppercase tracking-[0.22em] text-white/80">03 / CONNECT AND ENQUIRE</span>
              <h3 className="mt-4 max-w-3xl text-3xl font-semibold md:text-4xl">From interest to a direct guest conversation</h3>
              <div className="mt-9 grid gap-4 md:grid-cols-3">
                {[{n:"01",title:"Eazotel chatbot",body:"Guests can start an on-site conversation and share their enquiry."},{n:"02",title:"Reservation form",body:"Guests choose date, party size, arrival time and menu preference."},{n:"03",title:"Restaurant follow-up",body:"The team can confirm availability and continue the conversation via WhatsApp."}].map(item=><div key={item.n} className="rounded-2xl border border-white/20 bg-white/10 p-6"><span className="text-sm font-semibold text-white/80">{item.n}</span><h4 className="mt-5 text-xl font-semibold">{item.title}</h4><p className="mt-3 text-sm leading-7 text-white/80">{item.body}</p></div>)}
              </div>
              <p className="mt-6 text-sm text-white/70">A reservation request is not a confirmed booking; confirmation remains with the restaurant.</p>
            </div>
            <div className="space-y-7">
              <div className="max-w-3xl"><span className="text-sm font-bold tracking-[0.2em] text-orange-ink">04 / MEASURE</span><h3 className="mt-3 text-3xl font-semibold text-primary2 md:text-4xl">What the Tripadvisor dashboard actually shows</h3><p className="mt-4 text-lg leading-8 text-[#55536E]">These historical figures come from the initial October 2026 campaign screenshot supplied by the team. They demonstrate paid visibility and clicks, not verified bookings or revenue.</p></div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[{label:"Booked impressions",value:"42,252"},{label:"Delivered impressions",value:"4,567"},{label:"Ad clicks",value:"31"},{label:"Click-through rate",value:"0.68%"}].map(m=><div key={m.label} className="rounded-2xl border border-[#E4E3EC] bg-[#f8f8fb] p-7"><p className="text-4xl font-bold text-primary2">{m.value}</p><p className="mt-3 text-sm text-[#55536E]">{m.label}</p></div>)}</div>
              <div className="rounded-2xl border border-[#E4E3EC] p-6"><div className="mb-3 flex justify-between gap-3 text-sm font-medium text-primary2"><span>Impression delivery</span><span>4,567 of 42,252</span></div><div className="h-4 overflow-hidden rounded-full bg-[#e8e2d6]"><div className="h-full rounded-full bg-[#257a59]" style={{width:"10.81%"}}/></div><p className="mt-3 text-sm text-[#55536E]">10.8% of booked impressions delivered at the time of the screenshot. Delivery status: Awaiting Data.</p></div>
            </div>
          </article>
        </SectionWithContainer>
      )}

      <SectionWithContainer sectionClassName="">
        <div className="flex flex-col gap-10 w-full max-w-4xl">
          {data?.data?.map((item, index) => (
            <section className="flex flex-col gap-4" key={index}>
              <h2 className="text-[1.75rem]/[2.5rem] text-orange-primary">
                {item.title}
              </h2>
              {item?.description?.map((subItem, subIndex) => (
                <p className="text-[1.25rem]/[1.75rem]" key={subIndex}>
                  <span dangerouslySetInnerHTML={{ __html: subItem }} />
                </p>
              ))}
              {item?.lists && (
                <ul className="flex flex-col gap-2">
                  {item?.lists?.map((subItem, subIndex) => (
                    <li
                      className="text-[1.125rem]/[1.6rem]"
                      key={subIndex}
                      dangerouslySetInnerHTML={{ __html: subItem }}
                    />
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </SectionWithContainer>

      {others.length > 0 && (
        <SectionWithContainer sectionClassName="">
          <h2 className="mb-5 text-[1.75rem]/[2.5rem] text-primary2 font-semibold">More case studies</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {others.map((c) => (
              <li key={c.slug}>
                <Link href={`/case-study/${c.slug}/`} className="flex h-full flex-col gap-2 rounded-2xl border border-[#E4E3EC] p-5 hover:border-primary2/40 transition-colors">
                  <span className="font-bold text-primary2">{c.title}</span>
                  <span className="text-sm/relaxed text-[#55536E]">{c.metaData?.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </SectionWithContainer>
      )}

      <CtaSection
        eyebrow={data.cta?.eyebrow}
        title={data.cta?.title ?? "Want results like these for your property?"}
        description={
          data.cta?.description ??
          "Talk to Fielmente about Google Ads, SEO and direct bookings for your hotel, resort or restaurant."
        }
        cta={{ label: data.cta?.label ?? "Get a Free Consultation", href: "" }}
      />
    </main>
  );
}
