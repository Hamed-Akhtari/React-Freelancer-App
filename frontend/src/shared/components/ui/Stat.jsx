import { toPersianNumbers } from "../../utils/format";

const colors = {
  primary: "bg-primary-100 text-primary-700",
  green: "bg-green-100 text-green-700",
  yellow: "bg-yellow-100 text-yellow-700",
  red: "bg-red-100 text-red-700",
  blue: "bg-blue-100 text-blue-700",
};

function Stat({ icon, title, value, color }) {
  return (
    <div className="col-span-1 grid grid-rows-2 grid-cols-[4.5rem_1fr] items-center bg-secondary-0 rounded-lg gap-x-4 p-4">
      <div
        className={`row-span-2 p-2 aspect-square rounded-full w-16 h-16 ${colors[color]}`}
      >
        {icon}
      </div>
      <h5 className="font-bold text-secondary-600 text-lg self-center">
        {title}
      </h5>
      <p className="text-3xl font-bold text-secondary-900">
        {toPersianNumbers(value)}
      </p>
    </div>
  );
}

export default Stat;
