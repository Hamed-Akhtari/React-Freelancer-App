import { useMutation } from "@tanstack/react-query";
import OTPInput from "react-otp-input";
import { checkOtp } from "../services/authService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import Loading from "../../../shared/components/ui/Loading";
import { maskPhoneNumber } from "../../../shared/utils/format";
import { useRoleNavigation } from "../hooks/useRoleNavigation";
import { useState } from "react";

function CheckOTPForm({ phoneNumber, onBack, onResendOtp, time, otpResponse }) {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const { isPending, mutateAsync } = useMutation({
    mutationFn: checkOtp,
  });

  const { navigateByRole } = useRoleNavigation();
  // const ROLES = {
  //   ADMIN: "admin",
  //   OWNER: "owner",
  //   FREELANCER: "freelancer",
  // };

  const checkOtpHandler = async (e) => {
    e.preventDefault();
    try {
      const { user, message } = await mutateAsync({ phoneNumber, otp });
      toast.success(message);

      if (!user.isActive) return navigate("/complete-profile");
      if (user.status !== 2) {
        navigate("/");
        toast("پروفایل شما در انتظار تایید است", { icon: "👋" });
        return;
      }

      const navigated = navigateByRole(user.role);
      if (navigated) return;
      // if (Object.keys(ROLES).includes(user.role))
      //   return navigate(`/${ROLES[user.role]}`);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div className="space-y-5 text-xs sm:text-base">
      <div className="text-secondary-500 flex flex-row justify-between sm:text-sm ">
        <button onClick={onBack}>
          <HiArrowRight className="w-5 h-5 cursor-pointer" />
        </button>
        {time > 0 ? (
          <p>ارسال مجدد کد تا {time} ثانیه دیگر</p>
        ) : (
          <button
            onClick={onResendOtp}
            className="text-primary-500 cursor-pointer hover:text-primary-700 hover:text-shadow-lg hover:text-shadow-primary-100/30"
          >
            ارسال مجدد کد
          </button>
        )}
      </div>
      {otpResponse && (
        <div className="flex flex-row gap-2 justify-center text-success text-[.7rem] sm:text-sm ">
          <p>کد تائید برای {maskPhoneNumber(phoneNumber)} ارسال شد </p>{" "}
          <button
            onClick={onBack}
            className="text-secondary-400 hover:text-secondary-500 cursor-pointer"
          >
            [ویرایش]
          </button>
        </div>
      )}
      <form action="" className="space-y-5" onSubmit={checkOtpHandler}>
        <p className="font-bold text-secondary-800 ">کد تائید را وارد کنید</p>
        <OTPInput
          value={otp}
          onChange={setOtp}
          numInputs={6}
          renderSeparator={<span>-</span>}
          renderInput={(props) => (
            <input type="number" {...props} className="w-8! sm:w-10!" />
          )}
          containerStyle="flex flex-row-reverse gap-x-1 sm:gap-x-2 justify-center"
          inputStyle={{
            padding: "0.6rem 0.2rem",
            border: "1px solid var(--color-primary-300)",
            borderRadius: "0.5rem",
            outline: "none",
            color: "var(--color-secondary-900)",
          }}
        />
        {isPending ? (
          <Loading />
        ) : (
          <button className="btn btn--primary w-full">تائید شماره همراه</button>
        )}
      </form>
    </div>
  );
}

export default CheckOTPForm;
