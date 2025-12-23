import CompleteProfileForm from "../components/CompleteProfileForm";

function CompleteProfile() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-300 dark:bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-300 dark:bg-blue-700 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
      <div className="absolute top-1/3 right-1/3 w-56 h-56 bg-pink-300 dark:bg-pink-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-secondary-50/80 dark:bg-secondary-50 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/40 dark:border-secondary-700/40">
          <CompleteProfileForm />
        </div>
        <div className="absolute -inset-4 bg-linear-to-r from-primary-500/20 to-secondary-500/20 rounded-3xl blur-xl -z-10"></div>
      </div>
    </div>
  );
}

export default CompleteProfile;
