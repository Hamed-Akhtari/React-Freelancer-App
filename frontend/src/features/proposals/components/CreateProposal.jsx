import { useForm } from "react-hook-form";
import TextField from "../../../shared/components/ui/TextField";
import Loading from "../../../shared/components/ui/Loading";
import useCreateProposal from "../hooks/useCreateProposal";

function CreateProposal({ onClose, projectId }) {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();

  const { createProposal, isCreating } = useCreateProposal();
  const onSubmit = (data) => {
    createProposal(
      { ...data, projectId },
      {
        onSuccess: () => {
          onClose();
        },
      }
    );
  };

  return (
    <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-8 mb-8 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:mb-0">
        <TextField
          label="توضیحات"
          name="description"
          register={register}
          containerClassName="col-span-2"
          required
          validationSchema={{
            required: "توضیحات ضروری است",
            minLength: {
              value: 10,
              message: "حداقل 10 کاراکتر را وارد کنید)",
            },
          }}
          errors={errors}
        />
        <TextField
          label="قیمت"
          name="price"
          formatNumber={true}
          register={register}
          required
          validationSchema={{
            required: "قیمت ضروری است",
          }}
          errors={errors}
        />
        <TextField
          label="مدت زمان"
          name="duration"
          register={register}
          required
          validationSchema={{
            required: "مدت زمان ضروری است",
          }}
          errors={errors}
        />
      </div>
      {isCreating ? (
        <Loading />
      ) : (
        <button type="submit" className="btn btn--primary w-full lg:w-lg">
          تائید
        </button>
      )}
    </form>
  );
}

export default CreateProposal;
