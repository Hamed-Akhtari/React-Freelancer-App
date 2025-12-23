import Table from "../../../shared/components/ui/Table";
import truncateText from "../../../shared/utils/truncateText";
import { toPersianNumbers } from "../../../shared/utils/format";
import { useState } from "react";
import useRemoveCategory from "../hooks/useRemoveCategory";
import { HiOutlineTrash } from "react-icons/hi";
import Modal from "../../../shared/components/ui/Modal";
import ConfirmDelete from "../../../shared/components/utility/ConfirmDelete";
import { TbPencilMinus } from "react-icons/tb";
import CreateCategoryForm from "./CreateCategoryForm";

const categoryTypes = {
  project: "پروژه",
  post: "پست",
  comment: "کامنت",
  ticket: "تیکت",
};

export default function CategoriesRow({ category, index }) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { removeCategory } = useRemoveCategory();

  return (
    <Table.Row>
      <td>{toPersianNumbers(index + 1)}</td>
      <td>{category.title}</td>
      <td>{category.englishTitle}</td>
      <td>{truncateText(category.description, 30)}</td>
      <td>{categoryTypes[category.type]}</td>
      <td>
        <div className="flex items-center gap-x-3">
          <>
            <button onClick={() => setIsEditOpen(true)}>
              <TbPencilMinus className="hi__icon" />
            </button>
            <Modal
              title={`ویرایش ${category.title}`}
              open={isEditOpen}
              onClose={() => setIsEditOpen(false)}
            >
              <CreateCategoryForm
                categoryToEdit={category}
                onClose={() => setIsEditOpen(false)}
              />
            </Modal>
          </>
          <>
            <button onClick={() => setIsDeleteOpen(true)}>
              <HiOutlineTrash className="hi__icon text-error hover:brightness-280" />
            </button>
            <Modal
              title={`حذف ${category.title}`}
              open={isDeleteOpen}
              onClose={() => setIsDeleteOpen(false)}
              containerClassName="lg:max-w-lg!"
            >
              <ConfirmDelete
                resourceName={category.title}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={() =>
                  removeCategory(category._id, {
                    onSuccess: () => setIsDeleteOpen(false),
                  })
                }
                disabled={false}
              />
            </Modal>
          </>
        </div>
      </td>
    </Table.Row>
  );
}
