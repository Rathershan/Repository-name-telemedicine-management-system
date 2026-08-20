import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaClock,
  FaCalendarCheck,
  FaVideo,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

function DoctorSidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/doctor-dashboard",
    },
    {
      name: "Availability",
      icon: <FaClock />,
      path: "/doctor-availability",
    },
    {
      name: "Today's Appointments",
      icon: <FaCalendarCheck />,
      path: "/today-appointments",
    },
    {
      name: "Consultation",
      icon: <FaVideo />,
      path: "/consultation",
    },
    {
      name: "Profile",
      icon: <FaUser />,
      path: "/doctor-profile",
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
      <h3 className="text-center mb-4">
        👨‍⚕️ Doctor
      </h3>

      {menuItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `btn w-100 text-start mb-2 ${
              isActive ? "btn-light text-primary" : "btn-primary text-white"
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

export default DoctorSidebar;