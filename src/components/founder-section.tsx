export function FounderSection() {
  return (
    <section className="px-[clamp(20px,5vw,72px)] py-24 max-[620px]:px-[18px] max-[620px]:py-[70px]">
      <div className="founder-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/founder.jpg" alt="Founder of The Hair Studio GC" />
        <div>
          <p className="eyebrow">Meet Jen</p>
          <h2>Experienced, down-to-earth and focused on your hair health.</h2>
          <p>
            Clients describe the salon as comfortable, friendly and personal —
            a place where expert advice and beautiful results come with a
            genuine relationship.
          </p>
        </div>
      </div>
    </section>
  );
}
