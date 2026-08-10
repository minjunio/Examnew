import { useEffect, useRef } from "react";
import { STRIPE_PUBLISHABLE_KEY } from "@/lib/data/stripe";

/**
 * Renders Stripe's official buy-button web component.
 * Loads js.stripe.com/v3/buy-button.js once per page.
 */
export function StripeBuyButton({
  buyButtonId,
  className,
}: {
  buyButtonId: string;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (!document.querySelector("script[data-examhub-stripe-buy]")) {
      const s = document.createElement("script");
      s.src = "https://js.stripe.com/v3/buy-button.js";
      s.async = true;
      s.dataset.examhubStripeBuy = "1";
      document.body.appendChild(s);
    }
    loaded.current = true;

    const host = hostRef.current;
    if (!host) return;
    host.innerHTML = "";
    const el = document.createElement("stripe-buy-button");
    el.setAttribute("buy-button-id", buyButtonId);
    el.setAttribute("publishable-key", STRIPE_PUBLISHABLE_KEY);
    host.appendChild(el);
  }, [buyButtonId]);

  return (
    <div
      ref={hostRef}
      className={className ?? "w-full min-h-[44px] overflow-hidden"}
    />
  );
}
