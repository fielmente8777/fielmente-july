import { Container } from "@/components";
import type { ReactNode } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { SiGoogleplay } from "react-icons/si";

// The Eazotel app on Google Play (package com.eazotel.app).
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.eazotel.app";

// Five things a hotel can do from the app (all are screens in the Eazotel Android app), each drawn as a
// phone mockup with sample data. Every phone links to the Play Store.

function Phone({ caption, detail, children }: { caption: string; detail: string; children: ReactNode }) {
  return (
    <li className="w-[228px] shrink-0 snap-center sm:w-[240px]">
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${caption}: get the Eazotel app on Google Play, opens in a new tab`}
        className="group block rounded-[34px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <div className="rounded-[34px] border-[7px] border-[#2E3458] bg-[#0E1330] p-1.5 shadow-[0_30px_60px_-28px_rgba(0,0,0,.8)] transition-transform duration-300 group-hover:-translate-y-1.5">
          <div aria-hidden="true" className="relative h-[420px] overflow-hidden rounded-[26px] bg-[#F6F8FC] text-[#1E2747]">
            <div className="absolute left-1/2 top-1.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-[#0E1330]" />
            {children}
          </div>
        </div>
        <p className="mt-5 text-base font-semibold text-white">{caption}</p>
        <p className="mt-1 text-sm leading-6 text-white/65">{detail}</p>
      </a>
    </li>
  );
}

const Top = ({ title, sub }: { title: string; sub: string }) => (
  <div className="bg-[#1A275A] px-4 pb-4 pt-8 text-white">
    <p className="text-[15px] font-bold">{title}</p>
    <p className="text-[11px] text-white/70">{sub}</p>
  </div>
);

const Chip = ({ children, tone }: { children: ReactNode; tone: string }) => (
  <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${tone}`}>{children}</span>
);

function LeadsScreen() {
  const leads = [
    { n: "Ananya R.", s: "Google Ads", t: "bg-[#E8F0FE] text-[#1A56DB]", m: "2 rooms, 14–16 Feb", st: "New" },
    { n: "Rahul M.", s: "WhatsApp", t: "bg-[#E7F8EE] text-[#147A3D]", m: "Wedding, 120 guests", st: "Follow-up" },
    { n: "Sara K.", s: "Meta", t: "bg-[#EEF0FF] text-[#4B4FD6]", m: "Weekend package", st: "Contacted" },
    { n: "Vikram S.", s: "Website", t: "bg-[#FFF1E8] text-[#C2541B]", m: "Corporate offsite", st: "New" },
  ];
  return (
    <>
      <Top title="All leads" sub="Every source, one inbox" />
      <div className="flex gap-1.5 px-3 py-2.5">
        <Chip tone="bg-[#1A275A] text-white">All 128</Chip>
        <Chip tone="bg-white text-[#56607A]">Open 41</Chip>
        <Chip tone="bg-white text-[#56607A]">Follow-up 9</Chip>
      </div>
      <ul className="space-y-2 px-3">
        {leads.map((l) => (
          <li key={l.n} className="rounded-xl bg-white p-2.5 shadow-[0_6px_16px_-10px_rgba(20,34,88,.35)]">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-bold">{l.n}</p>
              <Chip tone={l.t}>{l.s}</Chip>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-[10px] text-[#6A7690]">{l.m}</p>
              <p className="text-[9px] font-semibold text-[#E2551F]">{l.st}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function WhatsAppScreen() {
  return (
    <>
      <div className="flex items-center gap-2 bg-[#075E54] px-3 pb-3 pt-8 text-white">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-[11px] font-bold">PS</span>
        <div>
          <p className="text-[13px] font-bold">Priya S.</p>
          <p className="text-[10px] text-white/75">Enquiry from your website</p>
        </div>
      </div>
      <div className="space-y-2 bg-[#ECE5DD] px-3 py-3 text-[11px] leading-snug" style={{ minHeight: 330 }}>
        <p className="max-w-[80%] rounded-lg rounded-tl-none bg-white p-2">Hi, is a pool villa free from 22 to 24 March for 2 adults?</p>
        <p className="ml-auto max-w-[80%] rounded-lg rounded-tr-none bg-[#DCF8C6] p-2">Hello Priya! Yes, it&apos;s available. ₹14,500 a night with breakfast.</p>
        <p className="ml-auto max-w-[80%] rounded-lg rounded-tr-none bg-[#DCF8C6] p-2">Shall I send the booking link?</p>
        <p className="max-w-[80%] rounded-lg rounded-tl-none bg-white p-2">Yes please 🙏</p>
        <div className="ml-auto w-[82%] rounded-lg bg-white p-2 shadow-sm">
          <p className="text-[10px] font-bold">Pool Villa · 2 nights</p>
          <p className="text-[10px] text-[#075E54]">Book direct →</p>
        </div>
      </div>
    </>
  );
}

function ReviewsScreen() {
  return (
    <>
      <Top title="Google reviews" sub="Reply from your phone" />
      <div className="mx-3 mt-3 flex items-center justify-between rounded-xl bg-white p-3 shadow-[0_6px_16px_-10px_rgba(20,34,88,.35)]">
        <div>
          <p className="text-[22px] font-bold leading-none">4.6</p>
          <p className="text-[10px] text-[#F2A900]">★★★★★</p>
        </div>
        <p className="text-right text-[10px] text-[#6A7690]">
          312 reviews
          <br />3 waiting for a reply
        </p>
      </div>
      <div className="mx-3 mt-2.5 rounded-xl bg-white p-3 shadow-[0_6px_16px_-10px_rgba(20,34,88,.35)]">
        <p className="text-[11px] font-bold">
          Meera J. <span className="text-[#F2A900]">★★★★★</span>
        </p>
        <p className="mt-1 text-[10px] leading-snug text-[#56607A]">Lovely stay, the staff made our anniversary special. Breakfast by the lake was the best part!</p>
        <div className="mt-2 rounded-lg bg-[#F1F4FB] p-2">
          <p className="text-[9px] font-semibold text-[#1A275A]">Your reply</p>
          <p className="text-[10px] text-[#56607A]">Thank you Meera! We&apos;re so glad…</p>
        </div>
      </div>
      <div className="mx-3 mt-2.5 rounded-xl bg-white p-3 shadow-[0_6px_16px_-10px_rgba(20,34,88,.35)]">
        <p className="text-[11px] font-bold">
          Arjun P. <span className="text-[#F2A900]">★★★★</span>
        </p>
        <p className="mt-1 text-[10px] leading-snug text-[#56607A]">Great rooms, check-in took a while.</p>
        <p className="mt-2 inline-block rounded-full bg-[#1A275A] px-2.5 py-1 text-[9px] font-semibold text-white">Reply</p>
      </div>
    </>
  );
}

function InsightsScreen() {
  const bars = [38, 52, 44, 61, 58, 72, 80];
  return (
    <>
      <Top title="Insights" sub="Google Ads, Meta and Analytics" />
      <div className="grid grid-cols-2 gap-2 px-3 pt-3">
        {[
          ["Enquiries", "1,284", "+18%"],
          ["Cost / enquiry", "₹176", "−12%"],
          ["Website users", "9,410", "+9%"],
          ["Calls from ads", "342", "+21%"],
        ].map(([k, v, d]) => (
          <div key={k} className="rounded-xl bg-white p-2.5 shadow-[0_6px_16px_-10px_rgba(20,34,88,.35)]">
            <p className="text-[9px] text-[#6A7690]">{k}</p>
            <p className="text-[15px] font-bold">{v}</p>
            <p className="text-[9px] font-semibold text-[#147A3D]">{d}</p>
          </div>
        ))}
      </div>
      <div className="mx-3 mt-2 rounded-xl bg-white p-3 shadow-[0_6px_16px_-10px_rgba(20,34,88,.35)]">
        <p className="text-[10px] font-semibold">Enquiries, last 7 days</p>
        <div className="mt-2 flex h-24 items-end gap-1.5">
          {bars.map((h, i) => (
            <div key={i} className={`flex-1 rounded-t ${i === bars.length - 1 ? "bg-[#F26633]" : "bg-[#C9D5F5]"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </>
  );
}

function FrontOfficeScreen() {
  const rows = [
    ["Room 204", "Extra towels", "Done", "bg-[#E7F8EE] text-[#147A3D]"],
    ["Room 112", "Late checkout 1 pm", "Approved", "bg-[#E8F0FE] text-[#1A56DB]"],
    ["Room 309", "Airport pickup 6 am", "Pending", "bg-[#FFF1E8] text-[#C2541B]"],
  ];
  return (
    <>
      <Top title="Today at the front desk" sub="Bookings and guest requests" />
      <div className="grid grid-cols-3 gap-2 px-3 pt-3 text-center">
        {[
          ["Arrivals", "12"],
          ["In-house", "38"],
          ["Departures", "9"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-white py-2 shadow-[0_6px_16px_-10px_rgba(20,34,88,.35)]">
            <p className="text-[15px] font-bold">{v}</p>
            <p className="text-[9px] text-[#6A7690]">{k}</p>
          </div>
        ))}
      </div>
      <p className="px-3 pb-1.5 pt-3 text-[10px] font-semibold text-[#56607A]">Guest requests</p>
      <ul className="space-y-2 px-3">
        {rows.map(([room, req, st, tone]) => (
          <li key={room} className="flex items-center justify-between rounded-xl bg-white p-2.5 shadow-[0_6px_16px_-10px_rgba(20,34,88,.35)]">
            <div>
              <p className="text-[11px] font-bold">{room}</p>
              <p className="text-[10px] text-[#6A7690]">{req}</p>
            </div>
            <Chip tone={tone}>{st}</Chip>
          </li>
        ))}
      </ul>
      <div className="mx-3 mt-2.5 rounded-xl bg-[#1A275A] p-2.5 text-white">
        <p className="text-[10px] text-white/70">New direct booking</p>
        <p className="text-[11px] font-bold">Deluxe Room · 2 nights · ₹9,800</p>
      </div>
    </>
  );
}

export default function EazotelAppDownload() {
  return (
    <section
      id="download-eazotel-app"
      aria-labelledby="eazotel-app-title"
      className="relative isolate overflow-hidden bg-[#101330] py-16 text-white md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 48% 75% at 85% 40%, rgba(64,101,224,.26), transparent 75%), radial-gradient(ellipse 32% 64% at 0% 96%, rgba(242,102,51,.15), transparent 80%)",
        }}
      />

      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#FAD0BB]">The Eazotel app, from Fielmente&apos;s parent company</p>
            <h2 id="eazotel-app-title" className="mt-4 text-3xl font-extrabold leading-[1.13] tracking-tight sm:text-4xl md:text-5xl">
              Your guests. Your enquiries. <span className="text-[#FF9B69]">Right in your pocket.</span>
            </h2>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Answer every lead, chat on WhatsApp, reply to Google reviews, check your ads and run the front desk, all from
              one app on your phone.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-2">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get the Eazotel app on Google Play, opens in a new tab"
              className="group inline-flex min-h-16 items-center gap-3 rounded-2xl border border-white/35 bg-[#080B1B] px-5 py-3 shadow-[0_16px_36px_-20px_rgba(0,0,0,.9)] transition duration-200 hover:-translate-y-0.5 hover:border-[#FFA579] hover:bg-[#191E3C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <SiGoogleplay className="shrink-0 text-[31px] text-white" aria-hidden="true" />
              <span className="text-left leading-tight">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/75">Get it on</span>
                <span className="block text-xl font-semibold tracking-tight text-white">Google Play</span>
              </span>
              <FiArrowUpRight className="ml-2 text-xl text-white/75 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <span className="text-sm text-white/60">Free to download, for Android</span>
          </div>
        </div>

        {/* Swipe on phones; a full row on large screens. */}
        <ul className="-mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] xl:mx-0 xl:justify-between xl:overflow-visible xl:px-0">
          <Phone caption="Every lead in one inbox" detail="Google Ads, Meta, WhatsApp and website enquiries together.">
            <LeadsScreen />
          </Phone>
          <Phone caption="Chat with guests on WhatsApp" detail="Answer enquiries and send booking links from your phone.">
            <WhatsAppScreen />
          </Phone>
          <Phone caption="Reply to Google reviews" detail="See new reviews and answer them in a minute.">
            <ReviewsScreen />
          </Phone>
          <Phone caption="Track ads and website" detail="Google Ads, Meta and Analytics results in one view.">
            <InsightsScreen />
          </Phone>
          <Phone caption="Run the front desk" detail="Arrivals, guest requests and new direct bookings.">
            <FrontOfficeScreen />
          </Phone>
        </ul>
        <p className="mt-4 text-xs text-white/50">Screens show sample data. Tap any screen to get the app.</p>
      </Container>
    </section>
  );
}
