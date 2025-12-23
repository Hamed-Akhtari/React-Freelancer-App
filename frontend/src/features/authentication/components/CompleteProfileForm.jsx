import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { completeProfile } from "../services/authService";
import { useNavigate } from "react-router-dom";
import TextField from "../../../shared/components/ui/TextField";
import Loading from "../../../shared/components/ui/Loading";
import { useForm } from "react-hook-form";
import { useRoleNavigation } from "../hooks/useRoleNavigation";
import RadioInputGroup from "../../../shared/components/ui/RadioInputGroup";

function CompleteProfileForm() {
  const {
    handleSubmit,
    register,
    watch,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: completeProfile,
  });

  const { navigateByRole } = useRoleNavigation();

  const onSubmit = async (data) => {
    try {
      const { user, message } = await mutateAsync(data);
      toast.success(message);
      if (user.status !== 2) {
        navigate("/");
        toast("پروفایل شما در انتظار تایید است", { icon: "👋" });
        return;
      }

      const navigated = navigateByRole(user.role);
      if (navigated) return;
      // if (user.role === "OWNER") return navigate("/owner");
      // if (user.role === "FREELANCER") return navigate("/freelancer");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <form action="" className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
      <TextField
        label="نام و نام خانوادگی"
        name="name"
        register={register}
        validationSchema={{
          required: "نام و نام خانوادگی ضروری است",
        }}
        errors={errors}
      />
      <TextField
        label="ایمیل"
        name="email"
        register={register}
        className="ltr"
        placeholder="user@email.com"
        validationSchema={{
          required: "ایمیل ضروری است",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "فرمت ایمیل نامعتبر است",
          },
        }}
        errors={errors}
      />
      <div className="flex flex-wrap items-center justify-center gap-x-20 ">
        <RadioInputGroup
          register={register}
          watch={watch}
          errors={errors}
          configs={{
            name: "role",
            validationSchema: { required: "انتخاب نقش ضروری است" },
            options: [
              { value: "OWNER", label: "کارفرما" },
              { value: "FREELANCER", label: "فریلنسر" },
            ],
          }}
        />
      </div>
      <div>
        {isPending ? (
          <Loading />
        ) : (
          <button className="btn btn--primary w-full">تائید اطلاعات</button>
        )}
      </div>
    </form>
  );
}

export default CompleteProfileForm;
