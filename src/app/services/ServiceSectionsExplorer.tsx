import {
  BarChart3,
  FileText,
  Film,
  Layers,
  Megaphone,
  Monitor,
  Search,
  ShoppingCart,
  Smartphone,
  Zap,
} from "lucide-react";
import type { ServiceSlug } from "./services";

type ServiceSection = {
  heading: string;
  paragraphs: readonly string[];
};

function SectionIcon({ heading }: { heading: string }) {
  const h = heading.toLowerCase();
  const props = { size: 18, strokeWidth: 1.8, "aria-hidden": true as const };

  if (h.includes("commerce") || h.includes("shop") || h.includes("store")) {
    return <ShoppingCart {...props} />;
  }
  if (h.includes("mobile") || h.includes("responsive") || h.includes("app")) {
    return <Smartphone {...props} />;
  }
  if (h.includes("speed") || h.includes("performance") || h.includes("fast")) {
    return <Zap {...props} />;
  }
  if (h.includes("seo") || h.includes("search") || h.includes("keyword")) {
    return <Search {...props} />;
  }
  if (h.includes("analytics") || h.includes("data") || h.includes("report") || h.includes("conversion")) {
    return <BarChart3 {...props} />;
  }
  if (h.includes("video") || h.includes("motion") || h.includes("animation") || h.includes("3d")) {
    return <Film {...props} />;
  }
  if (h.includes("social") || h.includes("campaign") || h.includes("ads") || h.includes("marketing")) {
    return <Megaphone {...props} />;
  }
  if (h.includes("content") || h.includes("copy") || h.includes("story") || h.includes("script")) {
    return <FileText {...props} />;
  }
  if (h.includes("design") || h.includes("ux") || h.includes("ui") || h.includes("brand")) {
    return <Layers {...props} />;
  }
  return <Monitor {...props} />;
}

export default function ServiceSectionsExplorer({
  title,
  sections,
}: {
  slug: ServiceSlug;
  title: string;
  sections: readonly ServiceSection[];
}) {
  if (!sections.length) return null;

  return (
    <section className="service-cards-grid" aria-label={`${title} capabilities`}>
      {sections.map(({ heading, paragraphs }, index) => (
        <article
          className="service-capability-card"
          id={`service-section-${index}`}
          key={heading}
        >
          <div className="service-capability-card__head">
            <div className="ServiceDetail-module__PK8x7q__icon">
              <SectionIcon heading={heading} />
            </div>
            <h2>{heading}</h2>
            <span className="service-capability-card__num">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>
      ))}
    </section>
  );
}
