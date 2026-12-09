"use client";
// Client component: the page data then carries only this section's content, not a second copy of its
// markup (Next.js inlines that data in the HTML, which made the home page HTML very large).
import { BannerPropsType } from "@/@types/@types";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import Form from "../forms/Form";
import { SectionWithContainer } from "../sectionComponants";
import AnimatedWord from "./ui/AnimatedWord";

const BANNER_ALT = "Hotel courtyard with a pool at night, lit by wall lanterns";

// Hero: headline on the left, the enquiry form as a vertical card on the right (stacked on phones).
// The section grows with its content instead of a fixed aspect ratio, so the form can never be cut off
// or covered at any screen width. The photo is a full-bleed background (opaque crop, no cut-out shape).
const Banner: React.FC<BannerPropsType> = ({ title, description }) => {
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ src: "/home/hero-desktop.webp", alt: BANNER_ALT, fill: true, sizes: "100vw", priority: true });
  const { props: mobileImg } = getImageProps({ src: "/home/bnr-sm.webp", alt: BANNER_ALT, fill: true, sizes: "100vw", priority: true });

  return (
    <SectionWithContainer defaultPadding={false} sectionClassName="py-7" containerClassName="">
      <div className="relative isolate overflow-hidden w-full rounded-[28px] bg-[#16110c]">
        {/* One <picture>: phones get the tall crop, larger screens the wide one. */}
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopSrcSet} sizes="100vw" />
          {/* eslint-disable-next-line @next/next/no-img-element -- art direction needs a plain <img> inside <picture> (Next.js docs pattern) */}
          <img {...mobileImg} alt={BANNER_ALT} className="-z-10 object-cover object-center" />
        </picture>
        {/* Darker on the text side so white type stays readable over the lit walls. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/55 to-black/75 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/55 lg:to-black/30"
        />

        <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,400px)] items-center gap-8 lg:gap-12 px-5 py-8 sm:px-8 md:px-10 lg:px-14 lg:py-16">
          <div className="flex flex-col gap-4 lg:gap-6 text-white text-center lg:text-left">
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full glassy-card">
                <Image src="/home/Frame-3.png" alt="Hotels and resorts that work with Fielmente" width={40} height={20} />
                <span className="text-[11px]">{title}</span>
              </span>
              <a
                href="https://www.google.com/partners/agency?id=7707754365"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-white/40 bg-black/25 px-3.5 py-1.5 text-[11px] font-semibold hover:bg-white/15"
              >
                Fielmente · Part of Eazotel, a Google Partner
              </a>
            </div>

            <h1 className="text-[1.6rem]/tight sm:text-3xl/tight lg:text-[2.6rem]/[1.15] font-semibold text-balance">
              Fielmente - India’s Leading{" "}
              <Link className="inter-link" href="/">
                <span className="whitespace-nowrap">
                  <AnimatedWord /> Marketing
                </span>{" "}
                <i>Agency</i>
              </Link>
              <span className="mt-2 block text-[0.6em] font-medium leading-snug text-white/90">
                Hospitality Digital Marketing &amp; Direct Booking Growth
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-white/85 max-w-xl mx-auto lg:mx-0">
              {description}
            </p>
          </div>

          <div className="w-full max-w-md mx-auto lg:max-w-none">
            <Form />
          </div>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default Banner;
