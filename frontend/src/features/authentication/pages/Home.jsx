import { useNavigate } from "react-router-dom";
import { useRoleNavigation } from "../hooks/useRoleNavigation";
import useUser from "../hooks/useUser";

function Home() {
  const navigate = useNavigate();
  const { navigateByRole } = useRoleNavigation();
  const { user } = useUser();

  const handleNavigate = () => {
    if (user?.role) {
      navigateByRole(user.role);
    } else {
      navigate("Auth");
    }
  };

  return (
    <div className="container xl:max-w-7xl">
      <h1 className="p-4 text-xl text-secondary-700">صفحه اصلی</h1>
      <button onClick={handleNavigate} className="w-full btn btn--primary">
        ورود به داشبورد
      </button>
    </div>
  );
}

export default Home;
