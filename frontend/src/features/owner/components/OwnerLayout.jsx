import { HiCollection, HiHome } from "react-icons/hi";
import CustomNavLink from "../../../shared/components/utility/CustomNavLink";
import AppLayout from "../../../shared/components/layout/AppLayout";

function OwnerLayout() {
  const sidebarContent = (
    <>
      <CustomNavLink to="dashboard">
        <HiHome className="sidebar__icon" />
        <span>خانه</span>
      </CustomNavLink>
      <CustomNavLink to="projects">
        <HiCollection className="sidebar__icon" />
        <span>پروژه ها</span>
      </CustomNavLink>
    </>
  );

  return <AppLayout sidebarContent={sidebarContent}></AppLayout>;
}

export default OwnerLayout;
