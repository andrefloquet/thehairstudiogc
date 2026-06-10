import Image from "next/image";
import Link from "next/link";
import { PHONE_HREF } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative grid min-h-screen items-center gap-12 overflow-hidden px-[clamp(20px,5vw,72px)] pt-[132px] pb-[70px] max-[950px]:grid-cols-1 max-[950px]:pt-[120px] min-[951px]:grid-cols-[1.02fr_0.98fr] max-[620px]:gap-7">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_20%,rgba(199,168,135,0.45),transparent_32%),radial-gradient(circle_at_85%_12%,rgba(255,255,255,0.9),transparent_24%)]"
      />

      <div className="max-w-[720px]">
        <p className="mb-3.5 text-xs font-extrabold tracking-[0.18em] text-caramel uppercase">
          Robina • Gold Coast • Appointment-only salon
        </p>
        <h1 className="text-[clamp(48px,7vw,102px)] tracking-[-0.055em] max-[620px]:text-[46px]">
          Precision colour, expert cuts & hair that still feels like you.
        </h1>
        <p className="my-7 max-w-[620px] text-xl leading-[1.65] text-ink/76">
          A boutique Gold Coast hair studio focused on healthy colour, lived-in
          blondes, flattering cuts and personalised service in a calm,
          comfortable environment.
        </p>
        <div className="flex flex-wrap gap-[14px]">
          <Link
            href={PHONE_HREF}
            className="inline-flex items-center justify-center rounded-full bg-coffee px-[22px] py-4 font-extrabold text-white shadow-[0_14px_30px_rgba(52,38,31,0.22)] transition-[transform_0.25s_ease] hover:-translate-y-0.5"
          >
            Book by call or text
          </Link>
          <Link
            href="#results"
            className="inline-flex items-center justify-center rounded-full border border-coffee/12 bg-white/72 px-[22px] py-4 font-extrabold transition-[transform_0.25s_ease] hover:-translate-y-0.5"
          >
            View transformations
          </Link>
        </div>
        <div className="mt-[30px] flex max-w-[520px] items-center gap-[14px] rounded-3xl border border-white/65 bg-warm-white/82 p-[18px_20px] shadow-brand">
          <strong className="text-[30px] text-coffee">4.9★</strong>
          <span className="text-sm font-semibold text-ink/68">
            73 Google reviews • almost 100 five-star reviews across Google &
            Facebook
          </span>
        </div>
      </div>

      <div className="relative rotate-[1.5deg] overflow-hidden rounded-[42px] shadow-brand after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_45%,rgba(52,38,31,0.22))] max-[620px]:rotate-0 max-[620px]:rounded-[30px]">
        <Image
          src="/assets/Hero.jpg"
          alt="Beautiful styled blonde hair"
          width={800}
          height={760}
          className="h-[min(72vh,760px)] w-full object-cover"
          priority
        />
      </div>
    </section>
  );
}
