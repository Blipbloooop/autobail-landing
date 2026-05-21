"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("autobail_cookie_consent");
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("autobail_cookie_consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("autobail_cookie_consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
      <div
        className="max-w-4xl mx-auto rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        style={{
          background: "var(--ab-ink)",
          border: "1px solid rgba(245,241,234,0.15)",
          boxShadow: "0 -4px 40px rgba(0,0,0,0.25)",
        }}
      >
        <div className="flex-1">
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--ab-cream)", opacity: 0.85 }}
          >
            🍪 Nous utilisons des cookies pour améliorer votre expérience et
            analyser notre trafic.{" "}
            <Link
              href="/cookies"
              className="underline underline-offset-2 hover:opacity-100"
              style={{ color: "var(--ab-cream)" }}
            >
              En savoir plus
            </Link>
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={decline}
            className="text-sm font-medium transition-opacity hover:opacity-100 cursor-pointer"
            style={{ color: "var(--ab-cream)", opacity: 0.55 }}
          >
            Refuser
          </button>
          <Button
            onClick={accept}
            size="sm"
            className="font-semibold cursor-pointer"
            style={{ background: "var(--ab-cream)", color: "var(--ab-ink)" }}
          >
            Accepter
          </Button>
        </div>
      </div>
    </div>
  );
}
