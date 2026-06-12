import { Navigate, useParams } from "react-router";
import { ProjectDetailView } from "../components/project-detail/ProjectDetailView";
import { PROJECTS } from "../data/portfolio";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  return <ProjectDetailView project={project} />;
}
