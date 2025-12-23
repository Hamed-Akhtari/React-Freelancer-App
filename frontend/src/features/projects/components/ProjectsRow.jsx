import { HiEye, HiOutlineTrash } from "react-icons/hi";
import Table from "../../../shared/components/ui/Table";
import {
  thousandSeparator,
  toPersianNumbers,
} from "../../../shared/utils/format";
import { toLocalDateShort } from "../../../shared/utils/dateUtils";
import truncateText from "../../../shared/utils/truncateText";
import { TbPencilMinus } from "react-icons/tb";
import Modal from "../../../shared/components/ui/Modal";
import { useState } from "react";
import ConfirmDelete from "../../../shared/components/utility/ConfirmDelete";
import useRemoveProject from "../hooks/useRemoveProject";
import CreateProjectForm from "./CreateProjectForm";
import ToggleProjectStatus from "./ToggleProjectStatus";
import { Link } from "react-router-dom";

export default function ProjectsRow({ project, index }) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { removeProject } = useRemoveProject();

  return (
    <Table.Row>
      <td>{toPersianNumbers(index + 1)}</td>
      <td>{truncateText(project.title, 30)}</td>
      <td>{project.category?.title}</td>
      <td>{toPersianNumbers(thousandSeparator(project.budget))}</td>
      <td>{toLocalDateShort(project.deadline)}</td>
      <td>
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-[200px]">
          {project.tags.map((tag) => (
            <span key={tag} className="badge badge--secondary">
              {tag}
            </span>
          ))}
        </div>
      </td>
      <td>{project.freelancer?.name || "-"}</td>
      <td>
        <ToggleProjectStatus project={project} />
      </td>
      <td>
        <div className="flex items-center  gap-x-3">
          <>
            <button onClick={() => setIsEditOpen(true)}>
              <TbPencilMinus className="hi__icon" />
            </button>
            <Modal
              title={`ویرایش ${project.title}`}
              open={isEditOpen}
              onClose={() => setIsEditOpen(false)}
            >
              <CreateProjectForm
                projectToEdit={project}
                onClose={() => setIsEditOpen(false)}
              />
            </Modal>
          </>
          <>
            <button onClick={() => setIsDeleteOpen(true)}>
              <HiOutlineTrash className="hi__icon text-error hover:brightness-280" />
            </button>
            <Modal
              title={`حذف ${project.title}`}
              open={isDeleteOpen}
              onClose={() => setIsDeleteOpen(false)}
              containerClassName="lg:max-w-lg!"
            >
              <ConfirmDelete
                resourceName={project.title}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={() =>
                  removeProject(project._id, {
                    onSuccess: () => setIsDeleteOpen(false),
                  })
                }
                disabled={false}
              />
            </Modal>
          </>
        </div>
      </td>
      <td>
        <Link to={project._id} className="flex justify-center items-center">
          <HiEye className="hi__icon" />
        </Link>
      </td>
    </Table.Row>
  );
}
