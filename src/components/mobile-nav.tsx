"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SMS_HREF,
} from "@/lib/constants";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const overlay =
    mounted &&
    createPortal(
      <>
        <button
          type="button"
          className={`mobile-nav-backdrop${open ? " is-open" : ""}`}
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        />

        <div
          id="mobile-nav-panel"
          className={`mobile-nav-panel${open ? " is-open" : ""}`}
          aria-hidden={!open}
        >
          <button
            type="button"
            className="mobile-nav-close"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <span />
            <span />
          </button>

          <nav className="mobile-nav-links">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mobile-nav-actions">
            <Link
              href={PHONE_HREF}
              className="btn primary"
              onClick={() => setOpen(false)}
            >
              Call {PHONE_DISPLAY}
            </Link>
            <Link
              href={SMS_HREF}
              className="btn secondary"
              onClick={() => setOpen(false)}
            >
              Text to book
            </Link>
          </div>
        </div>
      </>,
      document.body
    );

  return (
    <div className="mobile-nav">
      <button
        type="button"
        className={`mobile-nav-toggle${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>
      {overlay}
    </div>
  );
}
