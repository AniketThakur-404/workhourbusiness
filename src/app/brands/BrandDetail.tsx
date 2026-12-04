import Link from "next/link";
import { workhourUrl, type CompanySlug } from "@/lib/company-sites";
import { businesses } from "../businesses/businesses";
import BrandHero from "./BrandHero";
import CompanyFrame from "./CompanyFrame";
import CompanySections from "./CompanySections";
import { getCompanyCatalog, servicePath, type CompanyService } from "./company-catalog";
import styles from "./CompanySite.module.css";

const employaaPracticeOverrides: Record<
  string,
  {
    title: string;
    headline: string;
    roles: string[];
    rubric: string;
  }
> = {
  "it-tech-staffing": {
    title: "Technology, Data & AI",
    headline: "Pre-vetted engineers, cloud architects, and AI specialists built for velocity.",
    roles: [
      "Full-Stack & Backend Engineers",
      "Cloud & DevOps Leads",
      "Data Scientists & AI/ML Engineers",
      "Product & QA Specialists",
    ],
    rubric: "Technical architecture screening, live problem-solving calibration, and sprint-readiness checks.",
  },
  "executive-search": {
    title: "Executive & CXO Search",
    headline: "Discreet, research-backed leadership search for pivotal business inflection points.",
    roles: [
      "Chief Technology & Product Officers",
      "VP Engineering & Heads of Sales",
      "Finance & Operations Directors",
      "Country & Regional Heads",
    ],
    rubric: "Leadership track-record mapping, board/founder alignment, and confidential headhunting.",
  },
  "contract-hiring": {
    title: "Contract & Temporary Staffing",
    headline: "On-demand workforce agility with full statutory payroll and compliance coverage.",
    roles: [
      "Project Delivery Specialists",
      "Finance & Compliance Analysts",
      "Seasonal & Peak Operations Teams",
      "Interim Functional Leads",
    ],
    rubric: "Immediate availability verification, compliance onboarding, and continuous performance oversight.",
  },
  "bulk-hiring": {
    title: "Bulk, Campus & RPO",
    headline: "High-volume, launch-ready hiring engines for multi-city teams and cohorts.",
    roles: [
      "Graduate & Campus Cohorts",
      "Customer Success & Inside Sales",
      "Multi-Site Operations Staff",
      "Embedded RPO Pods",
    ],
    rubric: "Standardized batch assessments, multi-channel sourcing, and coordinated group onboarding.",
  },
  "global-hiring": {
    title: "Global Remote & Gig Teams",
    headline: "Timezone-aligned international talent without cross-border entity complexity.",
    roles: [
      "Distributed Software Teams",
      "Global Support & Operations",
      "Fractional & Gig Specialists",
      "Cross-Border Consultants",
    ],
    rubric: "Cross-border contract structuring, local statutory compliance, and seamless remote onboarding.",
  },
};

export default function BrandDetail({ brand, service }: { brand: CompanySlug; service: CompanyService }) {
  const catalog = getCompanyCatalog(brand);
  const practice = brand === "employaa" ? employaaPracticeOverrides[service.id] : undefined;
  const displayTitle = practice?.title ?? service.title;
  const displayDescription = practice?.headline ?? service.description;
  const current = service.current ?? [];
  const photo = service.photo ?? service.image;
  const content = [...current, ...service.sections];
  const sections = content.length ? content : [{ title: displayTitle, paragraphs: [displayDescription] }];

  return (
    <CompanyFrame slug={brand} currentPath={servicePath(catalog.category, service.id)}>
      <BrandHero title={displayTitle} description={displayDescription} image={photo} label={catalog.tagline} compact>
        <Link className="button button-light" href={catalog.href}>Explore {catalog.label.toLowerCase()}</Link>
        <Link className={`text-link ${styles.bannerLink}`} href="/contact/">Contact us</Link>
      </BrandHero>
      <div className={styles.content}>
        <CompanySections sections={sections} />
        <div className={styles.contact}>
          <h2>Discuss {displayTitle}</h2>
          <div className={styles.actions}>
            <a className="button button-dark" href={`${workhourUrl}/contact/?company=${encodeURIComponent(businesses[brand].title)}`}>Contact Workhour Business ↗</a>
          </div>
        </div>
      </div>
    </CompanyFrame>
  );
}
