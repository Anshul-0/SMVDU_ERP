import React from "react";
import Sidebar from "./Sidebar";

interface SideBarLayoutProps {
  children: React.ReactNode;
  role: "admin" | "faculty" | "student";
}

const SideBarLayout: React.FC<SideBarLayoutProps> = ({ children, role }) => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role={role} />
      <main style={{ flex: 1, padding: "1rem" }}>{children}</main>
    </div>
  );
};

export default SideBarLayout;

//To add the sidebar in any page we need to wrap the component and mention the role
//Example for Faculty Dashboard
//   <SideBarLayout role="faculty">
//   <h1>Faculty Dashboard</h1>
// </SideBarLayout>
