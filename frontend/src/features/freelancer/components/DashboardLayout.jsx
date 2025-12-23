import DashboardHeader from "../../../shared/components/layout/DashboardHeader";
import Loading from "../../../shared/components/ui/Loading";
import useProposals from "../../proposals/hooks/useProposals";
import Stats from "./Stats";

function DashboardLayout() {
  const { isLoading, proposals } = useProposals();
  if (isLoading) return <Loading />;
  return (
    <div>
      <DashboardHeader />
      <Stats proposals={proposals} />
    </div>
  );
}

export default DashboardLayout;
