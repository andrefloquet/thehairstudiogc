import { STUDIO_FEATURES } from "@/lib/constants";

export function StudioSection() {
  return (
    <section
      id="studio"
      className="studio px-[clamp(20px,5vw,72px)] py-24 max-[620px]:px-[18px] max-[620px]:py-[70px]"
    >
      <div className="studio-image-stack">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="venue-main"
          src="/assets/venue/venue1.jpg"
          alt="The Hair Studio GC salon interior"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="venue-float"
          src="/assets/venue/venue2.jpg"
          alt="Boutique salon mirror and chair"
        />
      </div>

      <div className="studio-copy">
        <p className="eyebrow">The Robina studio</p>
        <h2>A calm, comfortable appointment-only space.</h2>
        <p>
          Conveniently located at Shop 62, 2 Arbour Avenue, Robina, the studio
          is easy to access with on-street parking and a loyal local following.
        </p>
        <div className="feature-list">
          {STUDIO_FEATURES.map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
