"use client";

import Script from "next/script";
import { useEffect } from "react";

type Win = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

/**
 * Sends four separate, privacy-safe events: quote_start, whatsapp_click, phone_click, email_click.
 * Only the event name, the kind of link and the page path are sent. Never the link address (a WhatsApp
 * link can contain the enquiry text), form values, names, phone numbers or e-mail addresses.
 * Events go to window.dataLayer, and to gtag() when a Google tag is loaded (set NEXT_PUBLIC_GA_ID).
 */
function track(name: string, placement: string) {
  const w = window as Win;
  const params = { placement, page_path: window.location.pathname };
  (w.dataLayer = w.dataLayer || []).push({ event: name, ...params });
  w.gtag?.("event", name, params);
}

export default function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    let quoteStarted = false;
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const placement = a.closest("[data-track]")?.getAttribute("data-track") || "page";
      if (href.startsWith("tel:")) track("phone_click", placement);
      else if (href.startsWith("mailto:")) track("email_click", placement);
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("whatsapp_click", placement);
    };
    const onFocus = (ev: FocusEvent) => {
      if (quoteStarted) return;
      if ((ev.target as Element | null)?.closest?.("#enquiry-form")) {
        quoteStarted = true;
        track("quote_start", "enquiry_form");
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  if (!gaId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
    </>
  );
}
