import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import { useDarkMode } from "../../context/DarkModeContext";

function DarkModeToggle() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  return (
    <button onClick={toggleDarkMode} className="flex cursor-pointer">
      {isDarkMode ? (
        <HiOutlineSun className="hi__icon hover:text-primary-100" />
      ) : (
        <HiOutlineMoon className="hi__icon" />
      )}
    </button>
  );
}

export default DarkModeToggle;
