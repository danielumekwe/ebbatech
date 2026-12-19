import ProjectsTemplate from "@/components/rebuild/projects-template";
import { projects } from "@/lib/rebuild/pages";
import { pageMetadata } from "@/lib/rebuild/seo";

export const metadata = pageMetadata(projects.path, projects.title, projects.description);

export default function ProjectsPage() {
  return <ProjectsTemplate />;
}
