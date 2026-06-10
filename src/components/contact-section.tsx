import Link from "next/link";
import {
  ADDRESS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SMS_HREF,
} from "@/lib/constants";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="px-[clamp(20px,5vw,72px)] py-24 max-[620px]:px-[18px] max-[620px]:py-[70px]"
    >
      <div className="contact-card">
        <div>
          <p className="eyebrow">Book your appointment</p>
          <h2>
            Call or text {PHONE_DISPLAY} to book or arrange a free
            consultation.
          </h2>
          <p>{ADDRESS}</p>
          <div className="contact-actions">
            <Link className="btn primary" href={PHONE_HREF}>
              Call now
            </Link>
            <Link className="btn secondary" href={SMS_HREF}>
              Text to book
            </Link>
          </div>
        </div>

        <div className="hours-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/opening-hours.png"
            alt="The Hair Studio GC opening hours"
          />
          <p>Open today • Closes 9pm</p>
        </div>
      </div>
    </section>
  );
}
