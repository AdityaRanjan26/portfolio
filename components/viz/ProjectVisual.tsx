import type { Project } from "@/content/projects";
import { RiskRadarGraph } from "./RiskRadarGraph";
import { AvaranDemo } from "./AvaranDemo";
import { LnnChart } from "./LnnChart";
import { JuvoViz } from "./JuvoViz";

export function ProjectVisual({ visual }: { visual: Project["visual"] }) {
  switch (visual) {
    case "radar":
      return <RiskRadarGraph />;
    case "avaran":
      return <AvaranDemo />;
    case "lnn":
      return <LnnChart />;
    case "juvo":
      return <JuvoViz />;
  }
}
