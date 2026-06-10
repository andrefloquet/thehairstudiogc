import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer>
      <p>
        © 2026 The HAIR Studio GC. Boutique hair salon in Robina, Queensland.
      </p>
      <Link href={PHONE_HREF}>{PHONE_DISPLAY}</Link>
    </footer>
  );
}
