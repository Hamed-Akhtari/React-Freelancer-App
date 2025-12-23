import { useState } from "react";
import Modal from "../../../shared/components/ui/Modal";
import Table from "../../../shared/components/ui/Table";
import { toPersianNumbers } from "../../../shared/utils/format";
import ChangeUserStatus from "./ChangeUserStatus";

const ROLES = {
  ADMIN: "مدیر",
  OWNER: "کارفرما",
  FREELANCER: "فریلنسر",
};

const userStatus = [
  {
    label: "غیر فعال",
    className: "badge--danger",
  },
  {
    label: "در انتظار بررسی",
    className: "badge--secondary",
  },
  {
    label: "فعال",
    className: "badge--success",
  },
];

function UserRow({ user, index }) {
  const { name, email, phoneNumber, role, status } = user;
  const [open, setOpen] = useState(false);

  return (
    <Table.Row>
      <td>{toPersianNumbers(index + 1)}</td>
      <td>{name}</td>
      <td>{email}</td>
      <td>{toPersianNumbers(phoneNumber)}</td>
      <td>{ROLES[role]}</td>
      <td>
        <span className={`badge ${userStatus[status].className}`}>
          {userStatus[status].label}
        </span>
      </td>
      <td>
        <Modal
          title="تغییر وضعیت کاربر"
          open={open}
          onClose={() => setOpen(false)}
          containerClassName="lg:max-w-lg!"
        >
          <ChangeUserStatus
            userId={user._id}
            currentStatus={status}
            onClose={() => setOpen(false)}
          />
        </Modal>
        <button
          onClick={() => setOpen(true)}
          className="btn btn--secondaryOutline"
        >
          تغییر وضعیت
        </button>
      </td>
    </Table.Row>
  );
}

export default UserRow;
