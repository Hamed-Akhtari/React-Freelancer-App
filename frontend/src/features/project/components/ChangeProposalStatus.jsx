import { useForm } from "react-hook-form";
import RHFSelect from "../../../shared/components/ui/RHFSelect";
import useChangeProposalStatus from "../../proposals/hooks/useChangeProposalStatus";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import Loading from "../../../shared/components/ui/Loading";
const options = [
  { label: "رد شده", value: 0 },
  { label: "در انتظار تائید", value: 1 },
  { label: "تائید شده", value: 2 },
];
function ChangeProposalStatus({ proposalId, onClose, currentStatus }) {
  const { id: projectId } = useParams();
  const { register, handleSubmit } = useForm({
    defaultValues: { status: currentStatus?.toString() || "1" },
  });
  const { changeProposalStatus, isUpdating } = useChangeProposalStatus();
  const queryClient = useQueryClient();
  const onSubmit = (data) => {
    changeProposalStatus(
      { proposalId, projectId, data },
      {
        onSuccess: () => {
          onClose();
          queryClient.invalidateQueries({ queryKey: ["project", projectId] });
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

export default ChangeProposalStatus;
