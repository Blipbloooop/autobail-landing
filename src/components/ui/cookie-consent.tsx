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
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm z-50 rounded-xl border border-border bg-card p-4 shadow-lg">
      <p className="text-sm text-muted-foreground mb-3">
        Nous utilisons des cookies pour améliorer votre expérience et analyser le trafic.{" "}
        <Link href="/cookies" className="underline hover:no-underline">
          En savoir plus
        </Link>
        .
      </p>
      <div className="flex gap-2">
        <Button size="sm" onClick={accept} className="flex-1 cursor-pointer">
          Accepter
        </Button>
        <Button size="sm" variant="outline" onClick={decline} className="flex-1 cursor-pointer">
          Refuser
        </Button>
      </div>
    </div>
  );
}
