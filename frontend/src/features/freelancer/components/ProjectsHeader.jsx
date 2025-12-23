import { useState } from "react";
import Modal from "../../../shared/components/ui/Modal";
import Filter from "../../../shared/components/utility/Filter";
import FilterDropDown from "../../../shared/components/utility/FilterDropDown";
import useCategories from "../../../shared/hooks/useCategories";
import { HiFilter } from "react-icons/hi";
const sortOptions = [
  { value: "latest", label: "مرتب سازی (جدیدترین)" },
  { value: "earliest", label: "مرتب سازی (قدیمی ترین)" },
];

const statusOptions = [
  { value: "ALL", label: "همه" },
  { value: "OPEN", label: "باز" },
  { value: "CLOSED", label: "بسته" },
];
function ProjectsHeader() {
  const [openFilter, setOpenFilter] = useState(false);
  return (
    <div className="flex justify-between items-center text-secondary-700 mb-8">
      <h1 className="font-bold text-lg">لیست پروژه ها</h1>
      <div className="md:hidden">
        <button
          className="btn btn--secondaryOutline"
          onClick={() => setOpenFilter(true)}
        >
          <HiFilter />
        </button>
        <Modal
          open={openFilter}
          onClose={() => setOpenFilter(false)}
          title="فیلتر پروژه ها"
        >
          <Filters />
        </Modal>
      </div>

      <Filters className="hidden md:flex" />
    </div>
  );
}

export default ProjectsHeader;

function Filters({ className }) {
  const { transformedCategories } = useCategories();
  return (
    <div
      className={`${className} flex flex-col gap-y-8 md:flex-row gap-x-5 items-center`}
    >
      <Filter filterField="status" options={statusOptions} />
      <FilterDropDown filterField="sort" options={sortOptions} />
      <FilterDropDown
        filterField="category"
        options={[
          { value: "ALL", label: "دسته بندی (همه)" },
          ...transformedCategories,
        ]}
      />
    </div>
  );
}
