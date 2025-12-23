import { useNavigate } from "react-router-dom";

export const useRoleNavigation = () => {
  const navigate = useNavigate();

  const navigateByRole = (role) => {
    const ROLES = {
      ADMIN: "/admin",
      OWNER: "/owner",
      FREELANCER: "/freelancer",
    };

    if (role && ROLES[role]) {
      navigate(ROLES[role]);
      return true;
    }
    return false;
  };

  return { navigateByRole };
};
