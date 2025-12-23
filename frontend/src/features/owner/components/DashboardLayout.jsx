import DashboardHeader from "../../../shared/components/layout/DashboardHeader";
import Loading from "../../../shared/components/ui/Loading";
import useOwnerProjects from "../../projects/hooks/useOwnerProjects";
import Stats from "./Stats";

function DashboardLayout() {
  const { isLoading, projects } = useOwnerProjects();
  if (isLoading) return <Loading />;
  return (
    <div>
      <DashboardHeader />
      <Stats projects={projects} />
    </div>
  );
}

export default DashboardLayout;
