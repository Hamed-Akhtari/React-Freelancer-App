import { HiOutlineX } from "react-icons/hi";
import useOutsideClick from "../../hooks/useOutsideClick";

function Modal({ open, onClose, title, children, containerClassName }) {
  const ref = useOutsideClick(onClose);

  return (
    open && (
      <div className="backdrop-blur-sm fixed top-0 left-0 w-full h-screen bg-secondary-800 dark:bg-secondary-200 bg-opacity-30 z-50">
        <div
          ref={ref}
          className={`${containerClassName} fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-secondary-0 p-5 lg:p-8 w-[calc(100vw-2rem)] lg:max-w-5xl max-h-[calc(100vh-2rem)] overflow-y-auto shadow-lg duration-500 ease-out`}
        >
          <div className="flex items-center justify-between border-b border-b-secondary-300 pb-2 mb-6">
            <p className="text-secondary-700 font-bold text-base mb-0">
              {title}
            </p>
            <button onClick={onClose} className="cursor-pointer">
              <HiOutlineX className="hi__icon text-secondary-600 hover:text-secondary-400" />
            </button>
          </div>
          {children}
        </div>
      </div>
    )
  );
}

export default Modal;
