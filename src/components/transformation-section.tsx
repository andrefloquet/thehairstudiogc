export function TransformationSection() {
  return (
    <section className="transformation px-[clamp(20px,5vw,72px)] py-24 max-[620px]:px-[18px] max-[620px]:py-[70px]">
      <div className="before-after-copy">
        <p className="eyebrow">Transformation focus</p>
        <h2>From colour correction to lived-in brightness.</h2>
        <p>
          Every transformation starts with understanding your hair history,
          current condition and ideal maintenance level — so the final result
          feels polished, wearable and healthy.
        </p>
      </div>

      <div className="before-after-grid">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/before-after/before1.webp"
            alt="Before hair transformation"
          />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/before-after/after1.webp"
            alt="After hair transformation"
          />
          <figcaption>After</figcaption>
        </figure>
        <figure className="wide">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/before-after/before-after-3.jpg"
            alt="Before and after hair transformation collage"
          />
          <figcaption>Colour journey</figcaption>
        </figure>
      </div>
    </section>
  );
}
