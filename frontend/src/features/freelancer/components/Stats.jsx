import {
  HiOutlineCheckCircle,
  HiOutlineClipboardList,
  HiOutlineCreditCard,
} from "react-icons/hi";
import { thousandSeparator } from "../../../shared/utils/format";
import Stat from "../../../shared/components/ui/Stat";

function Stats({ proposals }) {
  const numOfProposals = proposals.length;
  const AcceptedProposals = proposals.filter((p) => p.status === 2);
  const balance = AcceptedProposals.reduce((acc, curr) => acc + curr.price, 0);
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8">
      <Stat
        color="primary"
        title="درخواست ها"
        value={numOfProposals}
        icon={<HiOutlineClipboardList className="w-12 h-12" />}
      />
      <Stat
        color="green"
        title="درخواست های تائید شده"
        value={AcceptedProposals.length}
        icon={<HiOutlineCheckCircle className="w-12 h-12" />}
      />
      <Stat
        color="blue"
        title="کیف پول"
        value={`${thousandSeparator(balance)} تومان`}
        icon={<HiOutlineCreditCard className="w-12 h-12" />}
      />
    </div>
  );
}

export default Stats;
