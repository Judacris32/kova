"use client";

import { useEffect, useRef, useState } from "react";

const SYMBOLS = [
  { proName: "FX:GBPUSD", title: "GBP / USD" },
  { proName: "FX:EURUSD", title: "EUR / USD" },
  { proName: "FX:USDCAD", title: "USD / CAD" },
  { proName: "FX:EURGBP", title: "EUR / GBP" },
  { proName: "FX:GBPCAD", title: "GBP / CAD" },
  { proName: "FX:EURCAD", title: "EUR / CAD" },
];

const FALLBACK = ["GBP / USD 1.27", "EUR / USD 1.09", "USD / CAD 1.37", "EUR / GBP 0.85", "GBP / CAD 1.74", "EUR / CAD 1.49"];

/**
 * Live FX prices from TradingView's free ticker tape widget.
 * Until the widget loads (or if it is blocked), a static strip of sample rates shows instead.
 */
export function RatesTicker() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const host = ref.current;
    if (!host || host.querySelector("script")) return;
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: SYMBOLS,
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "adaptive",
      colorTheme: "light",
      locale: "en",
    });
    host.appendChild(script);
    const obs = new MutationObserver(() => {
      if (host.querySelector("iframe")) {
        setLive(true);
        obs.disconnect();
      }
    });
    obs.observe(host, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, []);

  return (
    <section aria-label="Exchange rates" className="relative overflow-hidden border-y border-mint-deep/10 bg-mint">
      <div className={live ? "opacity-100" : "pointer-events-none absolute inset-0 opacity-0"}>
        <div ref={ref} className="tradingview-widget-container">
          <div className="tradingview-widget-container__widget" />
        </div>
        <p className="px-5 pb-1 text-right text-[11px] font-medium text-midnight/70">
          Live prices by{" "}
          <a href="https://www.tradingview.com/" target="_blank" rel="noopener nofollow" className="underline hover:text-midnight">
            TradingView
          </a>
        </p>
      </div>
      {!live && (
        <div className="flex py-4">
          <div className="tabular flex w-max shrink-0 animate-marquee gap-12 whitespace-nowrap pr-12 text-[15px] font-semibold text-midnight">
            {[...FALLBACK, "Sample rates", ...FALLBACK, "Sample rates"].map((r, i) => (
              <span key={i} className="flex items-center gap-12">
                {r}
                <span aria-hidden="true">•</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
