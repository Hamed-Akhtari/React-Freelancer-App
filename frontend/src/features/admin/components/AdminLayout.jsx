import {
  HiCollection,
  HiHome,
  HiOutlineDocumentText,
  HiTag,
  HiUser,
} from "react-icons/hi";
import CustomNavLink from "../../../shared/components/utility/CustomNavLink";
import AppLayout from "../../../shared/components/layout/AppLayout";

function AdminLayout() {
  const sidebarContent = (
    <>
      <CustomNavLink to="dashboard">
        <HiHome className="sidebar__icon" />
        <span>خانه</span>
      </CustomNavLink>
      <CustomNavLink to="users">
        <HiUser className="sidebar__icon" />
        <span>کاربران</span>
      </CustomNavLink>
      <CustomNavLink to="projects">
        <HiCollection className="sidebar__icon" />
        <span>پروژه ها</span>
      </CustomNavLink>
      <CustomNavLink to="proposals">
        <HiOutlineDocumentText className="sidebar__icon" />
        <span>درخواست ها</span>
      </CustomNavLink>
      <CustomNavLink to="categories">
        <HiTag className="sidebar__icon" />
        <span>دسته بندی ها</span>
      </CustomNavLink>
    </>
  );

  return <AppLayout sidebarContent={sidebarContent}></AppLayout>;
}

export default AdminLayout;
