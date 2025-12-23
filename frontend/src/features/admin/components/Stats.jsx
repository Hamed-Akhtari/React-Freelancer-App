import { HiCollection, HiDocumentText, HiUserCircle } from "react-icons/hi";
import Stat from "../../../shared/components/ui/Stat";

function Stats({ proposals, users, projects }) {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8">
      <Stat
        color="primary"
        title="کاربران"
        value={users}
        icon={<HiUserCircle className="w-12 h-12" />}
      />
      <Stat
        color="green"
        title="پروژه ها"
        value={projects}
        icon={<HiCollection className="w-12 h-12" />}
      />
      <Stat
        color="blue"
        title="درخواست ها"
        value={proposals}
        icon={<HiDocumentText className="w-12 h-12" />}
      />
    </div>
  );
}

export default Stats;
