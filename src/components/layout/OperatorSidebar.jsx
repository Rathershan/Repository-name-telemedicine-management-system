import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUserPlus,
  FaUserInjured,
  FaUserMd,
  FaCalendarCheck,
  FaClipboardList,
  FaBell,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/operator-dashboard",
    },
    {
      name: "Patients",
      icon: <FaUserInjured />,
      path: "/patients",
    },
    {
      name: "Appointment Scheduler",
      path: "/appointment-scheduler",
      icon: <FaCalendarCheck />,
    },
    {
      name: "Appointments",
      icon: <FaCalendarCheck />,
      path: "/appointments",
    },
    {
      name: "Pending Requests",
      icon: <FaClipboardList />,
      path: "/pending-requests",
    },
    {
       name: "New Patient Registration",
       icon: <FaUserPlus />,
       path: "/patient-registration",
    },
    {
      name: "Notifications",
      icon: <FaBell />,
      path: "/notifications",
    },
    {
      name: "Settings",
      icon: <FaCog />,
      path: "/settings",
    },
    {
      name: "Logout",
      icon: <FaSignOutAlt />,
      path: "/login",
    },
  ];

  return (
    <div
      className="bg-primary text-white p-3"
      style={{ width: "260px", minHeight: "100vh" }}
    >
      <h3 className="text-center mb-4">🏥 Telemedicine</h3>

      {menuItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `btn w-100 text-start mb-2 ${
              isActive ? "btn-light text-primary" : "btn-primary"
            }`
          }
        >
          <span className="me-2">{item.icon}</span>
          {item.name}
        </NavLink>
      ))}
    </div>
  );
}

export default Sidebar;