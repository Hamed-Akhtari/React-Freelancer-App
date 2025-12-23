import { useState } from "react";
import { HiPlus } from "react-icons/hi";
import Modal from "../../../shared/components/ui/Modal";
import CreateProjectForm from "./CreateProjectForm";

function ProjectsHeader() {
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <div className="flex justify-between items-center mb-5">
      <h1 className="text-xl font-black text-secondary-700">پروژه های شما</h1>
      <button
        onClick={() => setIsAddOpen(true)}
        className="flex items-center gap-x-2 btn btn--primary text-shadow-amber-50 cursor-pointer"
      >
        <HiPlus className="mb-0.5" />
        اضافه کردن پروژه
      </button>
      <Modal
        title="اضافه کردن پروژه جدید"
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
      >
        <CreateProjectForm onClose={() => setIsAddOpen(false)} />
      </Modal>
    </div>
  );
}

export default ProjectsHeader;
