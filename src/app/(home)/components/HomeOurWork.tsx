import { SectionWithContainer } from "@/components";
import LinkButton from "@/components/buttons/LinkButton";
import SectionHeading from "@/components/typography/SectionHeadingDesc";
import Image from "next/image";
import Link from "next/link";

// Home page "Our work": same size and layout as the block it replaced (OtaCostsWithFielmente: pill title,
// two-line heading, three side-by-side cards, one button), with real results instead of generic promises.
// Figures come from the published case studies and /our-work/ (app/our-work/ads.ts).

const CASES = [
  {
    client: "Villa Antilla, Spain",
    result: "4.6× reported return on ad spend",
    detail: "€5,805 ad-attributed sales on €1,273 over Black Friday 2026",
    src: "/images/case-study/villa-antilla/hotel-beach.jpg",
    alt: "Hotel & Thalasso Villa Antilla seen across the beach at Orio, Spain",
    href: "/case-study/villa-antilla-black-friday-2026/",
  },
  {
    client: "Naturoville Wellness Resort",
    result: "9.5× more enquiries",
    detail: "149 → 1,416 a month on almost the same budget, cost per enquiry −89%",
    src: "/our-work/sites/naturovillewellnessresort-com.webp",
    alt: "Naturoville Wellness Resort website",
    href: "/case-study/naturoville-google-ads/",
  },
  {
    client: "The Rudraksh, Uttarakhand",
    result: "From 4 to 447 enquiries a month",
    detail: "Cost per enquiry down from ₹1,570 to ₹41 (−97%)",
    src: "/our-work/sites/therudrakshretreat-com.webp",
    alt: "The Rudraksh retreat website",
    href: "/case-study/the-rudraksh-google-ads/",
  },
];

export default function HomeOurWork() {
  return (
    <SectionWithContainer sectionId="our-work" sectionClassName="bg-black" containerClassName="space-y-16">
      <SectionHeading
        title="Our Work: Real Results for Hotels & Resorts"
        subTitle="Results from our clients' own ad accounts,<br/> <b>not promises</b>"
        textCenter
        titleClassName="bg-[#2C2C2C] w-fit mx-auto py-2.5 px-5 rounded-full"
        titleColor="white"
        subTitleColor="white"
        icon={false}
        wrapperClassName="gap-3"
        asText
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CASES.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group grid grid-cols-[1fr_2.4fr] items-center gap-6 overflow-hidden rounded-2xl border border-[#414141] bg-black transition-colors hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <div className="relative aspect-[4/5] w-full">
              <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 140px, 30vw" className="object-cover" />
            </div>
            <div className="space-y-1 py-4 pr-4.5">
              <p className="text-sm text-[#C6C9CE]">{c.client}</p>
              <p className="md:text-[1.375rem] font-bold leading-snug text-white">{c.result}</p>
              <p className="text-[#C6C9CE] max-sm:text-sm">{c.detail}</p>
              <p className="pt-1 text-sm font-semibold text-tertiary group-hover:underline">Read the case study</p>
            </div>
          </Link>
        ))}
      </div>
      <LinkButton href="/our-work/" label="See All Our Work" className="w-fit text-black bg-white mx-auto rounded-full" />
    </SectionWithContainer>
  );
}
