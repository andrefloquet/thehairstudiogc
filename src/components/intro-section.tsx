export function IntroSection() {
  return (
    <section className="grid items-start gap-[52px] border-t border-coffee/8 px-[clamp(20px,5vw,72px)] py-24 max-[950px]:grid-cols-1 min-[951px]:grid-cols-[0.95fr_1.05fr] max-[620px]:px-[18px] max-[620px]:py-[70px]">
      <div>
        <p className="mb-3.5 text-xs font-extrabold tracking-[0.18em] text-caramel uppercase">
          Colour with care
        </p>
        <h2 className="text-[clamp(36px,4.7vw,68px)] tracking-[-0.045em]">
          A boutique salon where results and relationships come first.
        </h2>
      </div>
      <p className="text-lg leading-[1.75] text-ink/72">
        The Hair Studio GC. brings decades of experience, a deep understanding
        of hair health, and a thoughtful approach to every appointment. Whether
        you want a lived-in blonde, a full colour transformation or a fresh cut,
        your service is tailored to your features, lifestyle and maintenance
        goals.
      </p>
    </section>
  );
}
