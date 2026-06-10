import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/mobile-nav";
import {
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_NAME,
} from "@/lib/constants";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link
        href="#top"
        className="site-header-brand"
        aria-label={`${SITE_NAME} home`}
      >
        <Image
          src="/assets/logo.jpg"
          alt="The HAIR Studio GC logo"
          width={42}
          height={42}
          className="size-[42px] rounded-full object-cover"
          priority
        />
        <span className="site-header-name">{SITE_NAME}</span>
      </Link>

      <nav className="site-header-nav" aria-label="Main navigation">
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="site-header-actions">
        <Link href={PHONE_HREF} className="header-cta">
          Call {PHONE_DISPLAY}
        </Link>
        <MobileNav />
      </div>
    </header>
  );
}
