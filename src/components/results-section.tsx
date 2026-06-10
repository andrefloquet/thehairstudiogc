import Link from "next/link";
import { GALLERY_IMAGES, PHONE_HREF } from "@/lib/constants";

export function ResultsSection() {
  return (
    <section
      id="results"
      className="px-[clamp(20px,5vw,72px)] py-24 max-[620px]:px-[18px] max-[620px]:py-[70px]"
    >
      <div className="mb-11 flex items-end justify-between gap-8 max-[950px]:block">
        <div className="max-w-[820px]">
          <p className="mb-3.5 text-xs font-extrabold tracking-[0.18em] text-caramel uppercase">
            Real salon results
          </p>
          <h2 className="text-[clamp(36px,4.7vw,68px)] tracking-[-0.045em]">
            Soft blondes, healthy shine and colour that photographs beautifully.
          </h2>
        </div>
        <Link
          href={PHONE_HREF}
          className="font-extrabold whitespace-nowrap text-caramel max-[950px]:mt-5 max-[950px]:inline-block"
        >
          Start with a free consultation →
        </Link>
      </div>

      <div className="[column-gap:18px] [columns:3_250px]">
        {GALLERY_IMAGES.map((image) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className="mb-[18px] w-full [break-inside:avoid] rounded-[28px] object-cover shadow-[0_18px_45px_rgba(52,38,31,0.12)]"
          />
        ))}
      </div>
    </section>
  );
}
