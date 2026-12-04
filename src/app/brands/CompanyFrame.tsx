import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { workhourUrl, type CompanySlug } from "@/lib/company-sites";
import CompanyWordmark from "./CompanyWordmark";
import { businesses } from "../businesses/businesses";
import BrandNavigation from "./BrandNavigation";
import BrandMain from "./BrandMain";
import { getCompanyCatalog, leadersExtraPages, servicePath } from "./company-catalog";
import styles from "./CompanySite.module.css";

const employaaDropdownServices = [
  { href: "/services/it-tech-staffing/", label: "Technology, Data & AI" },
  { href: "/services/executive-search/", label: "Executive & CXO Search" },
  { href: "/services/contract-hiring/", label: "Contract & Temporary Staffing" },
  { href: "/services/bulk-hiring/", label: "Bulk, Campus & RPO" },
  { href: "/services/global-hiring/", label: "Global Remote & Gig Teams" },
];

export default function CompanyFrame({
  slug,
  currentPath = "/",
  children,
}: {
  slug: CompanySlug;
  currentPath?: string;
  children: ReactNode;
}) {
  const { title } = businesses[slug];
  const catalog = getCompanyCatalog(slug);
  const sectionLinks = [
    ...(catalog.hasGlobalReach ? [{ href: "/our-global-reach/", label: "Our Global Reach" }] : []),
    ...(slug === "leaders-pinnacle"
      ? Object.entries(leadersExtraPages).map(([id, label]) => ({ href: `/${id}/`, label }))
      : []),
  ];

  return (
    <div className={styles.site} data-company={slug}>
      <a className={styles.skipLink} href="#company-main">Skip to content</a>
      <BrandNavigation
        slug={slug}
        name={title}
        currentPath={currentPath}
        catalog={{ href: catalog.href, label: catalog.label }}
        serviceLinks={
          slug === "employaa"
            ? employaaDropdownServices
            : catalog.services.map(({ id, title }) => ({
                href: servicePath(catalog.category, id),
                label: title,
              }))
        }
        sectionLinks={sectionLinks}
      />
      <BrandMain key={currentPath}>{children}</BrandMain>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link className={styles.logo} href="/" aria-label={`${title} home`}>
            <CompanyWordmark slug={slug} name={title} />
          </Link>
          <nav aria-label="Footer navigation">
            <Link href="/about/">About</Link>
            <Link href={catalog.href}>{catalog.label}</Link>
            {sectionLinks.map(({ href, label }) => (
              <Link href={href} key={href}>{label}</Link>
            ))}
            <Link href="/contact/">Contact</Link>
            <a href={`${workhourUrl}/businesses/`} aria-label="Workhour Business portfolio">
              <Image
                src="/workhour-business-logo.png"
                alt="Workhour Business portfolio"
                width={136}
                height={33}
                style={{ height: "28px", width: "auto", display: "block" }}
              />
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
