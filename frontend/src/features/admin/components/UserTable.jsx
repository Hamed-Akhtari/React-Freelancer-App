import Empty from "../../../shared/components/ui/Empty";
import Loading from "../../../shared/components/ui/Loading";
import Table from "../../../shared/components/ui/Table";
import useUsers from "../hooks/useUsers";
import UserRow from "./UserRow";

function UserTable() {
  const { isLoading, users } = useUsers();
  if (isLoading) return <Loading />;
  if (!users.length) return <Empty resourceName="کاربری" />;

  return (
    <Table>
      <Table.Header>
        <th>#</th>
        <th>نام و نام خانوادگی</th>
        <th>ایمیل</th>
        <th>شماره موبایل</th>
        <th>نقش</th>
        <th>وضعیت</th>
        <th>عملیات</th>
      </Table.Header>
      <Table.Body>
        {users.map((user, index) => (
          <UserRow key={user._id} user={user} index={index} />
        ))}
      </Table.Body>
    </Table>
  );
}

export default UserTable;
