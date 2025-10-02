import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

type SidebarItem = {
  label: string;
  path?: string;
  children?: { label: string; path: string }[];
};

// Student menu
const studentItems: SidebarItem[] = [
  { label: "Dashboard", path: "/student-dashboard" },
  { label: "Profile / My Account", path: "/profile" },
  {
    label: "Academics",
    children: [
      { label: "Courses / Subjects", path: "/academics/courses" },
      { label: "Attendance", path: "/academics/attendance" },
      { label: "Timetable / Schedule", path: "/academics/timetable" },
      { label: "Assignments", path: "/academics/assignments" },
    ],
  },
  { label: "Examination", path: "/examination" },
  { label: "Library", path: "/library" },
  { label: "Fees & Payments", path: "/fees" },
  { label: "Notices & Circulars", path: "/notices" },
  { label: "Hostel / Accommodation", path: "/hostel" },
  { label: "Events & Activities", path: "/events" },
  { label: "Help / Support", path: "/help" },
  { label: "Settings", path: "/settings" },
  { label: "Placements & Internships", path: "/placements" },
  { label: "Research / Projects", path: "/research" },
];

// Faculty menu
const facultyItems: SidebarItem[] = [
  { label: "Dashboard", path: "/faculty-dashboard" },
  { label: "Profile / My Account", path: "/profile" },
  { label: "Timetable / Schedule", path: "/faculty/timetable" },
  { label: "Attendance", path: "/faculty/attendance" },
  { label: "Assignments", path: "/faculty/assignments" },
  { label: "Notices & Circulars", path: "/notices" },
  { label: "Help / Support", path: "/help" },
  { label: "Settings", path: "/settings" },
];

// Admin menu
const adminItems: SidebarItem[] = [
  { label: "Dashboard", path: "/admin-dashboard" },
  { label: "Manage Users", path: "/admin/users" },
  { label: "Departments", path: "/admin/departments" },
  { label: "Notices & Circulars", path: "/notices" },
  { label: "Settings", path: "/settings" },
  { label: "Help / Support", path: "/help" },
];

const Sidebar: React.FC<{ role?: "student" | "faculty" | "admin" }> = ({
  role = "student",
}) => {
  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      setOpen(false);
    }
  };

  // choose items for role
  let menu: SidebarItem[] = studentItems;
  if (role === "faculty") menu = facultyItems;
  if (role === "admin") menu = adminItems;

  return (
    <>
      {/* Fixed Hamburger toggle button */}

      <div className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-header">{role.toUpperCase()} Portal</div>
        {windowWidth <= 768 && (
          <button
            className="sidebar-toggle-btn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Sidebar"
          >
            {open ? "«" : "☰"}
          </button>
        )}

        <nav>
          {menu.map((item) => {
            if (item.children) {
              const isActive = expanded === item.label;
              return (
                <div key={item.label}>
                  <button
                    className="sidebar-button"
                    onClick={() => setExpanded(isActive ? null : item.label)}
                  >
                    {item.label}
                    <span className={`arrow ${isActive ? "up" : ""}`}>▼</span>
                  </button>
                  {isActive && (
                    <div className="submenu">
                      {item.children.map((child) => (
                        <Link
                          to={child.path}
                          key={child.label}
                          className="submenu-item"
                          onClick={handleLinkClick}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.path!}
                className="sidebar-item"
                onClick={handleLinkClick}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
