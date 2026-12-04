import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import ServiceSectionsExplorer from "./ServiceSectionsExplorer";
import { services, type ServiceSlug } from "./services";

export default function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const {
    title,
    description,
    image,
    illustration,
    lead,
    overview,
    sections,
    showSectionLinks,
  } = services[slug];

  return (
    <div className="review-page service-detail-page banner-page">
      <PageBanner
        title={title}
        description={description}
        image={image}
        parent={{ href: "/services/", label: "Services" }}
      />
      <div className="review-inner">
        <p className="service-lead">{lead}</p>
        <div className="service-detail-illustration">
          <Image
            {...illustration}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1455px) 88vw, 1280px"
          />
        </div>
        <section className="service-overview">
          <p className="eyebrow teal">Who it serves</p>
          <h2>Start with the people and goals.</h2>
          <p>{overview.audience}</p>
          <h3>How the work takes shape</h3>
          <p>{overview.process}</p>
          <h3>Practical benefits</h3>
          <p>{overview.benefits}</p>
        </section>
        <ServiceSectionsExplorer slug={slug} title={title} sections={sections} />
        <section className="services-contact">
          <p className="eyebrow teal">Next step</p>
          <h2>Explore the right service area.</h2>
          <p>
            Browse Workhour Business services and brands to identify a useful
            starting point.
          </p>
          <Link className="button button-dark" href="/contact/">
            Explore contact options <span aria-hidden="true">↗</span>
          </Link>
        </section>
        <nav className="service-switcher" aria-label="Other services">
          <Link href="/services/">All services</Link>
          {Object.entries(services)
            .filter(([otherSlug]) => otherSlug !== slug)
            .map(([otherSlug, service]) => (
              <Link href={`/services/${otherSlug}/`} key={otherSlug}>
                {service.title} <span aria-hidden="true">↗</span>
              </Link>
            ))}
        </nav>
      </div>
    </div>
  );
}
