import type { MonthlyPoint } from "./CaseStudyChart";

export interface CaseStudy {
  slug: string;
  title: string;
  description: string;
  img: string;
  hotelImg?: string;
  /** Describe what the banner photo shows. Required when it is a stock photo of the place, not the client's property. */
  hotelImgAlt?: string;
  imgBg?: string;
  className?: string;
  metaData?: { title: string; description: string };
  data?: { title: string; description?: string[]; lists?: string[] }[];
  /** Standalone campaign metrics for studies without a before-and-after comparison. */
  metrics?: { label: string; value: string; note?: string }[];
  metricsNote?: string;
  cta?: { eyebrow?: string; title: string; description: string; label: string };
  /** Monthly tracked enquiries from the client's Google Ads account, for the results chart. */
  monthly?: MonthlyPoint[];
  monthlyHighlightFrom?: string;
  monthlyNote?: string;
  /** Line under the chart title, when the enquiries do not come from Google Ads. */
  monthlySubtitle?: string;
}

/** A no-cost Unsplash photo (unsplash.com/license) for a banner, served through next/image. */
const unsplash = (id: string) => `https://images.unsplash.com/${id}?w=1920&q=80&fm=jpg&fit=max`;

const FNB_CTA = {
  eyebrow: "Restaurants and cloud kitchens",
  title: "Want results like these for your restaurant?",
  description: "Talk to Fielmente about social media, Google listings, Swiggy and Zomato, and ads that bring diners in.",
  label: "Get a Consultation",
};

export const casStudiesData: CaseStudy[] = [
  {
    // Full story (website, Eazotel CRM, Meta, Google, SEO, content). Visual sections: ./NaadWellnessStory.tsx.
    // Google Ads figures are the ones in "naad-wellness-google-ads" below, so the two pages agree.
    slug: "naad-wellness",
    metaData: {
      title: "Naad Wellness Case Study: Website, CRM, Ads & SEO | Fielmente",
      description: "How Fielmente and Eazotel rebuilt Naad Wellness's marketing in 2026: a new website, Eazotel CRM, Meta and Google ads, SEO and 527 creatives. 7,764 enquiries in ten months.",
    },
    className: "object-contain",
    img: "/clientsLogo/naad-wellness.png",
    imgBg: "#110D3C",
    hotelImg: "/case-study/naad-wellness/instagram-grid.webp",
    hotelImgAlt: "Naad Wellness Instagram grid designed by Fielmente",
    title: "Full-Funnel Marketing Case Study: Naad Wellness",
    description: "A new website, the Eazotel CRM, Meta and Google ads, SEO and 527 creatives: 7,764 enquiries captured in ten months.",
    metrics: [
      { label: "Enquiries captured in Eazotel", value: "7,764", note: "February – November 2026" },
      { label: "Meta cost per 1,000 views", value: "₹9.68", note: "from ₹52.65 (−82%)" },
      { label: "Target keywords on Google page 1", value: "11 of 16", note: "from 0 in March 2026" },
      { label: "Leads called the same or next day", value: "93%", note: "from 26% (February → August)" },
    ],
    cta: {
      eyebrow: "Fielmente × Eazotel",
      title: "Run a retreat, resort or hotel?",
      description: "Fielmente is a hospitality marketing agency and certified Google Ads Partner; Eazotel is our hotel CRM. Together we build the website, the lead engine and the campaigns, and report on all of it in one place.",
      label: "Get a Consultation",
    },
    data: [
      {
        title: "What We Learned",
        lists: [
          "<b>Quality beats volume -</b> Website and chatbot enquiries answered about twice as often as Meta form leads and turned into stays far more often. That is why search and the website now carry more of the budget.",
          "<b>Speed wins the booking -</b> Half of the guests who share stay dates want to arrive within a week. A 15-minute first call and an instant WhatsApp reply after hours are the next targets.",
          "<b>Longer stays, deeper care -</b> Panchakarma and long healing stays are the most valuable enquiries. Next: dedicated programme pages, stronger internal links to them and one main domain for both websites.",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "Period: February to November 2026, compared with the months before we took over. Figures come from Naad's Meta Ads Manager, Google Ads, Google Analytics, Eazotel dashboard and local SEO keyword tracker. Meta compares Feb 2025 – Jan 2026 with 1 Feb – 18 Nov 2026.",
          "Eazotel enquiries are leads with contact details captured in the CRM (web form, chatbot, Meta lead form and WhatsApp), counted by the month they arrived; November runs to 27 November. Google Ads enquiries are tracked calls, WhatsApp chats, forms and booking clicks, so the two counts overlap and are not added together. The Google figures are monthly averages from our <a href=\"/case-study/naad-wellness-google-ads/\" class=\"text-primary2 underline\">Naad Wellness Google Ads case study</a>. Enquiries are not confirmed bookings.",
          "Creatives © Naad Wellness, designed and produced by Fielmente.",
        ],
      },
    ],
  },
  {
    "slug": "villa-antilla-black-friday-2026",
    "title": "Villa Antilla, Spain: From Incomplete Tracking to 4.6× Reported ROAS",
    "description": "How Fielmente helped Villa Antilla generate €5,805 in ad-attributed sales on €1,273 in media spend and 51% year-on-year website shop sales growth during Black Friday 2026.",
    "img": "/images/blog/villa-antilla-black-friday-2026.svg",
    "hotelImg": "/images/case-study/villa-antilla/villa-antilla-og.jpg",
    "hotelImgAlt": "Hotel & Thalasso Villa Antilla, a white curved building, seen across the beach at Orio, Spain",
    "metaData": {
      "title": "Villa Antilla Black Friday 2026 Hotel Marketing Case Study | Fielmente",
      "description": "Villa Antilla Spain: 4.6× reported ROAS, €5,805 ad-attributed sales and 51% year-on-year online shop sales growth. Explore Fielmente’s tracking and multilingual campaign strategy."
    },
    "metrics": [
      {
        "label": "Reported ad-attributed sales",
        "value": "€5,805",
        "note": "€1,273 total media spend"
      },
      {
        "label": "Reported combined ROAS",
        "value": "4.6×",
        "note": "Google and Meta platform totals"
      },
      {
        "label": "Website shop sales growth",
        "value": "+51%",
        "note": "Year on year, 17-day windows"
      },
      {
        "label": "Spain Google PMax ROAS",
        "value": "8.8×",
        "note": "€471 spend; €4,159.74 purchase value"
      }
    ],
    "metricsNote": "Source: Villa Antilla × Fielmente Black Friday 2026 Results, 3 December 2026. Figures are reported, not independently audited. Ad-platform purchase value and all-channel WooCommerce revenue overlap and must not be added. Tracking remains incomplete; deduplicated and incremental ROAS are unknown.",
    "data": [
      {
        "title": "The property and the Black Friday opportunity",
        "description": [
          "Hotel & Thalasso Villa Antilla in Orio, Basque Country, Spain, wanted to increase direct room bookings, gift vouchers and wellness experience sales during its 16 November–2 December 2026 promotion. The campaign focused on Spain and France, with a limited German Search test. The offer was available directly through the hotel's website."
        ],
        "lists": [
          "<b>32% off</b> dynamic room rates.",
          "<b>Three nights for the price of two.</b>",
          "<b>20% off</b> selected escapes. Stays eligible until 31 May.",
          "<b>Agency:</b> Fielmente, with email and analytics supported by Eazotel. <a href=\"https://www.villaantilla.com/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-primary2 underline\">Villa Antilla official website</a>."
        ]
      },
      {
        "title": "The initial challenge: incomplete conversion tracking",
        "description": [
          "Before the campaign, the measurement setup did not reliably connect every website purchase, room booking and phone enquiry to its marketing source. GA4 was only fully active just before Black Friday, and the separate Witbooking booking engine had not been fully integrated. This meant the team could not establish a complete historical or cross-platform attribution baseline.",
          "Rather than treating clicks or impressions as revenue, Fielmente made measurement an important part of campaign execution."
        ]
      },
      {
        "title": "How we started tracking revenue during the campaign",
        "description": [
          "Fielmente set up a Google Ads booking-engine tag to capture room bookings and raised purchase tracking issues with Google Ads support, the website developer and Witbooking. The team used Google Ads, Meta Ads Manager, WooCommerce order attribution, GA4 and Eazotel email reporting to build a clearer view of performance.",
          "The campaign captured 13 room bookings through the Google Ads tag. This was an important improvement in visibility, but full booking-engine integration, shop event attribution and phone-to-booking tracking were not yet complete."
        ],
        "lists": [
          "<b>Booking measurement:</b> Google Ads tag captured room purchases.",
          "<b>Website measurement:</b> GA4 and WooCommerce provided traffic and paid order records.",
          "<b>Campaign measurement:</b> Google and Meta reported attributed purchases, value and engagement.",
          "<b>Email measurement:</b> Eazotel provided delivery, open and click data; campaign-tagged URLs remain a next step."
        ]
      },
      {
        "title": "The strategy: Google Ads, Meta and Eazotel",
        "description": [
          "Fielmente built localized campaigns around purchase intent, audience discovery and repeat communication. Spain's Google Performance Max campaign launched on 20 November, and France's on 23 November. Both ended on 2 December."
        ],
        "lists": [
          "<b>Google Performance Max:</b> Spain and France, with separate budgets and language-specific targeting. A small German Search test was deprioritized due to limited search volume.",
          "<b>Meta Ads:</b> Sales and awareness campaigns, a French carousel and voiceover reel, and an Instagram post boost.",
          "<b>Email:</b> Spanish and French launch messages and two reminders to previously engaged recipients.",
          "<b>Landing pages:</b> Two Black Friday designs to support the promotional journey."
        ]
      },
      {
        "title": "Results: €1,273 in ad spend and €5,805 in reported purchase value",
        "description": [
          "Google Ads accounted for approximately 85% of the reported advertising purchase value. Meta extended reach and recorded three purchases. Across both platforms, the report recorded 415,000 impressions, 3,464 clicks and interactions, and 19 purchases, including 13 room bookings captured through the booking-engine tag."
        ],
        "lists": [
          "<b>Google Ads total:</b> €715 spend, €4,957.10 purchase value, 16 purchases, 6.9× ROAS.",
          "<b>Spain PMax:</b> €471 spend, €4,159.74 purchase value, 13 purchases, 8.8× ROAS.",
          "<b>France PMax:</b> €233.24 spend, €797.36 purchase value, three purchases, 3.4× ROAS.",
          "<b>Meta:</b> €558.03 total spend, €848 purchase value, three purchases, 1.5× overall ROAS; the sales campaign alone returned 2.8×.",
          "<b>Local intent:</b> 69 call-related Google actions and 31 requests for directions; these are not verified reservations."
        ]
      },
      {
        "title": "Website shop performance: 51% year-on-year sales growth",
        "description": [
          "WooCommerce recorded €14,051 from 68 paid shop orders during Black Friday 2026, compared with €9,335 from 36 orders over the same dates in 2025. In the preceding 17 days of 2026, the shop recorded €8,507 from 47 paid orders. Shop totals exclude separate booking-engine room bookings."
        ],
        "lists": [
          "<b>Black Friday 2025:</b> €9,335; 36 orders.",
          "<b>30 October–15 November 2026:</b> €8,507; 47 orders.",
          "<b>Black Friday 2026:</b> €14,051; 68 orders.",
          "<b>Growth:</b> +51% sales and +89% orders year on year; +65% sales and +45% orders versus the preceding 17 days.",
          "<b>Top sellers:</b> The two leading thalasso escapes generated €6,312, about 45% of shop revenue. Average paid order value was approximately €207."
        ]
      },
      {
        "title": "Email marketing powered by Eazotel",
        "description": [
          "Three email waves in Spanish and French were sent on 17 November, 24 November and 1 December. The two reminders targeted people who had previously opened or clicked. The last-chance reminder on 1 December coincided with the highest shop sales day, nine orders worth €2,202. This is a timing association rather than proof of email-attributed revenue."
        ],
        "lists": [
          "<b>16,526</b> reported deliveries across six sends, including repeat recipients.",
          "<b>6,785</b> reported opens; 41% aggregate open rate.",
          "<b>760</b> reported clicks; 4.6% aggregate click rate.",
          "<b>French reminder:</b> 70% open rate and 9% click rate on 24 November."
        ]
      },
      {
        "title": "Measurement limitations and why the reported return is incomplete",
        "description": [
          "WooCommerce recorded 21 orders worth €4,672 from Google Ads clicks across all Google campaigns, whereas the Black Friday Google Ads campaigns reported just three shop purchases. The scopes differ; this is an attribution discrepancy to investigate, not a like-for-like reconciliation. Six paid shop orders carried no recorded source.",
          "Witbooking had not yet linked Google Hotel Center; full booking-engine reports were not available. Email URLs lacked campaign tags and call-related actions were not connected to confirmed reservations.",
          "The report describes the €5,805 purchase value and 4.6× ROAS as conservative because some conversions were missing. However, platform attribution can also overlap; actual deduplicated and incremental revenue cannot be established from the report. Ad-attributed purchase value and total shop sales are not additive."
        ]
      },
      {
        "title": "What the next campaign can build on",
        "lists": [
          "<b>Scale what works:</b> Spain PMax was the strongest reported revenue channel; France showed an encouraging 13.45% interaction rate. Test budget expansion with measurement safeguards.",
          "<b>Start earlier:</b> Prepare localized creative, tracking and landing pages before the promotional window.",
          "<b>Mobile first:</b> 98% of Google spend went to phones. Improve offer clarity and booking paths on mobile.",
          "<b>Close measurement gaps:</b> Complete booking engine and shop purchase integrations, standardize email URL tags, reconcile orders and connect call outcomes to bookings.",
          "<b>Re-engage audiences:</b> Continue targeted email reminders and test retargeting for seasonal offers."
        ],
        "description": [
          "Villa Antilla’s Black Friday campaign shows the value of combining direct sales marketing with a better measurement foundation. The team moved from incomplete tracking to visible purchase signals and reported encouraging commercial results, while identifying the remaining work needed for a more reliable view of return."
        ]
      },
      {
        "title": "How we measured",
        "description": [
          "Source: Villa Antilla × Fielmente, Black Friday 2026 Results, dated 3 December 2026, pages 2–23. Reporting covers 16 November–2 December 2026. Google Ads reports Black Friday campaigns only; Meta reports sales, awareness and Instagram boost, using 7-day click or 1-day view attribution; WooCommerce includes completed and processing paid orders across all sources. Eazotel email reports exclude test sends. Results have not been independently audited."
        ]
      }
    ],
    "cta": {
      "eyebrow": "Hotel performance marketing",
      "title": "Make your next hotel campaign measurable.",
      "description": "Talk to Fielmente about direct booking strategy, multilingual Google and Meta campaigns, and hospitality technology powered by Eazotel.",
      "label": "Get a Consultation"
    }
  },
  {
    slug: "pearl-courtyard-varanasi-google-business-profile-calls",
    metaData: {
      title: "Pearl Courtyard Varanasi Google Ads & Calls Case Study | Fielmente",
      description: "Pearl Courtyard Varanasi: 58 room-night queries with 45% reported conversion, dated Google calls and room revenue, plus Fielmente’s call-first Google Business Profile strategy.",
    },
    img: "/images/blog/pearl-courtyard-gbp-calls.svg",
    hotelImg: "/images/blog/pearl-courtyard-gbp-calls.svg",
    hotelImgAlt: "Illustrated Fielmente campaign funnel showing Google Search, the Google Business Profile and direct phone calls for Pearl Courtyard",
    title: "Pearl Courtyard, Varanasi: Google Business Profile & Call-First Google Ads Case Study",
    description: "How Fielmente shifted a hotel with 4,600 Google reviews towards call-led reservations, with reservation-team reports of 58 and 51 room-night queries and measurable Google call conversions.",
    metrics: [
      { label: "Room-night queries · report A", value: "58", note: "Undated reservation-team snapshot" },
      { label: "Converted · report A", value: "26 (45%)", note: "Reported room-night query conversion" },
      { label: "Room-night queries · report B", value: "51", note: "Second undated reservation-team snapshot" },
      { label: "Converted · report B", value: "15 (29%)", note: "Reported room-night query conversion" },
    ],
    metricsNote: "Source: screenshots of Pearl Courtyard reservation-team messages supplied by Fielmente. The 58/26 and 51/15 numbers are labelled 'room-night queries' and 'converted room-night queries' in the reports; the periods are not specified. These are NOT verified counts of Google calls or 50 completed call conversions. Separate dated Google phone reports appear below; reported revenue is not independently audited.",

    data: [
      {
        title: "The property: Pearl Courtyard in the heart of Varanasi",
        description: [
          "Pearl Courtyard is a 54-room hotel with seven room categories near Kashi Vishwanath Dham, in the Godowlia–Luxa area of Varanasi. Its official website describes Victorian-inspired architecture, air-conditioned accommodation and a central location suited to pilgrims and leisure travellers. <a href=\"https://pearlcourtyard.com/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-primary2 underline\">Source: Pearl Courtyard official website</a>.",
          "For a property already visible on Google Maps, the central marketing question was not simply how to drive clicks. It was where a prospective guest should go immediately after seeing the advertisement."
        ],
        lists: [
          "<b>Property:</b> Pearl Courtyard",
          "<b>Location:</b> D47/200 B, Girja Ghar Chauraha, Godowliya, Luxa, Varanasi, Uttar Pradesh, India",
          "<b>Official room inventory:</b> 54 rooms, seven categories",
          "<b>Service focus:</b> Google Ads conversion-goal strategy, local discovery, Google Business Profile and call-led enquiry generation",
          "<b>Agency:</b> Fielmente"
        ]
      },
      {
        title: "Before Fielmente: the wrong emphasis for the hotel's strongest asset",
        description: [
          "The hotel's team described a previous agency approach built around Google Tag Manager, a dedicated landing page and website-oriented campaign journeys. At the same time, direct calls had reportedly been declining. That combination led the Fielmente team to re-examine what the guest actually needed to see before making a booking enquiry.",
          "A landing page and Google Tag Manager are not ineffective by nature. They simply were not the priority we chose for Pearl Courtyard at this point in the hotel's journey."
        ],
        lists: [
          "<b>Reported earlier daily business:</b> Approximately ₹20,000–₹50,000, based on hotel management's recollection rather than audited financial records.",
          "<b>Reported difficulty:</b> Fewer calls despite a website-centred digital advertising funnel.",
          "<b>Our hypothesis:</b> A trusted Google Business Profile and accessible phone number could remove an unnecessary step for high-intent local searchers."
        ]
      },
      {
        title: "The asset we found: about 4,600 Google reviews and a 4.4 rating",
        description: [
          "During the team's review of the hotel, Pearl Courtyard's Google Business Profile was described as having approximately 4,600 guest reviews, a 4.4-star rating and a strong selection of real hotel photographs. These figures represent the team's reported audit snapshot, not a live or fixed Google review count.",
          "A traveller researching a Varanasi hotel can use Maps information, photographs, guest experiences, location context and the Call action to make an informed choice. We therefore placed more strategic weight on the existing reputation asset instead of assuming every user should visit another page."
        ],
        lists: [
          "<b>Existing social proof:</b> Extensive review history and visible Google rating",
          "<b>Visual trust:</b> Hotel imagery already available on the listing",
          "<b>Intent match:</b> Travellers comparing local accommodation and looking to speak with a reservation representative"
        ]
      },
      {
        title: "What Fielmente changed in Google Ads",
        description: [
          "We rebuilt the campaign logic around the intended business action: qualified calls that the reservation desk can turn into real bookings. The strategy favoured the Google Business Profile and local ad experiences rather than forcing a website-first journey.",
          "For this calls-led setup, a separate landing page and Google Tag Manager were not used as essential conversion dependencies. We adjusted the conversion goals and local/call emphasis to match the hotel's actual reservation journey. Google Ads supports <a href=\"https://support.google.com/google-ads/answer/2404182\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-primary2 underline\">location assets connected to Business Profile</a> and <a href=\"https://support.google.com/google-ads/answer/6100664\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-primary2 underline\">call conversion measurement</a>; exact available formats and measurement depend on the account and campaign settings."
        ],
        lists: [
          "<b>1. Reassessed the destination:</b> Prioritised the existing Google Business Profile and Google Maps presence as a source of trust, instead of treating an additional landing page as mandatory.",
          "<b>2. Refocused campaign goals:</b> Put phone enquiries and relevant local actions ahead of superficial website-visit metrics for campaigns serving this objective.",
          "<b>3. Emphasised call-ready ads:</b> Structured the enquiry journey so a mobile searcher could reach the hotel's reservations team with fewer steps, using eligible call and location experiences.",
          "<b>4. Removed unnecessary tracking complexity:</b> Did not make GTM-powered on-site events a dependency for this strategy. Direct ad-call measurement requires its own Google Ads configuration; it is not the same as website phone-click tracking.",
          "<b>5. Evaluated business outcomes:</b> Watched the actual reservation desk response and management-reported occupancy/revenue instead of interpreting every ad click as a booking."
        ]
      },
      {
        title: "The new guest journey: discovery → trust → conversation",
        description: [
          "The intended path was straightforward: a relevant searcher finds Pearl Courtyard through a Google Search or local experience, checks the hotel's location and established reputation, then calls the hotel to ask about rooms and book directly. A Maps or Business Profile interaction is not guaranteed on every ad impression; this is the preferred strategic journey, not an assertion about the mechanics of every placement."
        ],
        lists: [
          "<b>Discover:</b> High-intent accommodation searches in and around Varanasi.",
          "<b>Validate:</b> Hotel profile, photos, reviews and proximity to the guest's intended destination.",
          "<b>Act:</b> The traveller taps Call through an eligible ad/local interface or the hotel's profile.",
          "<b>Convert:</b> The reservation desk confirms rates and availability, handles objections and records the booking.",
          "<b>Measure:</b> Calls, answer rate, qualified enquiries, confirmed reservations, room nights and revenue. Only matched records can establish ad-attributed revenue."
        ]
      },
      {
        title: "The hotel's 50-calls-per-day target — and what the shared reports prove",
        description: [
          "Pearl Courtyard asked Fielmente to work towards 50 calls per day. The Fielmente team says the call-demand objective was achieved following the shift to the Google Business Profile and phone-led strategy. The two new team snapshots provide promising evidence of reservation activity, but the exact wording matters: they report 58 and 51 total room-night queries, not 58 and 51 Google phone calls. Neither screenshot gives an explicit reporting date or measurement period.",
          "The reporting screenshots show that a substantial part of the room-night enquiry demand was converted. The first shows 26 converted from 58 (reported as 45%); the second shows 15 converted from 51 (reported as 29%). These figures should not be added to the dated Google calls below, because the reporting windows may overlap and the metrics have different units.",
          "To state definitively that Google Ads or the Google Business Profile delivered at least 50 calls on a specific day, the daily Google Ads/Business Profile calls report and reservation log would need to be matched. The supplied dated extracts show 13 Google calls on 20 November and 21 on 22 November; neither individually establishes 50 Google calls on that day."
        ],
        lists: [
          "<b>Hotel's stated target:</b> 50 calls per day; Fielmente reports progress towards or attainment of the goal, pending daily call-level verification.",
          "<b>Room-night query report A (period not specified):</b> 58 total room-night queries; 26 converted; 45% reported conversion ratio (26/58 ≈ 44.8%).",
          "<b>Room-night query report B (period not specified):</b> 51 total room-night queries; 15 converted; 29% reported conversion ratio (15/51 ≈ 29.4%).",
          "<b>Measurement distinction:</b> A 'room-night query' is not automatically a phone call or a confirmed booking. These two undated summaries are not evidence of 50 converted calls per day."
        ]
      },
      {
        title: "Documented Google calls, conversions, room nights and revenue — 20 and 22 November 2026",
        description: [
          "In addition to the room-night enquiry summaries, the Pearl Courtyard reservation-team screenshots include dated channel-specific results. These distinguish Google-sourced phone enquiries from WhatsApp enquiries and connect the converted enquiries with room nights and hotel-reported revenue.",
          "On 20 November 2026, the hotel reported 13 calls from Google, 3 converted enquiries, 11 room nights and ₹1,39,000 in associated revenue. On 22 November 2026, it reported 21 Google calls, 6 converted enquiries, 11 room nights and ₹1,19,100 in associated revenue. For 22 November, the separate WhatsApp line showed 3 enquiries, all 3 marked converted, with 16 room nights and ₹1,76,000 in associated revenue.",
          "Across the two specifically dated Google reports, the total is 34 Google calls, 9 converted enquiries, 22 room nights and ₹2,58,100 in hotel-reported revenue. This is a two-day sum for 20 and 22 November, not a daily average and not an audited Google Ads return-on-ad-spend figure. We cannot independently separate organic Google Business Profile calls from paid Google Ads calls using these team messages alone."
        ],
        lists: [
          "<b>20 November 2026 — Google:</b> 13 calls | 3 converted | 11 room nights | ₹1,39,000 reported revenue | 23.1% enquiry-to-conversion ratio (3 of 13).",
          "<b>22 November 2026 — Google:</b> 21 calls | 6 converted | 11 room nights | ₹1,19,100 reported revenue | 28.6% enquiry-to-conversion ratio (6 of 21).",
          "<b>22 November 2026 — WhatsApp (separate channel):</b> 3 enquiries | 3 converted | 16 room nights | ₹1,76,000 reported revenue. This must not be presented as Google call revenue.",
          "<b>Google channel total for the two dated reports:</b> 34 calls | 9 marked converted | 22 room nights | ₹2,58,100 reported revenue.",
          "<b>Evidence:</b> Reservation-team messages supplied as four WhatsApp screenshots, including reports dated 20 and 22 November 2026.",
          "<b>Reporting caveat:</b> Management/operations-reported figures; confirmation would require booking ledgers, ad-source call logs and reconciliation of cancellation, payment and stay dates."
        ]
      },
      {
        title: "Results: four to five consecutive sold-out nights reported by hotel management",
        description: [
          "After the revised strategy was implemented, the team reported a sharp change in hotel demand and sales performance. According to management, Pearl Courtyard experienced four to five consecutive sold-out nights. For the strongest days in that period, it reported roughly ₹4–6 lakh in daily hotel revenue, compared with the earlier roughly ₹20,000–₹50,000 daily business figures shared with us.",
          "These are client-reported operational outcomes that occurred after the strategy change. Without dated occupancy reports, billing records, campaign exports and a matched call-to-booking analysis, it would be inaccurate to attribute all of this revenue or the entire occupancy increase to Google Ads alone. Pricing, travel demand, seasonality, organic calls and other channels can all contribute."
        ],
        lists: [
          "<b>Reported before:</b> Approximately ₹20,000–₹50,000 daily business.",
          "<b>Reported peak after:</b> Approximately ₹4–6 lakh daily hotel revenue.",
          "<b>Reported occupancy:</b> Four to five consecutive sold-out nights.",
          "<b>Attribution status:</b> Management-reported, not independently audited and not exclusively Google Ads-attributed."
        ]
      },
      {
        title: "Why this case study is not an argument against landing pages or Tag Manager",
        description: [
          "The strategy was about choosing the strongest existing conversion asset. Google Tag Manager is valuable when a hotel needs to measure website actions. Landing pages can be excellent for special offers, weddings, resorts and complex packages. Booking-engine traffic can be ideal when a hotel has a compelling direct-booking experience. Pearl Courtyard's well-established local reputation and call-led booking workflow led us to choose a different emphasis.",
          "The general lesson for hotel owners is to audit the website, landing pages, Google Business Profile and reservation operations together, then choose the path that makes it easiest for a qualified guest to take the next step."
        ]
      },
      {
        title: "How to verify the gains over time",
        description: [
          "The reservation-team screenshots provide useful operational reporting but cannot independently establish Google Ads-attributed bookings or prove the 50-call daily threshold. For a rigorous performance review, compare like-for-like periods and reconcile Google Ads call conversions, eligible Business Profile local actions and call duration with answered calls, qualified booking requests, PMS confirmed bookings, room nights, average daily rate and actual revenue. This turns a promising management account into an auditable growth story.",
          "Read the related <a href=\"/pearl-courtyard-google-business-profile-calls/\" class=\"text-primary2 underline\">Fielmente blog explaining the complete Google Maps and call-first strategy</a>."
        ],
        lists: [
          "<b>Property information:</b> <a href=\"https://pearlcourtyard.com/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-primary2 underline\">pearlcourtyard.com</a>",
          "<b>Ad measurement references:</b> <a href=\"https://support.google.com/google-ads/answer/2404182\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-primary2 underline\">Google Ads location assets</a> and <a href=\"https://support.google.com/google-ads/answer/2453991/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-primary2 underline\">Google Ads call assets</a>"
        ]
      }
    ],
    cta: {
      eyebrow: "Your strongest booking path may already exist",
      title: "Is your Google Business Profile outperforming your website?",
      description: "Fielmente can audit your hotel's Google Ads goals, Maps reputation, reservation calls and landing pages to find the lowest-friction path from search demand to a real guest conversation.",
      label: "Request a Hotel Growth Audit"
    }
  },

  {
    slug: "syah-udaipur-tripadvisor-ads",
    metaData: {
      title: "Syah Udaipur: #9 to #5 on Tripadvisor in Two Months | Fielmente",
      description:
        "Syah Udaipur moved from #9 to #5 of 961 restaurants on Tripadvisor in under two months, with a 5.0 rating and 327 reviews. Explore Fielmente’s campaign and reservation strategy.",
    },
    // Syah's logo and its reservation site (built by us). Swap the second for restaurant photography when available.
    img: "/clientsLogo/syah-udaipur.png",
    hotelImg: "/our-work/sites/reserve-syahudaipur-com.webp",
    hotelImgAlt: "Syah Udaipur reservation website screenshot",
    title: "Syah Udaipur: From #9 to #5 on Tripadvisor in Under Two Months",
    description:
      "How Syah Udaipur climbed four positions in Tripadvisor’s restaurant rankings during its engagement with Fielmente and Eazotel, alongside sponsored advertising, a dedicated reservation website and centralized lead management.",
    metrics: [
      { label: "Tripadvisor restaurant rank", value: "#9 → #5", note: "In under two months; #5 of 961 restaurants on 30 Nov 2026" },
      { label: "Positions gained", value: "4", note: "Starting rank reported by the campaign team" },
      { label: "Guest rating", value: "5.0/5", note: "Tripadvisor listing, 30 Nov 2026" },
      { label: "Guest reviews", value: "327", note: "Tripadvisor listing, 30 Nov 2026" },
    ],
    metricsNote:
      "Ranking snapshot dated 30 November 2026. The starting rank of #9 is reported by the campaign team; the current #5 rank is documented in the supplied screenshot. Sponsored visibility and organic restaurant ranking are separate outcomes. Historical October ad metrics appear below.",
    data: [
      {
        title: "A Top 5 Tripadvisor milestone in under two months",
        description: [
          "When the engagement began, Syah Udaipur was ranked #9 on Tripadvisor, according to the campaign team. By 30 November 2026, its public listing displayed #5 of 961 restaurants in Udaipur, with a perfect 5.0 rating and 327 reviews. This is a four-position improvement, placing Syah within the top 1% of the listed restaurants by rank.",
          "The improvement was observed during the Fielmente and Eazotel engagement. The screenshot confirms the current organic listing rank and separately shows a paid advertisement at the top of the page. It does not establish that advertising caused the organic ranking improvement.",
        ],
      },
      {
        title: "From restaurant discovery to a direct reservation journey",
        description: [
          "Syah Udaipur is a premium, intimate restaurant designed around a limited six-seat dining experience. For a business with this level of exclusivity, the objective is not maximum footfall — it is reaching travellers who are actively looking for a distinctive dining experience and making it easy for them to take the next step.",
        ],
        lists: [
          "<b>Brand:</b> Syah Udaipur",
          "<b>Location:</b> Udaipur, Rajasthan, India",
          "<b>Category:</b> Premium fine dining · Six-seat experience",
          "<b>Service:</b> TripAdvisor Ads, landing page, analytics, lead tracking and SEO infrastructure",
          "<b>Launch:</b> 13 October 2026",
          "<b>Latest dashboard snapshot:</b> October 2026",
          "<b>Technology:</b> TripAdvisor · Eazotel · Google Analytics · Google Search Console",
        ],
      },
      {
        title: "Make a highly exclusive restaurant visible to the right guests",
        description: [
          "Syah wanted to advertise on TripAdvisor — a platform where visitors to Udaipur compare restaurants and decide where to dine. The challenge was to secure relevant visibility while connecting that discovery to a branded website and an organised lead-handling process.",
        ],
        lists: [
          "<b>Key principle:</b> For a six-seat dining experience, quality of interest matters more than raw traffic volume.",
        ],
      },
      {
        title: "One connected advertising and measurement setup",
        description: [
          "Rather than running an isolated media placement, the team linked campaign discovery, on-site engagement and lead management.",
        ],
        lists: [
          "<b>1. Launched TripAdvisor advertising -</b> Activated a TripAdvisor advertising campaign for Syah beginning 13 October 2026. The supplied screenshot shows a prominent sponsored Syah placement displayed above another restaurant's listing.",
          "<b>2. Built a branded landing page -</b> Created <a class=\"text-primary2 underline\" href=\"https://reserve.syahudaipur.com/\">reserve.syahudaipur.com</a> as a focused destination for visitors arriving from marketing activity and looking to explore the dining experience or enquire.",
          "<b>3. Connected Eazotel lead management -</b> Integrated the landing-page enquiry journey with the Eazotel dashboard to bring incoming guest enquiries and follow-up workflows into a central system.",
          "<b>4. Set up Google Analytics and Search Console -</b> Connected analytics and search tools to monitor website traffic, user activity, organic search discovery and future conversion optimisation. The tools alone do not establish an organic ranking position.",
        ],
      },
      {
        title: "How the connected funnel works",
        description: [
          "A direct route from sponsored restaurant discovery to a team-managed enquiry, with measurable checkpoints at each stage.",
        ],
        lists: [
          "<b>TripAdvisor Ad:</b> Relevant diners encounter Syah in a sponsored placement above the Udaipur restaurant results or while browsing other restaurant pages.",
          "<b>Reservation Page:</b> Interested guests reach Syah's branded landing experience.",
          "<b>Website experience:</b> Guests explore the tasting menu, culinary imagery, guest reviews and restaurant information.",
          "<b>Eazotel assistant:</b> Guests can open a chatbot conversation or use WhatsApp and telephone contact options.",
          "<b>Reservation request:</b> The form asks for name, WhatsApp number, date, party size, arrival time and menu preference; the restaurant confirms availability separately.",
          "<b>Eazotel Dashboard:</b> Enquiry records can be organised for tracking and follow-up.",
          "<b>Note:</b> Process illustration only. End-to-end conversion attribution and booking outcomes require matching campaign, analytics and CRM records.",
        ],
      },
      {
        title: "Real screenshots from the launch",
        description: [
          "The screenshots show Syah in a sponsored placement above the Udaipur restaurant listings and while a traveller browses another restaurant page. The advertising dashboard records delivery and clicks; these are not confirmed reservations.",
        ],
        lists: [
          "<b>Sponsored placement on TripAdvisor:</b> Syah's sponsored placement shown above another restaurant's listing. This illustrates paid advertising visibility, not organic #1 ranking.",
          "<b>Initial advertising performance:</b> 4,567 delivered impressions, 31 clicks and 0.68% CTR, from 42,252 booked impressions. Delivery indicator: Awaiting Data.",
          "<b>Screenshot source:</b> Supplied by the campaign team on 16 October 2026 and cropped for readability.",
        ],
      },
      {
        title: "Early traction, with the foundation to measure bookings",
        description: [
          "The launch confirms delivery of paid visibility and visitor clicks. The larger business opportunity lies in linking these clicks to qualified enquiries and eventually confirmed reservations.",
        ],
        lists: [
          "<b>Sponsored presence established:</b> Syah's paid placement appeared during TripAdvisor restaurant browsing.",
          "<b>4,567 impressions delivered:</b> Initial campaign visibility recorded in the dashboard.",
          "<b>31 clicks generated:</b> Early platform engagement; clicks are not leads or bookings.",
          "<b>Connected operational setup:</b> Landing page, Eazotel, GA and Search Console in place for measurement and follow-up.",
          "<b>What happens next:</b> As the campaign runs, evaluate landing-page engagement, verified enquiries, qualified leads, cost per enquiry, confirmed reservations and booking revenue. Add those metrics only when cross-checked against Eazotel and reservation records.",
        ],
      },
      {
        title: "Clear attribution matters",
        description: [
          "<b>Advertising metrics:</b> Impressions, clicks and CTR are taken from the supplied TripAdvisor advertising dashboard screenshot shared in October 2026. <b>Delivery:</b> The screenshot shows 42,252 booked impressions, of which 4,567 were delivered at the time captured. <b>Website/CRM:</b> Google Analytics, Search Console and the Eazotel dashboard are included in the implementation, but conversion totals and direct booking revenue were not included in the supplied evidence. <b>Ranking:</b> The 30 November listing screenshot confirms #5 of 961 restaurants; the starting #9 rank is team-reported. The separate paid placement is not an organic ranking result, and causation has not been established.",
        ],
        lists: [
          "<b>Publishing checklist — complete when data is available:</b> Add the actual campaign spend, outbound clicks verified in Analytics, enquiry totals verified in Eazotel, confirmed reservations, revenue and screenshots of the reservation page/dashboard. Use these to update the case study's results section over time.",
        ],
      },
    ],
    cta: {
      eyebrow: "Turn Visibility Into Measurable Demand",
      title: "Want results like these for your hotel or restaurant?",
      description:
        "Connect restaurant advertising, high-converting landing pages, analytics and guest enquiry management with Fielmente and Eazotel.",
      label: "Get a Consultation",
    },
  },
  {
    slug: "anand-vardhan-resort",
    metaData: {
      title: "Hotel SEO Case Study: Anand Vardhan Resorts | Fielmente",
      description:
        "See the keyword strategy and SEO improvements behind Anand Vardhan Resorts' visibility gains, including methodology and search outcomes.",
    },
    className: "object-contain",
    img: "/avr-logo.png",
    hotelImg: "/abt2.webp",
    title: "SEO Success Story for Anand Vardhan Resorts",
    // Short summary for the banner and case-study cards; the full objective is in the "Objective" section.
    description:
      "How Fielmente's SEO took Anand Vardhan Resorts to the first page of Google for vegetarian and wellness resort searches in Naggar and Manali within two months.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Anand Vardhan Resorts",
          "<b>Location:</b> Manali, Himachal Pradesh, India",
          "<b>USP:</b> Pure vegetarian dining, wellness-focused hospitality, and a tranquil resort experience in the scenic Himalayan region.",
        ],
      },
      {
        title: "Objective",
        description: [
          "Anand Vardhan Resorts aimed to improve its organic visibility for niche, high-intent keywords related to vegetarian resorts in Naggar and Manali, wellness resorts in Himachal Pradesh, and pure vegetarian resort options. The goal was to attract targeted traffic from travelers searching for vegetarian-friendly and wellness-oriented stays in the region.",
        ],
      },
      {
        title: "Challenges",
        lists: [
          "• Low visibility for target keywords",
          "• Strong competition from established hospitality brands",
        ],
      },
      {
        title: "Our SEO Approach",
        lists: [
          "<b>1. Keyword Strategy & Mapping -</b> Identified high-volume, intent-based terms and mapped them to relevant pages.",
          "<b>2. On-Page Optimization -</b> Enhanced meta tags, headings, and descriptions to target high-priority keywords.",
          "<b>3. Content Optimization -</b> Created and refined landing page and blog content to capture both short-tail and long-tail keyword traffic.",
          "<b>4. Local SEO Enhancements -</b> Optimized Google Business Profile and encouraged guest reviews highlighting ‘vegetarian’ and ‘wellness’ features.",
          "<b>5. Technical SEO Fixes -</b> Improved site speed, mobile responsiveness, and URL structure for better indexing.",
        ],
      },
      {
        title: "Results in Just 2 Months",
        lists: [
          "• #1 for “veg resort in Naggar Himachal”",
          "• #1 for “pure veg resort in Naggar”",
          "• #2 for “veg resort in Naggar”",
          "• #2 for “veg resort in Himachal Naggar”",
          "• #3 for “Manali wellness resort”",
          "• #4 for “wellness resorts Manali Himachal Pradesh”",
          "• #5 for “wellness resort in Manali”",
        ],
      },
      {
        title: "Impact",
        lists: [
          "• Increased organic traffic from highly targeted audiences",
          "• Enhanced booking inquiries from organic search.",
          "• Stronger brand presence in competitive search categories.",
        ],
      },
      {
        title: "Conclusion",
        description: [
          "Fielmente’s targeted SEO strategy helped Anand Vardhan Resorts achieve significant visibility gains in just two months, positioning them as a leading choice for vegetarian and wellness travelers in Himachal Pradesh.",
        ],
      },
      {
        title: "Next Steps",
        lists: [
          "• Expand content for ‘near me’ and seasonal travel keywords.",
          "• Continue building authority with backlinks.",
          "• Leverage ranking success in paid campaigns to boost bookings.",
        ],
      },
    ],
  },
  {
    // Full story (Google Ads, Meta, SEO, Google Maps, content, Eazotel chatbot and WhatsApp), Jun 2025 – Dec 2026.
    // Visual sections: ./NaturovilleStory.tsx. Marketing metrics only, agreed with the client: no revenue or booking figures.
    slug: "naturoville-wellness-resort",
    metaData: {
      title: "Wellness Resort Marketing Case Study: Naturoville, Rishikesh | Fielmente",
      description: "How Fielmente and Eazotel grew Naturoville Wellness Resort's enquiries 85% and took it to #1 on Google Maps for Rishikesh naturopathy searches.",
    },
    className: "object-contain",
    img: "/clientsLogo/naturoville.png",
    hotelImg: "/case-study/naturoville/shirodhara.webp",
    hotelImgAlt: "Shirodhara therapy at Naturoville Wellness Resort",
    title: "Full-Funnel Case Study: Naturoville Wellness Resort",
    description: "18 months of Google and Meta ads, SEO, Google Maps, content, chatbot and WhatsApp for a 23-acre Ayurveda resort near Rishikesh: enquiries up 85% and #1 on Maps.",
    metrics: [
      { label: "Enquiries a month", value: "647", note: "up from about 350 before us (+85%)" },
      { label: "Enquiries logged", value: "10,822", note: "Jul 2025 – Dec 2026, every channel" },
      { label: "Cost per Google Ads conversion", value: "₹188", note: "264 conversions in 5 days after the relaunch" },
      { label: "Google Maps position", value: "#1", note: "naturopathy centre in rishikesh; wellness retreat in uttarakhand" },
      { label: "Map searches in the top 5", value: "7 of 8", note: "up from 1 of 8 when we started" },
      { label: "Backlinks built", value: "3,094", note: "to the website and the Google profile" },
      { label: "Domain Authority", value: "20", note: "up from 16" },
      { label: "People reached on Meta in 30 days", value: "13 lakh", note: "at ₹5.73 per 1,000 impressions" },
    ],
    metricsNote: "Enquiries and sources come from Naturoville’s own reservations tracker and include every channel, not only ads. Enquiries are not confirmed bookings.",
    monthly: [
      { month: "2025-01", enquiries: 251 },
      { month: "2025-02", enquiries: 405 },
      { month: "2025-03", enquiries: 294 },
      { month: "2025-04", enquiries: 277 },
      { month: "2025-05", enquiries: 382 },
      { month: "2025-06", enquiries: 492 },
      { month: "2025-07", enquiries: 286 },
      { month: "2025-08", enquiries: 814 },
      { month: "2025-09", enquiries: 726 },
      { month: "2025-10", enquiries: 652 },
      { month: "2025-11", enquiries: 612 },
      { month: "2025-12", enquiries: 736 },
      { month: "2026-01", enquiries: 744 },
      { month: "2026-02", enquiries: 521 },
      { month: "2026-03", enquiries: 898 },
      { month: "2026-04", enquiries: 751 },
      { month: "2026-05", enquiries: 680 },
      { month: "2026-06", enquiries: 727 },
      { month: "2026-07", enquiries: 537 },
      { month: "2026-08", enquiries: 598 },
      { month: "2026-09", enquiries: 374 },
      { month: "2026-10", enquiries: 422 },
      { month: "2026-11", enquiries: 562 },
    ],
    monthlyHighlightFrom: "2025-08",
    monthlySubtitle: "Enquiries per month from every channel (chatbot, WhatsApp, phone, forms and Meta), as logged by the resort's reservations team.",
    monthlyNote: "Source: Naturoville reservations team’s enquiry tracker, all channels, Jan 2025 – Nov 2026. January to June 2025 is before Fielmente (about 350 a month); July 2025 was the changeover. Highlighted months average 647.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Naturoville Wellness Resort and Cabanas by the Pool",
          "<b>Location:</b> Haridwar–Dehradun road, near Rishikesh, Uttarakhand, India",
          "<b>Services:</b> Google Ads, Meta Ads, SEO, Google Maps and local citations, social media, shoots and influencers, landing pages, Eazotel chatbot and WhatsApp",
          "<b>Period:</b> June 2025 to December 2026",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "Enquiries and their sources come from the resort’s own reservations tracker, so they include every channel and the reservations team’s work, not only ads. Google Ads figures come from the account and our review calls; Google Maps positions were checked by our team; Domain Authority and organic visits are SEO-tool estimates. Enquiries are not confirmed bookings, and no revenue or booking figures are published here.",
        ],
      },
    ],
  },
  {
    slug: "naturoville-google-ads",
    metaData: {
      title: "Google Ads Case Study: Naturoville Wellness Resort",
      description: "How Fielmente grew Naturoville Wellness Resort's Google Ads enquiries 9.5× on nearly the same budget and cut cost per enquiry by 89%.",
    },
    className: "object-contain",
    img: "/clientsLogo/naturoville.png",
    // The client's website, built by us (from /our-work/). Swap for a property photo when available.
    hotelImg: "/our-work/sites/naturovillewellnessresort-com.webp",
    title: "Google Ads Case Study: Naturoville Wellness Resort",
    monthly: [
      { month: "2024-10", enquiries: 157, cpe: 1451 },
      { month: "2024-11", enquiries: 126, cpe: 1809 },
      { month: "2024-12", enquiries: 93, cpe: 2430 },
      { month: "2025-01", enquiries: 189, cpe: 1206 },
      { month: "2025-02", enquiries: 428, cpe: 533 },
      { month: "2025-03", enquiries: 543, cpe: 420 },
      { month: "2025-04", enquiries: 500, cpe: 455 },
      { month: "2025-05", enquiries: 496, cpe: 466 },
      { month: "2025-06", enquiries: 443, cpe: 461 },
      { month: "2025-07", enquiries: 2, cpe: 13415 },
      { month: "2025-08", enquiries: 956, cpe: 208 },
      { month: "2025-09", enquiries: 1349, cpe: 209 },
      { month: "2025-10", enquiries: 989, cpe: 232 },
      { month: "2025-11", enquiries: 832, cpe: 257 },
      { month: "2025-12", enquiries: 719, cpe: 338 },
      { month: "2026-01", enquiries: 899, cpe: 386 },
      { month: "2026-02", enquiries: 707, cpe: 357 },
      { month: "2026-03", enquiries: 913, cpe: 361 },
      { month: "2026-04", enquiries: 1768, cpe: 174 },
      { month: "2026-05", enquiries: 1012, cpe: 240 },
      { month: "2026-06", enquiries: 1208, cpe: 219 },
      { month: "2026-07", enquiries: 882, cpe: 282 },
      { month: "2026-08", enquiries: 929, cpe: 287 },
      { month: "2026-09", enquiries: 2678, cpe: 77 },
    ],
    monthlyHighlightFrom: "2026-04",
    monthlyNote: "Source: Naturoville Google Ads account, Oct 2024 to Sep 2026. July 2025 shows almost no tracked enquiries. Highlighted months are the period compared in this case study (Apr–Sep 2026).",
    description: "Naturoville was already spending over ₹2 lakh a month on Google Ads, but each enquiry cost more than ₹1,500 and fewer than 2 in 100 clicks became a conversation.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Naturoville Wellness Resort",
          "<b>Location:</b> Rishikesh–Dehradun, Uttarakhand, India",
          "<b>Service:</b> Google Ads management, landing pages and conversion tracking",
          "<b>Period compared:</b> Jul–Dec 2024 vs Apr–Sep 2026 (six months each)",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "Naturoville is our largest Google Ads account and was already spending over ₹2 lakh a month in 2024 — but enquiries were thin. In the second half of 2024 each enquiry cost more than ₹1,500 and fewer than 2 in 100 clicks turned into a conversation. The spend was reaching people; the path from ad to enquiry was leaking.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Search-first structure -</b> 99% of spend in the last 12 months on high-intent wellness-retreat and therapy searches.",
          "<b>2. Dedicated landing pages -</b> One page per offer: therapies, programmes, resort stays, the pool cabana and destination weddings.",
          "<b>3. Three enquiry routes on every page -</b> WhatsApp, call and Book Now, each tracked as its own conversion.",
          "<b>4. Conversion tracking -</b> Set up so bidding optimises toward real enquiries, not page views.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• Enquiries per month: 149 → 1,416 (9.5×)",
          "• Cost per enquiry: ₹1,543 → ₹177 (−89%)",
          "• Click-to-enquiry rate: 1.6% → 19.3%",
          "• Monthly budget: +9% — essentially flat",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "All figures come from the client's Google Ads account and are monthly averages over each period. An enquiry is a tracked call, WhatsApp chat, form submission or Book Now click into the booking engine; map-direction taps and page views are not counted. Enquiries are not confirmed bookings.",
        ],
      },
    ],
  },
  {
    slug: "hotel-green-castle-google-ads",
    metaData: {
      title: "Google Ads Case Study: Hotel Green Castle, Mussoorie",
      description: "How Fielmente took Hotel Green Castle from about 100 to over 1,000 Google Ads enquiries a month while cutting cost per enquiry 35%.",
    },
    className: "object-contain",
    img: "/clientsLogo/Hotel-Green-Castle.jpg",
    // TODO(Fielmente): replace with a photo of the property
    hotelImg: "/banner.jpg",
    title: "Google Ads Case Study: Hotel Green Castle, Mussoorie",
    description: "Scaling Google Ads in Mussoorie's crowded hotel market without the cost per enquiry blowing out.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Hotel Green Castle",
          "<b>Location:</b> Mussoorie, Uttarakhand, India",
          "<b>Service:</b> Google Ads management, landing pages and conversion tracking",
          "<b>Period compared:</b> Oct 2024 – Mar 2025 (first six months) vs Apr – Sep 2026",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "Mussoorie is one of the most crowded hotel markets in North India, and search demand swings hard between summer, long weekends and the off-season. The goal was to scale budget into peak demand without the cost per enquiry blowing out — the usual failure mode when a hotel simply raises its daily budget.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Search campaigns -</b> About 90% of spend on Mussoorie stay intent, with Performance Max added for reach at low cost.",
          "<b>2. Dedicated landing page -</b> Book Now, WhatsApp and a click-to-call number, each tracked.",
          "<b>3. Call tracking -</b> On ads and the page, so phone bookings count toward optimisation.",
          "<b>4. Seasonal scaling -</b> Budget pushed into peak months (Mar–Apr, Aug), which delivered the lowest cost per enquiry, ₹26–33.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• Enquiries per month: 106 → 1,005 (9.5×)",
          "• Cost per enquiry: ₹75 → ₹49 (−35%)",
          "• Clicks over six months: 4,218 → 36,450",
          "• Click-to-enquiry rate held at 15–16.5% while scaling",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "All figures come from the client's Google Ads account and are monthly averages over each period. An enquiry is a tracked call, WhatsApp chat, form submission or Book Now click into the booking engine; map-direction taps and page views are not counted. Enquiries are not confirmed bookings.",
        ],
      },
    ],
  },
  {
    slug: "naad-wellness-google-ads",
    metaData: {
      title: "Naad Wellness Google Ads Case Study | Fielmente",
      description: "Discover the Google Ads tracking, landing-page and campaign changes Fielmente used for Naad Wellness, with documented results.",
    },
    className: "object-contain",
    img: "/clientsLogo/naad-wellness.png",
    imgBg: "#110D3C",
    // The client's website, built by us (from /our-work/). Swap for a property photo when available.
    hotelImg: "/our-work/sites/naadwellness-in.webp",
    title: "Google Ads Case Study: Naad Wellness",
    monthly: [
      { month: "2024-11", enquiries: 14, cpe: 781 },
      { month: "2024-12", enquiries: 38, cpe: 716 },
      { month: "2025-01", enquiries: 59, cpe: 748 },
      { month: "2025-02", enquiries: 30, cpe: 1140 },
      { month: "2025-03", enquiries: 16, cpe: 2134 },
      { month: "2025-04", enquiries: 8, cpe: 1187 },
      { month: "2025-05", enquiries: 36, cpe: 681 },
      { month: "2025-07", enquiries: 14, cpe: 1511 },
      { month: "2025-08", enquiries: 27, cpe: 467 },
      { month: "2025-09", enquiries: 6, cpe: 1367 },
      { month: "2025-10", enquiries: 21, cpe: 572 },
      { month: "2025-11", enquiries: 22, cpe: 677 },
      { month: "2025-12", enquiries: 12, cpe: 1338 },
      { month: "2026-01", enquiries: 16, cpe: 1221 },
      { month: "2026-02", enquiries: 85, cpe: 513 },
      { month: "2026-03", enquiries: 691, cpe: 166 },
      { month: "2026-04", enquiries: 760, cpe: 184 },
      { month: "2026-05", enquiries: 486, cpe: 104 },
      { month: "2026-06", enquiries: 284, cpe: 113 },
      { month: "2026-07", enquiries: 445, cpe: 184 },
      { month: "2026-08", enquiries: 892, cpe: 153 },
      { month: "2026-09", enquiries: 332, cpe: 153 },
    ],
    monthlyHighlightFrom: "2026-03",
    monthlyNote: "Source: Naad Wellness Google Ads account, Nov 2024 to Sep 2026. No data for Jun 2025. Highlighted months are the period compared in this case study (Mar–Sep 2026).",
    description: "Steady ad traffic but very few enquiries — often under 30 a month at ₹700–2,000 each.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Naad Wellness",
          "<b>Location:</b> Kundli, Delhi NCR, India",
          "<b>Service:</b> Google Ads management, landing pages and conversion tracking",
          "<b>Period compared:</b> Nov 2024 – Jan 2026 (14 months) vs Mar – Sep 2026 (7 months)",
          "<b>Full story:</b> <a href=\"/case-study/naad-wellness/\" class=\"text-primary2 underline\">how the website, Eazotel CRM, Meta ads, SEO and content worked together</a>",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "For over a year Naad's ads brought steady traffic but very few enquiries — often under 30 a month at ₹700–2,000 each. A retreat close to Delhi should win on convenience, but the landing experience wasn't turning interest into conversations.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Landing page audit and rebuild -</b> Book Now and WhatsApp put front and centre.",
          "<b>2. Ad group review -</b> Budget concentrated where enquiries were actually coming from.",
          "<b>3. Lead capture in the Eazotel dashboard -</b> Cross-checked against the resort's guest records to measure lead-to-stay conversion.",
          "<b>4. Budget scaled from March 2026 -</b> With the click-to-enquiry rate holding above 20% every month since.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• Enquiries per month: 23 → 556 (24×)",
          "• Cost per enquiry: ₹906 → ₹156 (−83%)",
          "• Click-to-enquiry rate: 2.4% → 24.5%",
          "• 100% of spend on Search",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "All figures come from the client's Google Ads account and are monthly averages over each period. An enquiry is a tracked call, WhatsApp chat, form submission or Book Now click into the booking engine; map-direction taps and page views are not counted. Enquiries are not confirmed bookings.",
        ],
      },
    ],
  },
  {
    slug: "the-rudraksh-google-ads",
    metaData: {
      title: "Google Ads Case Study: The Rudraksh Himalayan Retreat",
      description: "How Fielmente took The Rudraksh from almost no tracked enquiries to 447 a month at ₹41 per enquiry with Google Ads.",
    },
    className: "object-contain",
    img: "/clientsLogo/rudraksh.png",
    // The client's website, built by us (from /our-work/). Swap for a property photo when available.
    hotelImg: "/our-work/sites/therudrakshretreat-com.webp",
    title: "Google Ads Case Study: The Rudraksh, A Himalayan Retreat",
    monthly: [
      { month: "2024-12", enquiries: 2, cpe: 4241 },
      { month: "2025-01", enquiries: 6, cpe: 1265 },
      { month: "2025-03", enquiries: 4, cpe: 692 },
      { month: "2025-04", enquiries: 164, cpe: 48 },
      { month: "2025-05", enquiries: 253, cpe: 59 },
      { month: "2025-06", enquiries: 285, cpe: 28 },
      { month: "2025-07", enquiries: 564, cpe: 31 },
      { month: "2025-08", enquiries: 279, cpe: 41 },
      { month: "2025-09", enquiries: 262, cpe: 51 },
      { month: "2025-10", enquiries: 541, cpe: 54 },
      { month: "2025-11", enquiries: 635, cpe: 39 },
      { month: "2025-12", enquiries: 741, cpe: 38 },
      { month: "2026-01", enquiries: 743, cpe: 35 },
    ],
    monthlyHighlightFrom: "2025-04",
    monthlyNote: "Source: The Rudraksh Google Ads account, Dec 2024 to Jan 2026 (the period this case study covers). No data for Feb 2025.",
    description: "Plenty of cheap clicks but almost no measurable enquiries — nothing for Google's bidding to learn from.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> The Rudraksh, A Himalayan Retreat",
          "<b>Location:</b> Tehri Garhwal, Uttarakhand, India",
          "<b>Service:</b> Google Ads management, landing pages and conversion tracking",
          "<b>Period compared:</b> Dec 2024 – Mar 2025 (launch) vs Apr 2025 – Jan 2026 (10 months)",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "A remote, family-run retreat with no big-brand recognition and a modest budget. In the first months, ads generated plenty of cheap clicks but almost no measurable enquiries — so there was nothing for Google's bidding to learn from.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Clean conversion tracking -</b> Book Now, Book Your Stay, calls and WhatsApp.",
          "<b>2. Search-led structure -</b> Over 99% of spend focused on high-intent stay searches.",
          "<b>3. Beyond the ads -</b> OTA listing audits, retreat brochures and in-room guest collateral.",
          "<b>4. Retreat programmes -</b> Since 2026, budget has shifted toward themed retreats — a higher-value, lower-volume enquiry.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• Enquiries per month: 4 → 447",
          "• Cost per enquiry: ₹1,570 → ₹41 (−97%)",
          "• Click-to-enquiry rate: 0.2% → 10.5%",
          "• 4,467 enquiries in 10 months",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "All figures come from the client's Google Ads account and are monthly averages over each period. An enquiry is a tracked call, WhatsApp chat, form submission or Book Now click into the booking engine; map-direction taps and page views are not counted. Enquiries are not confirmed bookings.",
        ],
      },
    ],
  },
  {
    slug: "ebc-mussoorie-google-ads",
    metaData: {
      title: "Google Ads Case Study: EBC Mussoorie | Fielmente",
      description: "How Fielmente grew EBC Mussoorie from about 11 to 449 direct Google Ads enquiries a month and cut cost per enquiry by 44%.",
    },
    className: "object-contain",
    img: "/clientsLogo/ebc.jpg",
    // The client's website, built by us (from /our-work/). Swap for a property photo when available.
    hotelImg: "/our-work/sites/ebcmussoorie-com.webp",
    title: "Google Ads Case Study: EBC Mussoorie",
    description: "Most of what Google counted as conversions were map taps — visibility, but few direct booking conversations.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> EBC Mussoorie",
          "<b>Location:</b> Mussoorie, Uttarakhand, India",
          "<b>Service:</b> Google Ads management, landing pages and conversion tracking",
          "<b>Period compared:</b> Sep 2023 – Dec 2024 vs Oct 2025 – Apr 2026 (peak season)",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "In EBC's early campaigns, most of what Google counted as conversions were Google Maps direction taps — useful visibility, but few direct booking conversations. The resort wanted enquiries it could close, not just visibility.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Structured Search campaigns -</b> 98% of spend in the last 12 months.",
          "<b>2. Dedicated landing page -</b> Book Your Stay / Book Your Mountain Escape, call and WhatsApp CTAs.",
          "<b>3. Seasonal scaling -</b> Budget scaled into the Oct–Apr season, when enquiries peaked at 736 a month (Dec 2025).",
          "<b>4. Occupancy-led budgets -</b> Spend eased back from May 2026 in line with the resort's occupancy.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• Direct enquiries per month: 11 → 449 (39×)",
          "• Cost per enquiry: ₹396 → ₹223 (−44%)",
          "• Click-to-enquiry rate: 1.5% → 15.6%",
          "• A three-year relationship, since Sep 2023",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "All figures come from the client's Google Ads account and are monthly averages over each period. An enquiry is a tracked call, WhatsApp chat, form submission or Book Now click into the booking engine; map-direction taps and page views are not counted. Enquiries are not confirmed bookings.",
        ],
      },
    ],
  },
  {
    slug: "mahabir-palace-social-media",
    metaData: {
      title: "Mahabir Palace Social Media Case Study, Kathmandu | Fielmente",
      description: "How Fielmente's Meta ads and a Nepali travel creator took Kathmandu hotel Mahabir Palace from about 50 to 44,600 accounts reached in two weeks.",
    },
    className: "object-contain",
    img: "/clientsLogo/mahabir-palace.png",
    hotelImg: unsplash("photo-1605640840605-14ac1855827b"),
    hotelImgAlt: "Boudhanath Stupa and the rooftops of Kathmandu",
    title: "Social Media Case Study: Mahabir Palace, Kathmandu",
    description: "A Kathmandu hotel that Instagram showed to about 50 people a fortnight, until the ads and a creator partnership went live.",
    metrics: [
      { label: "Accounts reached in two weeks", value: "44,600", note: "18–31 July 2022, up from about 50" },
      { label: "Accounts engaged", value: "224", note: "Same fortnight, up from 1" },
      { label: "Followers in July 2022", value: "+36%", note: "To 116 followers" },
      { label: "Meta ads running", value: "6", note: "With 25 stories and 5 posts" },
    ],
    metricsNote: "Source: Mahabir Palace Instagram Insights for 18–31 July 2022, compared with 4–17 July. Reach counts unique accounts that saw the content, not bookings.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Mahabir Palace",
          "<b>Location:</b> Kathmandu, Nepal",
          "<b>Category:</b> Hotel with a restaurant and bar, conference hall and health club",
          "<b>Service:</b> Instagram and Facebook management, Meta ads, influencer marketing",
          "<b>Started:</b> July 2022",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "Mahabir Palace has rooms, a restaurant and bar, a conference hall, a health club and a jacuzzi, but on social media it was close to invisible. In early July 2022 Instagram showed the hotel to about 50 accounts a fortnight, and almost nobody engaged. The budget was small, so every rupee had to reach people planning a stay in Kathmandu.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Meta ads -</b> Six ads running at once on Instagram and Facebook, aimed at travellers planning a Kathmandu trip.",
          "<b>2. A creator partnership -</b> A collaboration with the Nepal travel page Roaming Around Nepal, which publishes on TikTok, YouTube and Instagram.",
          "<b>3. Daily stories -</b> 25 stories and 5 posts in the launch fortnight, showing the rooms, food and facilities.",
          "<b>4. One look and voice -</b> Every post and ad in the same style, so the hotel is recognisable from one scroll to the next.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• Accounts reached in a fortnight: about 50 → 44,600",
          "• Accounts engaged: 1 → 224",
          "• Followers up 36% across July 2022",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "All figures come from the hotel's Instagram Insights for 4–31 July 2022, saved in our records at the time. Reach counts unique accounts that saw the content; it measures awareness, not bookings. We do not have booking figures from this period to publish.",
        ],
      },
    ],
  },
  {
    slug: "hotel-platinum-shravasti-social-media",
    metaData: {
      title: "Hotel Platinum Shravasti Social Media Case Study | Fielmente",
      description: "How Fielmente took Hotel Platinum Shravasti's Instagram from about 60 to 56,100 accounts reached in 90 days, and tripled its followers.",
    },
    className: "object-contain",
    img: "/clientsLogo/hotel-platinum-shravasti.png",
    hotelImg: unsplash("photo-1667883643074-31b942669d08"),
    hotelImgAlt: "Buddha statue at a Buddhist pilgrimage site",
    title: "Social Media Case Study: Hotel Platinum, Shravasti",
    description: "A hotel in a Buddhist pilgrimage town whose Instagram reached about 60 people in three months.",
    metrics: [
      { label: "Accounts reached in 90 days", value: "56,100", note: "May–July 2022, up from about 60" },
      { label: "Accounts engaged", value: "939", note: "Up from 2 in the previous 90 days" },
      { label: "Followers", value: "226", note: "+222% in 90 days" },
      { label: "Content published", value: "103", note: "39 posts, 52 stories, 12 reels" },
    ],
    metricsNote: "Source: Hotel Platinum Shravasti Instagram Insights for 3 May – 31 July 2022, compared with 2 February – 2 May. Reach counts unique accounts, not bookings.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Hotel Platinum Shravasti",
          "<b>Location:</b> Shravasti, Uttar Pradesh, India",
          "<b>Category:</b> Hotel with a restaurant, in a Buddhist pilgrimage town",
          "<b>Service:</b> Instagram management and content",
          "<b>Period:</b> May – July 2022",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "Shravasti draws Buddhist pilgrims and tour groups from across Asia, but Hotel Platinum's Instagram was dormant. Between February and early May 2022 it reached about 60 accounts and had around 70 followers, so the hotel was missing from the place many travellers now check before they book.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Profile and content plan -</b> A clear profile and a calendar built around the rooms, the restaurant and the town's pilgrimage sites.",
          "<b>2. A steady rhythm -</b> 39 posts, 52 stories and 12 reels in 90 days.",
          "<b>3. Reels first -</b> Short videos to reach people who did not follow the account yet.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• Accounts reached in 90 days: about 60 → 56,100",
          "• Accounts engaged: 2 → 939",
          "• Followers: about 70 → 226 (+222%)",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "All figures come from the hotel's Instagram Insights for 3 May – 31 July 2022, compared with the 90 days before, saved in our records at the time. Reach peaked in May and June; July alone reached 3,612 accounts. Reach measures awareness, not bookings.",
        ],
      },
    ],
  },
  {
    slug: "zar-e-biryani-social-media",
    metaData: {
      title: "Zar-e-Biryani Social Media Case Study, Gandhinagar | Fielmente",
      description: "How Fielmente's content, offers and festive campaigns reached 119,000 accounts in 90 days for Gandhinagar biryani house Zar-e-Biryani.",
    },
    className: "object-contain",
    img: "/clientsLogo/zar-e-biryani.png",
    imgBg: "#000000",
    hotelImg: unsplash("photo-1697155406055-2db32d47ca07"),
    hotelImgAlt: "A pot of biryani",
    title: "Social Media Case Study: Zar-e-Biryani, Gandhinagar",
    description: "A biryani house up against every other biryani on Swiggy and Zomato, needing people to order it by name.",
    metrics: [
      { label: "Accounts reached in 90 days", value: "119,000", note: "May–July 2022" },
      { label: "Accounts engaged", value: "931", note: "Same 90 days" },
      { label: "New followers", value: "+120", note: "More than the 90 days before" },
      { label: "Content published", value: "88", note: "53 posts, 29 stories, 6 reels" },
    ],
    metricsNote: "Source: Zar-e-Biryani Instagram Insights for 3 May – 31 July 2022. Two paid ads ran in the period. Reach is awareness, not orders.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Zar-e-Biryani",
          "<b>Location:</b> Gandhinagar, Gujarat, India",
          "<b>Category:</b> Lucknowi and Hyderabadi biryani: dine-in, takeaway, and delivery on Swiggy and Zomato",
          "<b>Service:</b> Social media, ads, festive campaigns, menu design",
          "<b>Working together:</b> 2022 – 2025",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "On Swiggy and Zomato, every biryani looks alike in a list. Zar-e-Biryani needed people in Gandhinagar and Ahmedabad to know its Lucknowi and Hyderabadi biryanis by name, then order them or come to the outlet.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. A content plan -</b> Biryani-first posts and reels, every caption pointing to Swiggy, Zomato or a direct phone order.",
          "<b>2. Offers people could act on -</b> 15% off dine-in and takeaway, and gift vouchers at the Gandhinagar outlet.",
          "<b>3. Festive campaigns -</b> Diwali, Gujarati New Year and Christmas creatives.",
          "<b>4. Menu design -</b> A redesigned menu in 2025.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• 119,000 accounts reached in 90 days",
          "• 931 accounts engaged",
          "• 120 more new followers than the 90 days before",
          "• A three-year working relationship, 2022 to 2025",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "Reach, engagement and follower figures come from the restaurant's Instagram Insights for 3 May – 31 July 2022, saved in our records at the time. Reach measures awareness, not orders; Swiggy and Zomato order data was not part of this report.",
        ],
      },
    ],
    cta: FNB_CTA,
  },
  {
    slug: "desi-bar-grill-social-media",
    metaData: {
      title: "Desi Bar & Grill Case Study, Mississauga | Fielmente",
      description: "How Fielmente rebuilt Desi Bar & Grill's social media and Google listing in Mississauga: reach up 258% to about 158,000 accounts.",
    },
    className: "object-contain",
    img: "/clientsLogo/desi-bar-grill.png",
    hotelImg: unsplash("photo-1785369608209-caeed2ba78bb"),
    hotelImgAlt: "The Mississauga skyline",
    title: "Social Media & Local SEO Case Study: Desi Bar & Grill, Mississauga",
    description: "An Indian restaurant in one of Canada's most crowded Indian-food markets, with low footfall and almost no online presence.",
    metrics: [
      { label: "Account reach", value: "158K", note: "+258% on the period before" },
      { label: "Impressions", value: "+190%" },
      { label: "Profile visits", value: "+110%" },
      { label: "Followers", value: "+30%" },
    ],
    metricsNote: "Source: Instagram insights in our results report to Desi Bar & Grill, compared with the period before Fielmente started. Reach counts accounts, not covers or orders.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Desi Bar & Grill",
          "<b>Location:</b> Mississauga, Ontario, Canada",
          "<b>Category:</b> North Indian restaurant and bar",
          "<b>Service:</b> Social media, Google listing, local SEO, review management",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "Mississauga, next to Toronto, has dozens of Indian restaurants. Desi Bar & Grill's food was good, but footfall was low and it had almost no online presence: no social pages, no photos on Google, few reviews and none of them answered.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Social pages from scratch -</b> New profiles and monthly campaigns, planned from market research to reach the Indian community and non-Indian diners.",
          "<b>2. Google listing rebuild -</b> Photos, details and review replies, and the listing checked on Canadian delivery apps.",
          "<b>3. Local SEO -</b> Link building and listing work to rank for Indian food searches nearby.",
          "<b>4. A Punjabi identity -</b> Bollywood and Punjabi music and visual cues in the content and the dining room, to match the North Indian menu.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• Account reach up 258%, to about 158,000",
          "• Impressions up 190%",
          "• Profile visits up 110%",
          "• Followers up 30%",
          "• The restaurant has since opened a second branch",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "Figures come from the Instagram insights in our results report to the restaurant, comparing the campaign period with the period before we started. Reach and impressions measure awareness, not covers or revenue; we do not hold the restaurant's sales data.",
        ],
      },
    ],
    cta: FNB_CTA,
  },
  {
    slug: "doner-gyros-chandkheda-branding",
    metaData: {
      title: "Döner & Gyros Chandkheda Case Study | Fielmente",
      description: "Menu design, Google Business Profile, influencers and a reels campaign that reached 497,000 accounts for Döner & Gyros in Chandkheda, Ahmedabad.",
    },
    className: "object-contain",
    img: "/clientsLogo/D&G-logo-03-1.png",
    hotelImg: unsplash("photo-1633321702518-7feccafb94d5"),
    hotelImgAlt: "A doner wrap",
    title: "Branding & Social Media Case Study: Döner & Gyros, Chandkheda",
    description: "A franchise outlet in a crowded fast-food market, building local awareness from the menu board up.",
    metrics: [
      { label: "Reach of one reels campaign", value: "497K", note: "Targeted Instagram reels, early 2023" },
    ],
    metricsNote: "Source: Instagram ad results for the reels campaign. Reach is awareness, not orders.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Döner & Gyros (franchise outlet)",
          "<b>Location:</b> Chandkheda, Ahmedabad, Gujarat, India",
          "<b>Category:</b> Quick-service doner and gyros",
          "<b>Service:</b> Menu design, Google Business Profile, social media, influencer marketing, paid reels",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "Chandkheda has no shortage of fast food. The outlet needed local people to know it was there, recognise the brand and choose it, with an online presence to match.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Display menu -</b> A menu board designed around the brand's position: quality ingredients, freshly prepared.",
          "<b>2. Google Business Profile -</b> Profile optimisation and local listings, so the outlet shows up in nearby searches.",
          "<b>3. Content and influencers -</b> A content plan and collaborations with local creators.",
          "<b>4. Paid reels -</b> A targeted reels campaign for the area around the outlet.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• One reels campaign reached 497,000 targeted accounts",
          "• Followers and engagement grew with the content and influencer work",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "Reach comes from the Instagram ad results for the reels campaign in early 2023. It measures how many accounts saw the reels, not orders; we do not hold the outlet's sales data.",
        ],
      },
    ],
    cta: FNB_CTA,
  },
  // {
  //   slug: "north-wind-57",
  //   // img: "/home/client.png",
  //   img: "/north-wind.png",
  //   title: "North Wind 57",
  //   description:
  //     "North Wind 57 aimed to rank at the top for competitive hotel and resort keywords related to Bir and Bir Billing, increase organic visibility in Google Hotel Pack results, and attract more direct bookings from",
  // },
  {
    slug: "wabi-sabi-resort",
    metaData: {
      title: "Wabi Sabi Resort Case Study: Branding & SEO | Fielmente",
      description: "How Fielmente built Wabi Sabi Resort's brand identity in Igatpuri and grew its website from 38 to 1,500+ backlinks, with 19 of 21 target keywords ranking.",
    },
    className: "object-contain",
    img: "/clientsLogo/wabi-sabi.png",
    hotelImg: unsplash("photo-1593202233212-6d7e5398bc69"),
    hotelImgAlt: "Green hills of Igatpuri in the monsoon",
    title: "Branding & SEO Case Study: Wabi Sabi Resort, Igatpuri",
    description: "A new nature resort in Igatpuri that needed a brand guests remember and a website Google could find.",
    metrics: [
      { label: "Target keywords ranking", value: "19 of 21", note: "July 2024" },
      { label: "Organic visits a month", value: "1,000", note: "Up from 750 the month before" },
      { label: "Domain authority", value: "11", note: "From 1 at the start" },
      { label: "Backlinks", value: "1,500+", note: "From 38 at the start" },
    ],
    metricsNote: "Source: Fielmente's SEO report for Wabi Sabi Resort, 26 July 2024. Organic visits are website sessions from Google, not bookings.",
    data: [
      {
        title: "Overview",
        lists: [
          "<b>Brand:</b> Wabi Sabi Resort",
          "<b>Location:</b> Igatpuri, Maharashtra, India",
          "<b>Category:</b> Nature resort in the Western Ghats",
          "<b>Service:</b> Brand identity, on-property collateral, SEO, social media content, menu design",
          "<b>Working together:</b> since 2024",
        ],
      },
      {
        title: "The Challenge",
        description: [
          "Wabi Sabi is named after the Japanese idea of finding beauty in simplicity and imperfection. The resort sits among hills with more than 500 species of plants and trees, but it had no visual identity to carry that idea, and its new website had almost no search presence: a domain authority of 1 and 38 backlinks.",
        ],
      },
      {
        title: "What We Did",
        lists: [
          "<b>1. Brand identity -</b> Logo, a deep teal and sand palette, typefaces and a brand pattern, set out in brand guidelines.",
          "<b>2. On-property collateral -</b> Room-number signs, key cards, water bottles, toiletries, the menu and a guest feedback form, all in the same system.",
          "<b>3. SEO -</b> Keyword research for Igatpuri stays, on-page fixes, site speed and backlink building, reported every month.",
          "<b>4. Social content -</b> Seasonal reels, from monsoon getaways to corporate retreats.",
        ],
      },
      {
        title: "Results",
        lists: [
          "• 19 of 21 target keywords ranking on Google",
          "• Organic visits a month: 750 → 1,000",
          "• Domain authority: 1 → 11; page authority: 10 → 27",
          "• Backlinks: 38 → 1,500+",
          "• SEO score 100 and a mobile speed score of 78",
          "• All organic traffic from non-brand searches, now including the Igatpuri region",
        ],
      },
      {
        title: "How We Measured",
        description: [
          "Figures come from Fielmente's SEO report dated 26 July 2024, which tracks keyword rankings, Google Analytics traffic and backlinks from the start of the project. Domain and page authority are third-party scores, not Google's. Organic visits are not bookings.",
        ],
      },
    ],
  },
];
