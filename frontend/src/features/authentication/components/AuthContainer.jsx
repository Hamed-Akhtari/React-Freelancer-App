import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getOtp } from "../services/authService";
import { useMutation } from "@tanstack/react-query";
import SendOTPForm from "./SendOTPForm";
import CheckOTPForm from "./CheckOTPForm";
import { useForm } from "react-hook-form";
import useUser from "../hooks/useUser";
import { useNavigate } from "react-router-dom";

const RESEND_TIME = 90;

export default function AuthContainer() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [time, setTime] = useState(RESEND_TIME);
  const { user } = useUser();

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  const {
    handleSubmit,
    register,
    getValues,
    formState: { errors },
  } = useForm();

  const {
    isLoading: isSendingOtp,
    data: otpResponse,
    mutateAsync,
  } = useMutation({
    mutationFn: getOtp,
  });

  useEffect(() => {
    const timer = time > 0 && setInterval(() => setTime((t) => t - 1), 1000);
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [time]);

  const sendOtpHandler = async (data) => {
    try {
      const { message } = await mutateAsync(data);
      setStep(2);
      toast.success(message, { duration: 5000 });
      setTime(RESEND_TIME);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const handleResendOtp = async () => {
    const phoneNumber = getValues("phoneNumber");
    if (phoneNumber) {
      await sendOtpHandler({ phoneNumber });
    } else {
      toast.error("شماره تلفن یافت نشد");
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <SendOTPForm
            onSubmit={handleSubmit(sendOtpHandler)}
            isSendingOtp={isSendingOtp}
            setStep={setStep}
            register={register}
            errors={errors}
            // phoneNumber={phoneNumber}
            // onChange={(e) => setPhoneNumber(e.target.value)}
          />
        );
      case 2:
        return (
          <CheckOTPForm
            phoneNumber={getValues("phoneNumber")}
            onBack={() => setStep((s) => s - 1)}
            onResendOtp={handleResendOtp}
            time={time}
            otpResponse={otpResponse}
          />
        );
      default:
        return null;
    }
  };

  return <div className="w-full sm:max-w-sm">{renderStep()}</div>;
}
