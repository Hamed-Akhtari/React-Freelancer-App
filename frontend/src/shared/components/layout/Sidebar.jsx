import { HiX } from "react-icons/hi";

function Sidebar({ children, isOpen = false, onClose }) {
  const handleLinkClick = (e) => {
    if (e.target.closest("a") || e.target.tagName === "A") {
      if (window.innerWidth < 768) {
        onClose();
      }
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-secondary-100/50 backdrop-blur-[2px] z-40 md:hidden "
          onClick={onClose}
        ></div>
      )}
      <div
        className={`
        bg-secondary-0 border border-secondary-100 p-4
        fixed md:sticky
        inset-y-0 right-0 z-50 w-64
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "translate-x-full"}
        ${isOpen ? "visible" : "invisible md:visible"}
        md:translate-x-0 md:w-auto
        md:row-start-1 md:row-span-2
        md:block!
        `}
        onClick={handleLinkClick}
      >
        <button onClick={onClose} className="absolute top-4 left-4 md:hidden">
          <HiX className="hi__icon text-secondary-600 hover:text-secondary-300 " />
        </button>
        <ul className="flex flex-col gap-y-4 mt-8 md:mt-0">{children}</ul>
      </div>
    </>
  );
}

export default Sidebar;
