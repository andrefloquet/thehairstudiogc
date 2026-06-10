import Link from "next/link";
import { PHONE_HREF, SERVICE_MENU, SERVICES } from "@/lib/constants";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="px-[clamp(20px,5vw,72px)] py-24 max-[620px]:px-[18px] max-[620px]:py-[70px]"
    >
      <div className="section-heading centered">
        <p className="eyebrow">Services</p>
        <h2>Designed around your hair, not a generic menu.</h2>
        <p>
          Consultation-led hair services for colour, shape, shine and long-term
          hair health.
        </p>
      </div>

      <div className="service-grid grid gap-[18px] max-[620px]:grid-cols-1 max-[950px]:grid-cols-2 min-[951px]:grid-cols-4">
        {SERVICES.map((service) => (
          <article key={service.number}>
            <span>{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>

      <div className="services-menu">
        <div className="services-menu-header">
          <p className="eyebrow">Full menu</p>
          <h3>Everything we offer</h3>
        </div>
        <ul className="services-menu-list">
          {SERVICE_MENU.map((name) => (
            <li key={name}>
              <Link href={PHONE_HREF} className="services-menu-card">
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
