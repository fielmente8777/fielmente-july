/** Tells Google Tag Manager a visitor clicked through to WhatsApp (Google Ads conversion). */
export function trackWhatsAppClick() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "click_whatsapp" });
}
