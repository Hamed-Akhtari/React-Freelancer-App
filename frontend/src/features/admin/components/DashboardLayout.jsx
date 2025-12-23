import DashboardHeader from "../../../shared/components/layout/DashboardHeader";
import Loading from "../../../shared/components/ui/Loading";
import useProjects from "../../../shared/hooks/useProjects";
import useProposals from "../../proposals/hooks/useProposals";
import useUsers from "../hooks/useUsers";
import Stats from "./Stats";

function DashboardLayout() {
  const { isLoading: isLoadingProposals, proposals } = useProposals();
  const { isLoading: isLoadingProjects, projects } = useProjects();
  const { isLoading: isLoadingUsers, users } = useUsers();

  if (isLoadingProposals || isLoadingProjects || isLoadingUsers)
    return <Loading />;
  return (
    <div>
      <DashboardHeader />
      <Stats
        proposals={proposals.length}
        projects={projects.length}
        users={users.length}
      />
    </div>
  );
}

export default DashboardLayout;
