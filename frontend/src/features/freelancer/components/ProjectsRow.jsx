import Table from "../../../shared/components/ui/Table";
import {
  thousandSeparator,
  toPersianNumbers,
} from "../../../shared/utils/format";
import { toLocalDateShort } from "../../../shared/utils/dateUtils";
import truncateText from "../../../shared/utils/truncateText";
import { HiDocumentAdd } from "react-icons/hi";
import { useState } from "react";
import Modal from "../../../shared/components/ui/Modal";
import CreateProposal from "../../proposals/components/CreateProposal";

const projectStatus = {
  OPEN: {
    label: "باز",
    className: "badge--success",
  },
  CLOSED: {
    label: "بسته",
    className: "badge--danger",
  },
};

export default function ProjectsRow({ project, index }) {
  const { status, title, budget, deadline } = project;
  const [open, setOpen] = useState(false);

  // const [isEditOpen, setIsEditOpen] = useState(false);
  // const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  // const { removeProject } = useRemoveProject();

  return (
    <Table.Row>
      <td>{toPersianNumbers(index + 1)}</td>
      <td>{truncateText(title, 30)}</td>
      <td>{toPersianNumbers(thousandSeparator(budget))}</td>
      <td>{toLocalDateShort(deadline)}</td>
      <td>
        <span className={`badge ${projectStatus[status].className}`}>
          {projectStatus[status].label}
        </span>
      </td>

      <td>
        <button onClick={() => setOpen(true)}>
          <HiDocumentAdd className="hi__icon" />
        </button>
        {
          <Modal
            open={open}
            onClose={() => setOpen(false)}
            title={`درخواست انجام پروژه «${title}»`}
          >
            <CreateProposal
              onClose={() => setOpen(false)}
              projectId={project._id}
            />
          </Modal>
        }
      </td>
    </Table.Row>
  );
}
