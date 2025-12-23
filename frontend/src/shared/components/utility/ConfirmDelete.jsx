function ConfirmDelete({ onClose, resourceName, disabled, onConfirm }) {
  return (
    <div className="flex flex-col">
      <h2 className="text-justify mb-8 font-bold text-base">
        آیا از حذف «{resourceName}» مطمئن هستید؟
      </h2>
      <div className="flex gap-x-12 justify-between">
        <button
          onClick={onClose}
          disabled={disabled}
          className="flex-10 btn btn--primary rounded-lg"
        >
          لغو
        </button>
        <button
          onClick={onConfirm}
          disabled={disabled}
          className="flex-2 btn btn--danger rounded-lg"
        >
          تائید
        </button>
      </div>
    </div>
  );
}

export default ConfirmDelete;
