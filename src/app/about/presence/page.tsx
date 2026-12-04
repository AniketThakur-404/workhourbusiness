import AboutExperience from "../AboutExperience";
import PresenceMap from "@/app/global-presence/PresenceMap";

export const metadata = { title: "Presence" };

export default function PresencePage() {
  return (
    <AboutExperience
      topic="presence"
      message={["A wider perspective.", "A connected world."]}
      intro="Explore the regional market context behind the Workhour Business planning material."
      image={{
        src: "/about-presence-v2.webp",
        alt: "Illustrative business traveller in a contemporary airport concourse",
        label: "A broader business perspective",
      }}
    >
      <PresenceMap />
    </AboutExperience>
  );
}
