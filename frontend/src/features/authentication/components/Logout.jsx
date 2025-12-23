import { HiOutlineLogout } from "react-icons/hi";
import useLogout from "../hooks/useLogout";
import Loading from "../../../shared/components/ui/Loading";

function Logout() {
  const { isPending, logout } = useLogout();
  return isPending ? (
    <Loading width={24} height={24} color="var(--color-red-500)" />
  ) : (
    <button onClick={logout} className="cursor-pointer flex ">
      <HiOutlineLogout className="hi__icon hover:text-error!" />
    </button>
  );
}

export default Logout;
