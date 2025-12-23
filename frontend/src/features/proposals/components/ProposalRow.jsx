import Table from "../../../shared/components/ui/Table";
import { addDaysToDate } from "../../../shared/utils/dateUtils";
import {
  thousandSeparator,
  toPersianNumbers,
} from "../../../shared/utils/format";
import truncateText from "../../../shared/utils/truncateText";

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
  const { status, description, duration, price, updatedAt } = proposal;

  return (
    <Table.Row>
      <td>{toPersianNumbers(index + 1)}</td>
      <td>{truncateText(description, 60)}</td>
      <td>{`${toPersianNumbers(duration)} روز`}</td>
      <td>{toPersianNumbers(addDaysToDate(updatedAt, duration))}</td>
      <td>{toPersianNumbers(thousandSeparator(price))}</td>
      <td>
        <span className={`badge ${statusStyle[status].className}`}>
          {statusStyle[status].label}
        </span>
      </td>
    </Table.Row>
  );
}

export default ProposalRow;
