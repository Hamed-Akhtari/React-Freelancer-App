import Empty from "../../../shared/components/ui/Empty";
import Loading from "../../../shared/components/ui/Loading";
import Table from "../../../shared/components/ui/Table";
import useCategories from "../../../shared/hooks/useCategories";
import CategoriesRow from "./CategoriesRow";

function CategoriesTable() {
  const { isLoading, rawCategories: categories } = useCategories();

  if (isLoading) return <Loading />;
  if (!categories.length) return <Empty resourceName="دسته بندی" />;

  return (
    <Table>
      <Table.Header>
        <th>#</th>
        <th>عنوان فارسی</th>
        <th>عنوان انگلیسی</th>
        <th>توضیحات</th>
        <th>نوع دسته بندی</th>
        <th>عملیات</th>
      </Table.Header>
      <Table.Body>
        {categories.map((category, index) => (
          <CategoriesRow key={category._id} category={category} index={index} />
        ))}
      </Table.Body>
    </Table>
  );
}

export default CategoriesTable;
