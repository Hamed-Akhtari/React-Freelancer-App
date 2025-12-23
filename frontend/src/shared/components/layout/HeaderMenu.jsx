import { HiOutlineUser } from "react-icons/hi";
import { Link } from "react-router-dom";
import Logout from "../../../features/authentication/components/Logout";
import DarkModeToggle from "../utility/DarkModeToggle";

function HeaderMenu() {
  return (
    <ul className="flex items-center gap-x-4">
      <li>
        <Link to="dashboard">
          <HiOutlineUser className="hi__icon" />
        </Link>
      </li>
      <li>
        <DarkModeToggle />
      </li>
      <li>
        <Logout />
      </li>
    </ul>
  );
}

export default HeaderMenu;
