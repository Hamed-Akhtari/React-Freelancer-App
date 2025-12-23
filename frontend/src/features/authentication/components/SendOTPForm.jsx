import Loading from "../../../shared/components/ui/Loading";
import TextField from "../../../shared/components/ui/TextField";

function SendOTPForm({ isSendingOtp, onSubmit, register, errors }) {
  return (
    <div className="text-sm  sm:text-base">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-primary-500 to-primary-600 rounded-2xl mb-4 shadow-lg">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
          ورود به حساب
        </h1>
        <p className="text-secondary-600 dark:text-secondary-300 mt-2 ">
          برای ادامه لطفاً شماره موبایل خود را وارد کنید
        </p>
      </div>
      <form className="space-y-8" onSubmit={onSubmit}>
        <TextField
          label="شماره موبایل"
          name="phoneNumber"
          register={register}
          placeholder="0915 123 4567"
          className="ltr"
          maxLength={11}
          validationSchema={{
            required: "شماره موبایل الزامی است",
            minLength: {
              value: 11,
              message: "شماره موبایل باید 11 رقم باشد",
            },
            pattern: {
              value: /^09[0-9]{9}$/,
              message: "شماره موبایل معتبر نیست",
            },
          }}
          errors={errors}
        />
        {isSendingOtp ? (
          <Loading />
        ) : (
          <button type="submit" className="btn btn--primary w-full">
            ارسال کد تائید
          </button>
        )}
      </form>
      <div className="mt-5 pt-6 border-t border-secondary-200/50 dark:border-secondary-400/50">
        <p className="text-center text-xs sm:text-sm text-secondary-500 dark:text-secondary-400">
          • ورود شما به معنی پذیرش{" "}
          <a
            href="#"
            className="text-primary-600 dark:text-primary-400 hover:underline"
          >
            قوانین
          </a>{" "}
          است •
        </p>
      </div>
    </div>
  );
}

export default SendOTPForm;
