import Image from "next/image";

// Visual evidence for the Villa Antilla Black Friday 2026 case study: the property, the campaign timeline,
// spend against reported purchase value, daily shop sales and the Eazotel email sends.
// Every figure comes from the Villa Antilla × Fielmente Black Friday 2026 Results report (3 December 2026).

const PHOTO_DIR = "/images/case-study/villa-antilla";

const photos = [
  { src: "spa.jpg", alt: "A guest relaxing during a spa treatment in warm low light", title: "Thalasso and spa", text: "Seawater circuit and treatments, the hero of the offer" },
  { src: "restaurant.jpg", alt: "Restaurant dining room with marble tables and paper pendant lamps", title: "Restaurant", text: "The table behind the Talaso Gourmet escapes" },
  { src: "dish.jpg", alt: "A plated slow-cooked meat dish on a white plate", title: "Gastro Relax", text: "Food and spa packages sold in the online shop" },
  { src: "terrace.jpg", alt: "Garden terrace with armchairs under a white parasol, green hills behind", title: "Garden terrace", text: "Outdoor lounge in the hotel garden" },
  { src: "bar.jpg", alt: "Bartender pouring a measure into a mojito glass", title: "Antilla Bar", text: "Cocktails at the hotel bar" },
];

const timeline = [
  { date: "16–17 Nov", text: "Offer opens; launch emails go out in Spanish and French." },
  { date: "20 Nov", text: "Performance Max and Meta go live in Spain." },
  { date: "23–24 Nov", text: "France goes live; first reminder email." },
  { date: "27 Nov", text: "French voiceover reel published." },
  { date: "1 Dec", text: "Last-chance reminder; Instagram carousel boosted." },
  { date: "2 Dec", text: "Offer closes; campaigns stop." },
];

// Spend and reported purchase value by platform; widths are shares of the largest value (€4,957).
const channelBars = [
  { label: "Google · spend", value: "€715", width: "14.4%", color: "#4b43a8" },
  { label: "Google · value", value: "€4,957", width: "100%", color: "#f26633" },
  { label: "Meta · spend", value: "€558", width: "11.3%", color: "#4b43a8" },
  { label: "Meta · value", value: "€848", width: "17.1%", color: "#f26633" },
];

// Paid WooCommerce orders by day, all traffic sources, 16 Nov – 2 Dec 2026 (euros).
const daily: { day: string; value: number; orders: number }[] = [
  { day: "16 Nov", value: 842, orders: 5 }, { day: "17", value: 300, orders: 2 }, { day: "18", value: 1127, orders: 5 },
  { day: "19", value: 1068, orders: 4 }, { day: "20", value: 508, orders: 2 }, { day: "21", value: 1008, orders: 3 },
  { day: "22", value: 176, orders: 1 }, { day: "23", value: 358, orders: 4 }, { day: "24", value: 1126, orders: 7 },
  { day: "25", value: 864, orders: 5 }, { day: "26", value: 886, orders: 5 }, { day: "27", value: 1070, orders: 4 },
  { day: "28", value: 526, orders: 5 }, { day: "29", value: 1052, orders: 3 }, { day: "30", value: 508, orders: 2 },
  { day: "1 Dec", value: 2202, orders: 9 }, { day: "2", value: 430, orders: 2 },
];
const dailyMax = 2600;
const reminderDays = new Set(["24", "1 Dec"]);

const shopWindows = [
  { label: "Black Friday 2025", value: "€9,335", orders: "36 orders", width: "66.4%", color: "#8b85ad" },
  { label: "17 days before, 2026", value: "€8,507", orders: "47 orders", width: "60.5%", color: "#8b85ad" },
  { label: "Black Friday 2026", value: "€14,051", orders: "68 orders", width: "100%", color: "#f26633" },
];

const emails = [
  { send: "17 Nov · launch · Spanish", delivered: "7,355", opened: "1,996", openRate: "27%", clicked: "286", clickRate: "4%" },
  { send: "17 Nov · launch · French", delivered: "2,709", opened: "858", openRate: "32%", clicked: "128", clickRate: "5%" },
  { send: "24 Nov · reminder · Spanish", delivered: "1,880", opened: "1,190", openRate: "63%", clicked: "96", clickRate: "5%" },
  { send: "24 Nov · reminder · French", delivered: "823", opened: "572", openRate: "70%", clicked: "76", clickRate: "9%", best: true },
  { send: "1 Dec · last chance · Spanish", delivered: "2,668", opened: "1,521", openRate: "57%", clicked: "118", clickRate: "4%" },
  { send: "1 Dec · last chance · French", delivered: "1,091", opened: "648", openRate: "59%", clicked: "56", clickRate: "5%" },
];

const VillaAntillaInsights = () => (
  <div className="mx-auto flex max-w-6xl flex-col gap-14 md:gap-20">
    {/* The property */}
    <section aria-labelledby="villa-property" className="min-w-0">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-ink">The property</p>
      <h2 id="villa-property" className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">What we were selling</h2>
      <p className="mt-4 max-w-3xl text-base leading-8 text-[#55536E]">Sea, spa and table: the stays, thalasso escapes and gastro packages behind every number on this page.</p>
      <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:overflow-visible md:pb-0" aria-label="Photos of Hotel & Thalasso Villa Antilla">
        {photos.map((p) => (
          <li key={p.src} className="w-[68%] shrink-0 snap-start sm:w-[40%] md:w-auto">
            <figure className="m-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#ece9f3]">
                <Image src={`${PHOTO_DIR}/${p.src}`} alt={p.alt} fill sizes="(max-width: 768px) 68vw, 230px" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-[#55536E]"><span className="block font-semibold text-primary2">{p.title}</span>{p.text}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-[#686278]">Photos: Hotel &amp; Thalasso Villa Antilla</p>
    </section>

    {/* Timeline */}
    <section aria-labelledby="villa-timeline" className="min-w-0">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-ink">Campaign timeline</p>
      <h2 id="villa-timeline" className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">Seventeen days, step by step</h2>
      <ol className="mt-8 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
        {timeline.map((t) => (
          <li key={t.date} className="relative border-t-[3px] border-[#e6e3ed] py-5 pr-4">
            <span aria-hidden="true" className="absolute -top-[9px] left-0 h-[15px] w-[15px] rounded-full border-[3px] border-orange-primary bg-white" />
            <p className="mt-2 whitespace-nowrap text-lg font-bold text-primary2">{t.date}</p>
            <p className="mt-1 text-sm leading-6 text-[#55536E]">{t.text}</p>
          </li>
        ))}
      </ol>
    </section>

    {/* Spend vs reported value */}
    <section aria-labelledby="villa-channels" className="min-w-0 rounded-3xl bg-[#17143f] p-6 text-white md:p-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffab88]">Results by channel</p>
      <h2 id="villa-channels" className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">Google produced most of the reported purchase value</h2>
      <div className="mt-8 grid min-w-0 gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
        <div className="flex min-w-0 flex-col gap-4" role="img" aria-label="Spend against reported purchase value: Google €715 spend and €4,957 value; Meta €558 spend and €848 value">
          {channelBars.map((b) => (
            <div key={b.label} className="grid grid-cols-[96px_minmax(0,1fr)_64px] items-center gap-3 sm:grid-cols-[130px_minmax(0,1fr)_80px]">
              <span className="text-sm font-semibold">{b.label}</span>
              <span className="h-7 overflow-hidden rounded-lg bg-white/10"><span className="block h-full rounded-lg" style={{ width: b.width, backgroundColor: b.color }} /></span>
              <span className="whitespace-nowrap text-right font-bold">{b.value}</span>
            </div>
          ))}
          <p className="mt-2 text-xs leading-5 text-[#c9c6df]">Reported purchase value: room bookings, gift vouchers and website purchases, as each platform counts them.</p>
        </div>
        <div className="min-w-0 overflow-x-auto">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead><tr className="border-b-2 border-[#c9c6df] text-[#c9c6df]">{["Channel", "Spend", "Value", "Purchases", "ROAS"].map((h, i) => <th key={h} scope="col" className={`px-2 py-3 font-semibold ${i ? "text-right" : ""}`}>{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-white/15">
              {[
                ["Google Ads, total", "€715.00", "€4,957.10", "16", "6.9×"],
                ["Spain PMax", "€471.00", "€4,159.74", "13", "8.8×"],
                ["France PMax", "€233.24", "€797.36", "3", "3.4×"],
                ["Meta, total", "€558.03", "€848.00", "3", "1.5×"],
                ["Meta sales campaign", "€298.26", "€848.00", "3", "2.8×"],
              ].map((r) => (
                <tr key={r[0]}>
                  <th scope="row" className="px-2 py-3 font-semibold text-white">{r[0]}</th>
                  {r.slice(1).map((c, i) => <td key={i} className={`whitespace-nowrap px-2 py-3 text-right ${r[0] === "Spain PMax" && i === 3 ? "font-bold text-[#ffab88]" : "text-[#e3e0ee]"}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { v: "69 + 31", t: "call-related actions and direction requests: local intent, not verified reservations" },
          { v: "415,000", t: "impressions across platforms, with 3,464 clicks and interactions" },
          { v: "98%", t: "of Google spend went to mobile phones" },
        ].map((m) => (
          <div key={m.v} className="rounded-2xl border border-white/15 bg-white/5 p-5"><p className="text-2xl font-bold">{m.v}</p><p className="mt-1 text-sm leading-6 text-[#d6d3e6]">{m.t}</p></div>
        ))}
      </div>
    </section>

    {/* Shop */}
    <section aria-labelledby="villa-shop" className="min-w-0">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-ink">Website shop · WooCommerce</p>
      <h2 id="villa-shop" className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">Every day of the offer, in shop sales</h2>
      <div className="mt-8 grid min-w-0 gap-10 lg:grid-cols-[1.45fr_1fr]">
        <figure className="m-0 min-w-0">
          <div className="flex h-64 items-end gap-[3px] border-b border-[#d9d5e3] sm:gap-1.5 md:h-72" role="img" aria-label="Daily paid shop orders in euros, 16 November to 2 December 2026. Highest on 1 December at €2,202 from nine orders, then 24 November at €1,126 from seven orders.">
            {daily.map((d) => {
              const hot = reminderDays.has(d.day);
              return (
                <div key={d.day} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end">
                  {hot && <span className="mb-1 whitespace-nowrap text-[11px] font-bold text-primary2 sm:text-xs">€{d.value.toLocaleString("en")}</span>}
                  <span className="block w-full rounded-t-[4px]" style={{ height: `${(d.value / dailyMax) * 100}%`, backgroundColor: hot ? "#f26633" : "#4b43a8" }} title={`${d.day}: €${d.value.toLocaleString("en")}, ${d.orders} orders`} />
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex gap-[3px] text-[11px] text-[#686278] sm:gap-1.5 sm:text-xs" aria-hidden="true">
            {daily.map((d) => <span key={d.day} className="min-w-0 flex-1 text-center">{d.day === "16 Nov" || d.day === "1 Dec" || d.day === "24" ? d.day : ""}</span>)}
          </div>
          <figcaption className="mt-4 text-sm leading-6 text-[#55536E]">Paid WooCommerce orders per day, all traffic sources. Orange marks the two reminder-email days.</figcaption>
        </figure>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold text-primary2">Same 17-day windows</h3>
          <div className="mt-5 flex flex-col gap-4">
            {shopWindows.map((w) => (
              <div key={w.label}>
                <div className="mb-1.5 flex flex-wrap justify-between gap-x-3 text-sm text-primary2"><span>{w.label}</span><span className="font-semibold">{w.value} · {w.orders}</span></div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#ece9f3]"><div className="h-full rounded-full" style={{ width: w.width, backgroundColor: w.color }} /></div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-base font-semibold text-orange-ink">+51% revenue and +89% orders year on year</p>
          <p className="mt-2 text-sm leading-6 text-[#55536E]">Average order about €207. Two thalasso escapes made up about 45% of shop revenue. Shop revenue is not additive to ad-attributed sales.</p>
        </div>
      </div>
    </section>

    {/* Email */}
    <section aria-labelledby="villa-email" className="min-w-0">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-ink">Email · Eazotel</p>
      <h2 id="villa-email" className="mt-3 text-3xl font-semibold leading-tight text-primary2 md:text-4xl">Six sends in three waves</h2>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e6e3ed]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-[#f5f3fa] text-primary2"><tr>{["Send", "Delivered", "Opened", "Open rate", "Clicked", "Click rate"].map((h, i) => <th key={h} scope="col" className={`px-5 py-4 font-bold ${i ? "text-right" : ""}`}>{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-[#e6e3ed] text-[#45405f]">
            {emails.map((e) => (
              <tr key={e.send}>
                <th scope="row" className="px-5 py-4 font-semibold text-primary2">{e.send}</th>
                <td className="px-5 py-4 text-right">{e.delivered}</td>
                <td className="px-5 py-4 text-right">{e.opened}</td>
                <td className={`px-5 py-4 text-right ${e.best ? "font-bold text-orange-ink" : ""}`}>{e.openRate}</td>
                <td className="px-5 py-4 text-right">{e.clicked}</td>
                <td className={`px-5 py-4 text-right ${e.best ? "font-bold text-orange-ink" : ""}`}>{e.clickRate}</td>
              </tr>
            ))}
            <tr className="bg-[#faf9fc] font-bold text-primary2"><th scope="row" className="px-5 py-4">Total</th><td className="px-5 py-4 text-right">16,526</td><td className="px-5 py-4 text-right">6,785</td><td className="px-5 py-4 text-right">41%</td><td className="px-5 py-4 text-right">760</td><td className="px-5 py-4 text-right">4.6%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#55536E]">Reminders went only to people who had opened or clicked earlier. Test sends excluded.</p>
    </section>
  </div>
);

export default VillaAntillaInsights;
