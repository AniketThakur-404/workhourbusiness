import { employaaServiceSlides, employaaServicesOverview } from "../businesses/employaa-presentation";
import ServiceCards from "./ServiceCards";
import styles from "./CompanySite.module.css";

const employaaCoreServices: Record<string, string> = {
  "tech-hiring": "Technology, Data & AI",
  "executive-search": "Executive & CXO Search",
  "contract-staffing": "Contract & Temporary Staffing",
  "bulk-hiring": "Bulk, Campus & RPO",
  "global-hiring": "Global Remote & Gig Teams",
};

export function EmployaaServiceIndex() {
  const { id, title } = employaaServicesOverview;
  const services = employaaServiceSlides
    .filter((slide) => slide.id in employaaCoreServices)
    .map((slide) => ({
      ...slide,
      title: employaaCoreServices[slide.id],
    }));

  return (
    <section className={styles.section} id={id}>
      <h2>{title}</h2>
      <ServiceCards category={id} services={services} showDescriptions={false} />
    </section>
  );
}
