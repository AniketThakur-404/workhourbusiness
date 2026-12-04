import Image from "next/image";
import Link from "next/link";
import { servicePath, type CompanyService } from "./company-catalog";
import styles from "./CompanySite.module.css";

const fallbackPool = [
  "/business-learning.webp",
  "/digital-design.webp",
  "/business-operations.webp",
  "/feature-mindfulness.webp",
  "/about-story-v2.webp",
  "/about-impact-v2.webp",
  "/digital-marketing.webp",
  "/business-inceptura.webp",
  "/about-responsible-v2.webp",
  "/business-elevatrain.webp",
  "/business-employaa.webp",
  "/feature-business-events.webp",
];

export default function ServiceCards({
  category,
  services,
  showDescriptions = true,
}: {
  category: string;
  services: Pick<CompanyService, "id" | "title" | "description" | "image" | "photo">[];
  showDescriptions?: boolean;
}) {
  const used = new Set<string>();

  return (
    <ul className={styles.cards}>
      {services.map(({ id, title, description, image, photo }) => {
        const preferred = photo ?? image;
        let src = preferred.src;
        if (used.has(src)) {
          src = fallbackPool.find((candidate) => !used.has(candidate)) ?? preferred.src;
        }
        used.add(src);

        return (
          <li className={styles.card} id={id} key={id}>
            <Link className={styles.serviceCard} href={servicePath(category, id)}>
              <div className={styles.cardPhoto}>
                <Image src={src} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 950px) 45vw, 25vw" />
              </div>
              <h3>{title}</h3>
              {showDescriptions && <p>{description}</p>}
              <span className="text-link">View details</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
