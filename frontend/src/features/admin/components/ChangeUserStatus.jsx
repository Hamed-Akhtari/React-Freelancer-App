import { useForm } from "react-hook-form";
import RHFSelect from "../../../shared/components/ui/RHFSelect";
import { useQueryClient } from "@tanstack/react-query";
import Loading from "../../../shared/components/ui/Loading";
import useChangeUserStatus from "../hooks/useChangeUserStatus";

const options = [
  { label: "غیرفعال", value: 0 },
  { label: "در انتظار بررسی", value: 1 },
  { label: "فعال", value: 2 },
];

function ChangeUserStatus({ userId, onClose, currentStatus }) {
  const { register, handleSubmit } = useForm({
    defaultValues: { status: currentStatus?.toString() || "1" },
  });
  const { changeUserStatus, isUpdating } = useChangeUserStatus();
  const queryClient = useQueryClient();

  const onSubmit = (data) => {
    changeUserStatus(
      { userId, data },
      {
        onSuccess: () => {
          onClose();
          queryClient.invalidateQueries({ queryKey: ["users"] });
        },
      }
    );
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <RHFSelect
          name="status"
          label="تغییر وضعیت"
          register={register}
          required
          options={options}
        />
        <div className="mt-8">
          {isUpdating ? (
            <Loading />
          ) : (
            <button className="btn btn--primary w-full" type="submit">
              تائید
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ChangeUserStatus;
