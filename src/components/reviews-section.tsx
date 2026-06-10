import { REVIEWS } from "@/lib/constants";

export function ReviewsSection() {
  return (
    <section className="px-[clamp(20px,5vw,72px)] py-24 max-[620px]:px-[18px] max-[620px]:py-[70px]">
      <div className="section-heading centered">
        <p className="eyebrow">Client love</p>
        <h2>Trusted by Robina locals.</h2>
      </div>

      <div className="grid gap-[18px] max-[620px]:grid-cols-1 max-[950px]:grid-cols-2 min-[951px]:grid-cols-3">
        {REVIEWS.map((review) => (
          <blockquote
            key={review.author}
            className="m-0 rounded-[28px] bg-white p-[30px] text-xl leading-[1.6] text-coffee shadow-[0_18px_45px_rgba(52,38,31,0.08)]"
          >
            &quot;{review.quote}&quot;
            <cite className="mt-[18px] block text-sm font-black not-italic text-caramel">
              — {review.author}
            </cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
