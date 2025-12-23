import Loading from "../../../shared/components/ui/Loading";
import ProjectHeader from "../components/ProjectHeader";
import ProposalsTable from "../components/ProposalsTable";
import useProject from "../hooks/useProject";

function Project() {
  const { isLoading, project } = useProject();

  if (isLoading) return <Loading />;

  return (
    <div>
      <ProjectHeader project={project} />
      <ProposalsTable proposals={project.proposals} />
    </div>
  );
}

export default Project;
