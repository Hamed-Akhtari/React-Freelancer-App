import { HiMenu } from "react-icons/hi";
import UserAvatar from "../../../features/authentication/components/UserAvatar";
import HeaderMenu from "./HeaderMenu";
import useUser from "../../../features/authentication/hooks/useUser";

function Header({ toggleSidebar }) {
  const { isLoading, user } = useUser();
  return (
    <div className="bg-secondary-0 py-4 px-8 border-b border-secondary-200 flex items-center ">
      <button onClick={toggleSidebar} className="md:hidden">
        <HiMenu className="hi__icon w-6 h-6 " />
      </button>
      <div
        className={`container xl:max-w-5xl flex items-center justify-end gap-x-8
        ${isLoading ? "blur-sm opacity-50" : ""}
        `}
      >
        <UserAvatar user={user} />
        <HeaderMenu />
      </div>
    </div>
  );
}

export default Header;
