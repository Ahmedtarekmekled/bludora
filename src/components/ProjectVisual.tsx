import BrowserFrame from "./BrowserFrame";
import ChatMockup from "./ChatMockup";
import type { Project } from "../data/projects";

interface ProjectVisualProps {
  project: Project;
  eager?: boolean;
  compact?: boolean;
}

export default function ProjectVisual({ project, eager, compact }: ProjectVisualProps) {
  if (project.visual === "chat" || !project.url) {
    return <ChatMockup avatar={project.image} compact={compact} />;
  }

  return <BrowserFrame src={project.image} thumb={project.thumb} url={project.url}
    alt={`${project.name} ${project.type === "store" ? "storefront" : "website"} homepage`} eager={eager}
    sizes={compact ? "(min-width: 1440px) 575px, (min-width: 768px) 42vw, 85vw" : "(min-width: 1280px) 1040px, 88vw"} />;
}
