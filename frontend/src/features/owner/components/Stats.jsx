import {
  HiOutlineCheckCircle,
  HiOutlineDocumentText,
  HiOutlineViewGrid,
} from "react-icons/hi";
import Stat from "../../../shared/components/ui/Stat";

function Stats({ projects }) {
  const numOfProjects = projects?.length || 0;
  const numOfAcceptedProjects =
    projects?.map((p) => p.status === 2)?.length || 0;
  const numbOfProposals =
    projects?.reduce((acc, curr) => curr.proposals.length + acc, 0) || 0;
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8">
      <Stat
        color="primary"
        title="پروژه ها"
        value={numOfProjects}
        icon={<HiOutlineViewGrid className="w-12 h-12" />}
      />
      <Stat
        color="green"
        title="پروژه های واگذار شده"
        value={numOfAcceptedProjects}
        icon={<HiOutlineCheckCircle className="w-12 h-12" />}
      />
      <Stat
        color="blue"
        title="درخواست ها"
        value={numbOfProposals}
        icon={<HiOutlineDocumentText className="w-12 h-12" />}
      />
    </div>
  );
}

export default Stats;
