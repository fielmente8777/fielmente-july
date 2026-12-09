"use client";
import { useAppContext } from "@/contextApi/AppContext";
import { CallIcon, OutlineDrpopdown } from "@/utils/icons";
import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { Container } from "../sectionComponants";
import { navLinks } from "./navLinks";
import { contacts } from "../../../contact";
import { IndustriesPanel, ProductsPanel } from "./MegaMenu";
import type { SiteMenu } from "./menuData";
import { TRIAL_URL } from "@/lib/products";
const Header = ({ menu }: { menu?: SiteMenu }) => {
  const { setIsOpenPopupForm, setIsMobileNavOpen } = useAppContext();

  const pathName = usePathname();

  // Pages whose dark hero sits under a transparent header. Case studies are matched by prefix: importing
  // the case study data here to list their URLs put every case study's full text in the JavaScript of
  // every page (~40 kB compressed).
  const paths = [
    "/about-fielmente-best-hospitality-marketing-agency/",
    "/services/",
    "/contact-us/",
    "/testimonials/",
    "/our-work/",
    ...(pathName.startsWith("/case-study/") ? [pathName] : []),
    "/our-clients/",
    "/our-partners/",
    "/testimonial/",
    "/hospitality-marketing-services/social-media-marketing-agency/",
    "/hospitality-marketing-services/seo-agency/",
    "/hospitality-marketing-services/google-ads-agency/",
    "/search-engine-optimization/",
    "/hospitality-marketing-services/social-media-marketing-agency/",
    "/social-media-marketing/",
    "/search-engine-marketing/",
    "/blogs/",
  ];
  const [isScrolled, setIsScrolled] = useState(false);
  // Blog posts are the only pages on the top-level /[slug]/ route. Reading the route's own param
  // replaces a list of every blog slug that was sent with every page (~10 kB).
  const params = useParams();
  const isBlogDetail = typeof params?.slug === "string" && pathName === `/${params.slug}/`;
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50); // threshold
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openPopupForm = () => setIsOpenPopupForm(true);

  const handleNave = (href: string) => {
    if (href) {
      window.open(href, "_blank");
    }
  };

  return (
    <div
      className={`fixed flex inset-x-0 items-center justify-center top-0 z-50  transition-all ease-in-out duration-300  ${
        isBlogDetail || paths.includes(pathName)
          ? isScrolled
            ? "bg-white/90 backdrop-blur-sm"
            : "bg-transparent"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <header className="max_screen w-full">
        <Container>
          <nav className="relative flex items-center justify-between py-3">
            <div className="">
              <Link
                href={"/"}
                className="flex relative md:w-36 w-25 aspect-[220/97]"
              >
                <Image
                  src={
                    isBlogDetail || paths.includes(pathName)
                      ? isScrolled
                        ? "/Logo.png"
                        : "/logo2.webp"
                      : "/Logo.png"
                  }
                  alt="Fielmente logo"
                  fill
                  sizes="(max-width: 767px) 100px, 144px"
                />
              </Link>
            </div>
            <ul className="xl:flex hidden item-center gap-10">
              {navLinks.map((link, index) => {
                const textColor = isBlogDetail || paths.includes(pathName) ? (isScrolled ? "text-dark" : "text-white") : "text-dark";
                if (link.mega && menu) {
                  // Mega menu: the panel spans the header width (positioned against <nav>, so this <li> is not relative).
                  return (
                    <li key={index} className="nav group/mega">
                      <Link
                        href={link.href}
                        aria-haspopup="true"
                        className={`relative text-nowrap py-2 font-semibold capitalize flex items-center gap-1 ${textColor}`}
                      >
                        {link.label}
                        <span className="span-border"></span>
                        <span className="icon duration-300 transition-all ease-in-out">
                          <OutlineDrpopdown />
                        </span>
                      </Link>
                      <div className="invisible absolute inset-x-0 top-full z-[99999] translate-y-1 opacity-0 transition-[opacity,transform,visibility] delay-100 duration-150 group-hover/mega:visible group-hover/mega:translate-y-0 group-hover/mega:opacity-100 group-hover/mega:delay-0 group-focus-within/mega:visible group-focus-within/mega:translate-y-0 group-focus-within/mega:opacity-100">
                        {/* Hover bridge over the gap between the menu item and the panel */}
                        <span aria-hidden="true" className="absolute inset-x-0 -top-4 h-4" />
                        <div className="overflow-hidden rounded-2xl border border-[#ECEBF2] bg-white text-dark shadow-[0_18px_50px_rgba(17,13,60,0.16)]">
                          {link.mega === "industries" ? (
                            <IndustriesPanel sections={menu.industries} pathName={pathName} />
                          ) : (
                            <ProductsPanel groups={menu.products} pathName={pathName} />
                          )}
                        </div>
                      </div>
                    </li>
                  );
                }
                return (
                  <li key={index} className="relative nav">
                    {link.type === "button" ? (
                      <button
                        onClick={() => handleNave(link.href)}
                        className={`relative text-nowrap py-2 font-semibold capitalize flex items-center gap-1 ${isBlogDetail || paths.includes(pathName) ? (isScrolled ? "text-dark" : "text-white") : "text-dark"}`}
                      >
                        {link.label}
                        <span className="span-border"></span>
                        {/* {link.subLinks && (
                          <span className="icon duration-300 transition-all ease-in-out">
                            <OutlineDrpopdown />
                          </span>
                        )} */}
                      </button>
                    ) : (
                      <Link
                        href={link.href ? link.href : "#"}
                        className={`relative text-nowrap py-2 font-semibold capitalize flex items-center gap-1 ${isBlogDetail || paths.includes(pathName) ? (isScrolled ? "text-dark" : "text-white") : "text-dark"}`}
                      >
                        {link.label}
                        <span className="span-border"></span>
                        {link.subLinks && (
                          <span className="icon duration-300 transition-all ease-in-out">
                            <OutlineDrpopdown />
                          </span>
                        )}
                      </Link>
                    )}
                    {link.subLinks && (
                      <span className="nav-1">
                        {link.subLinks.map((subLink, index) => {
                          return (
                            <Fragment key={index + 1}>
                              <span className="relative group nav-2">
                                <Link
                                  href={subLink.href ? subLink.href : "#"}
                                  className={`w-full text-nowrap py-2 px-4 flex items-center gap-1 group capitalize text-dark ${pathName === subLink.href ? "bg-primary text-white!" : ""}`}
                                >
                                  {subLink.label}
                                  {subLink.subLinks && (
                                    <span className="group-hover:rotate-90 -rotate-90 duration-300 transition-all ease-in-out">
                                      <OutlineDrpopdown />
                                    </span>
                                  )}
                                </Link>
                                {subLink.subLinks && (
                                  <span className="nav-link">
                                    {subLink.subLinks?.map(
                                      (nestedSubLink, nestedIndex) => {
                                        return (
                                          <span
                                            className=""
                                            key={nestedIndex + 2}
                                          >
                                            <Link
                                              href={
                                                nestedSubLink.href
                                                  ? nestedSubLink.href
                                                  : "#"
                                              }
                                              className={`w-full text-nowrap py-2 px-4 flex items-center text-light gap-1 group capitalize hover:bg-gray-200 ${pathName === nestedSubLink.href ? "bg-primary !text-white" : ""}`}
                                            >
                                              {nestedSubLink.label}
                                            </Link>
                                          </span>
                                        );
                                      }
                                    )}
                                  </span>
                                )}
                              </span>
                            </Fragment>
                          );
                        })}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="xl:hidden flex items-center gap-4">
              <Link
                href={"tel:" + contacts.phone[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary"
              >
                <span className="sr-only">call icon</span>
                <CallIcon />
              </Link>
              <button
                className={` ${isBlogDetail || paths.includes(pathName) ? (isScrolled ? "text-[#6A7691]" : "text-white") : "text-[#6A7691]"}`}
                onClick={() => setIsMobileNavOpen(true)}
              >
                <span className="sr-only">Open main menu</span>
                <MenuIcon />
              </button>
            </div>

            {/* Free Eazotel account: WhatsApp and email marketing at no cost (Eazotel onboarding). */}
            <a
              href={TRIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-xl:hidden items-center text-base font-semibold justify-center gap-2 pl-6 pr-2 py-2 text-white bg-[#F26633] hover:bg-[#E2551F] shadow-[0_8px_24px_rgba(242,102,51,0.35)] rounded-full duration-300 ease-in-out active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F26633]"
            >
              Get WhatsApp &amp; Email Marketing Free
              <span className="w-8 aspect-square flex items-center justify-center bg-white rounded-full text-[#F26633]">
                <ICon />
              </span>
            </a>
          </nav>
        </Container>
      </header>
    </div>
  );
};

export default Header;

export const MenuIcon = () => (
  <svg
    width="40"
    height="18"
    viewBox="0 0 16 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.6875 10.3299C0.492708 10.3299 0.329465 10.264 0.197771 10.1321C0.0659237 10.0005 0 9.83713 0 9.64219C0 9.4474 0.0659237 9.28415 0.197771 9.15246C0.329465 9.02092 0.492708 8.95515 0.6875 8.95515H14.8958C15.0906 8.95515 15.2539 9.02099 15.3856 9.15269C15.5174 9.28454 15.5833 9.44793 15.5833 9.64287C15.5833 9.83767 15.5174 10.0009 15.3856 10.1326C15.2539 10.2641 15.0906 10.3299 14.8958 10.3299H0.6875ZM0.6875 5.85246C0.492708 5.85246 0.329465 5.78653 0.197771 5.65469C0.0659237 5.52284 0 5.35952 0 5.16473C0 4.96978 0.0659237 4.80654 0.197771 4.675C0.329465 4.54331 0.492708 4.47746 0.6875 4.47746H14.8958C15.0906 4.47746 15.2539 4.54338 15.3856 4.67523C15.5174 4.80708 15.5833 4.9704 15.5833 5.16519C15.5833 5.36013 15.5174 5.52338 15.3856 5.65492C15.2539 5.78661 15.0906 5.85246 14.8958 5.85246H0.6875ZM0.6875 1.37477C0.492708 1.37477 0.329465 1.30892 0.197771 1.17723C0.0659237 1.04538 0 0.881986 0 0.687041C0 0.49225 0.0659237 0.329007 0.197771 0.197312C0.329465 0.0657705 0.492708 0 0.6875 0H14.8958C15.0906 0 15.2539 0.0659237 15.3856 0.197771C15.5174 0.329465 15.5833 0.492785 15.5833 0.687729C15.5833 0.882521 15.5174 1.04576 15.3856 1.17746C15.2539 1.309 15.0906 1.37477 14.8958 1.37477H0.6875Z"
      fill="currentColor"
    />
  </svg>
);

export const ICon = () => (
  <svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.4535 6.50313L5.67624 14.2725C5.56083 14.3878 5.41583 14.4441 5.24124 14.4415C5.06652 14.4388 4.92145 14.3798 4.80603 14.2644C4.69076 14.149 4.63312 14.0053 4.63312 13.8333C4.63312 13.6614 4.69076 13.5177 4.80603 13.4023L12.5754 5.625H5.7452C5.56812 5.625 5.41965 5.56507 5.29978 5.44521C5.18006 5.32535 5.1202 5.17687 5.1202 4.99979C5.1202 4.82257 5.18006 4.67417 5.29978 4.55458C5.41965 4.43486 5.56812 4.375 5.7452 4.375H13.9502C14.1637 4.375 14.3426 4.44715 14.4869 4.59146C14.6313 4.7359 14.7035 4.91479 14.7035 5.12813V13.3333C14.7035 13.5104 14.6436 13.6588 14.5237 13.7785C14.4039 13.8984 14.2554 13.9583 14.0783 13.9583C13.9011 13.9583 13.7526 13.8984 13.6329 13.7785C13.5133 13.6588 13.4535 13.5104 13.4535 13.3333V6.50313Z"
      fill="currentColor"
    />
  </svg>
);
