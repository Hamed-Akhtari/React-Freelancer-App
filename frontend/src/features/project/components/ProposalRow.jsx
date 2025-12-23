import { useState } from "react";
import Table from "../../../shared/components/ui/Table";
import truncateText from "../../../shared/utils/truncateText";
import Modal from "../../../shared/components/ui/Modal";
import ChangeProposalStatus from "./ChangeProposalStatus";
import {
  thousandSeparator,
  toPersianNumbers,
} from "../../../shared/utils/format";

const statusStyle = [
  {
    label: "رد شده",
    className: "badge--danger",
  },
  {
    label: "در انتظار تائید",
    className: "badge--secondary",
  },
  {
    label: "تائید شده",
    className: "badge--success",
  },
];
function ProposalRow({ proposal, index }) {
  const { status } = proposal;
  const [open, setOpen] = useState(false);
  return (
    <Table.Row>
      <td>{toPersianNumbers(index + 1)}</td>
      <td>{proposal.user.name}</td>
      <td>
        <p>{truncateText(proposal.description, 50)}</p>
      </td>
      <td>{toPersianNumbers(proposal.duration)} روز</td>
      <td>{toPersianNumbers(thousandSeparator(proposal.price))}</td>
      <td>
        <span className={`badge ${statusStyle[status].className}`}>
          {statusStyle[status].label}
        </span>
      </td>
      <td>
        <button
          className="btn btn--secondaryOutline"
          onClick={() => setOpen(true)}
        >
          تغییر وضعیت
        </button>
        <Modal
          title="تغییر وضعیت درخواست"
          open={open}
          containerClassName="lg:max-w-lg!"
          onClose={() => setOpen(false)}
        >
          <ChangeProposalStatus
            proposalId={proposal._id}
            onClose={() => setOpen(false)}
            currentStatus={proposal.status}
          />
        </Modal>
      </td>
    </Table.Row>
  );
}

export default ProposalRow;
