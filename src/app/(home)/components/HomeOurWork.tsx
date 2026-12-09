import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { SectionWithContainer } from "@/components/sectionComponants";
import { ADS_RESULTS, ADS_TOTALS } from "../../our-work/ads";

// Home page "Our work": real results instead of generic promises. Every figure comes from the published
// case studies and /our-work/ (ads.ts), which take them from each client's own ad accounts.

const FEATURED = {
  client: "Hotel & Thalasso Villa Antilla",
  location: "Orio, Spain",
  headline: "4.6× reported return on ad spend over Black Friday 2026",
  text: "Google Performance Max and Meta campaigns in Spanish and French, with purchase tracking fixed before launch.",
  metrics: [
    { value: "€5,805", label: "ad-attributed sales on €1,273 media spend" },
    { value: "+51%", label: "online shop sales, year on year" },
    { value: "8.8×", label: "return on Spain's Google Performance Max" },
  ],
  img: "/images/case-study/villa-antilla/hotel-beach.jpg",
  alt: "Hotel & Thalasso Villa Antilla, a white curved building, seen across the beach at Orio, Spain",
  href: "/case-study/villa-antilla-black-friday-2026/",
};

// Three Google Ads studies from ads.ts, shown with a screenshot of the client's site.
const PICKS: { slug: string; img: string; alt: string }[] = [
  { slug: "naturoville-google-ads", img: "/our-work/sites/naturovillewellnessresort-com.webp", alt: "Naturoville Wellness Resort website" },
  { slug: "the-rudraksh-google-ads", img: "/our-work/sites/therudrakshretreat-com.webp", alt: "The Rudraksh retreat website" },
  { slug: "naad-wellness-google-ads", img: "/our-work/sites/naadwellness-in.webp", alt: "NAAD Wellness website" },
];

const fmt = (n: number) => n.toLocaleString("en-IN");

const lightLink =
  "inline-flex items-center gap-1.5 font-semibold text-white underline decoration-tertiary decoration-2 underline-offset-4 hover:text-tertiary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function HomeOurWork() {
  const studies = PICKS.map((p) => ({ ...p, r: ADS_RESULTS.find((x) => x.slug === p.slug) })).filter(
    (s): s is typeof s & { r: NonNullable<typeof s.r> } => Boolean(s.r),
  );
  const totals = ADS_TOTALS.stats.filter((s) => !s.value.startsWith("₹")).slice(0, 2);

  return (
    <SectionWithContainer sectionId="our-work" containerClassName="">
      <div className="rounded-[28px] bg-primary2 px-5 py-12 text-white sm:px-8 md:px-12 md:py-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-[20ch] text-3xl font-semibold leading-tight md:text-[2.6rem]/[1.15]">
              Our work, measured in bookings and enquiries
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-7 text-white/80">
              Results from our clients&apos; own ad accounts, {ADS_TOTALS.period}.
            </p>
          </div>
          <dl className="grid shrink-0 grid-cols-2 gap-6 sm:gap-10">
            {totals.map((t) => (
              <div key={t.label} className="flex max-w-[15rem] flex-col gap-1">
                <dt className="order-2 text-sm leading-6 text-white/70">{t.label}</dt>
                <dd className="order-1 text-3xl font-semibold">{t.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <article className="mt-10 grid overflow-hidden rounded-[22px] bg-white/[0.06] ring-1 ring-white/10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[400px]">
            <Image src={FEATURED.img} alt={FEATURED.alt} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col p-6 sm:p-9 lg:p-11">
            <p className="text-sm font-semibold text-tertiary">
              {FEATURED.client}, {FEATURED.location}
            </p>
            <h3 className="mt-3 max-w-[24ch] text-2xl font-semibold leading-tight sm:text-[1.9rem]">{FEATURED.headline}</h3>
            <p className="mt-4 max-w-[54ch] text-[15px] leading-7 text-white/80">{FEATURED.text}</p>
            <dl className="mt-8 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
              {FEATURED.metrics.map((m) => (
                <div key={m.label} className="flex flex-col gap-1">
                  <dt className="order-2 text-sm leading-6 text-white/70">{m.label}</dt>
                  <dd className="order-1 text-3xl font-semibold">{m.value}</dd>
                </div>
              ))}
            </dl>
            <Link href={FEATURED.href} className={`${lightLink} mt-8 self-start`}>
              Read the Villa Antilla case study <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </article>

        <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {studies.map(({ r, img, alt }) => {
            const cpe = r.metrics.find((m) => m.label === "Cost per enquiry");
            return (
              <li key={r.slug} className="flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-white/10">
                  <Image src={img} alt={alt} fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover object-top" />
                </div>
                <p className="mt-5 text-sm text-white/70">
                  {r.client}, {r.location}
                </p>
                <h3 className="mt-1.5 text-xl font-semibold leading-snug">{r.headline}</h3>
                <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-white/15 pt-4">
                  {r.enquiries && (
                    <div className="flex flex-col gap-0.5">
                      <dt className="order-2 text-sm text-white/70">enquiries a month</dt>
                      <dd className="order-1 text-2xl font-semibold">
                        {fmt(r.enquiries[0])} → {fmt(r.enquiries[1])}
                      </dd>
                    </div>
                  )}
                  {cpe?.change && (
                    <div className="flex flex-col gap-0.5">
                      <dt className="order-2 text-sm text-white/70">cost per enquiry</dt>
                      <dd className="order-1 text-2xl font-semibold">{cpe.change}</dd>
                    </div>
                  )}
                </dl>
                <Link href={`/case-study/${r.slug}/`} className={`${lightLink} mt-5 self-start`}>
                  Read the {r.client.split(",")[0]} case study <FiArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-white/15 pt-8">
          <Link
            href="/our-work/"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-primary2 transition-colors hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            See all our work <FiArrowUpRight aria-hidden="true" />
          </Link>
          <p className="text-sm text-white/60">Websites, Google Ads, social media, photography and more.</p>
        </div>
      </div>
    </SectionWithContainer>
  );
}
