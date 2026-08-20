import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaCalendarCheck,
  FaClipboardList,
  FaVideo,
  FaFileMedical,
  FaPills,
  FaUser,
  FaBell,
  FaSignOutAlt,
} from "react-icons/fa";

function PatientSidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/patient-dashboard",
    },
    {
      name: "My Appointments",
      icon: <FaClipboardList />,
      path: "/my-appointments",
    },
    {
      name: "Patient Consultation Room",
      icon: <FaVideo />,
      path: "/patient-consultation",
    },
    {
      name: "Medical Records",
      icon: <FaFileMedical />,
      path: "/medical-records",
    },
    {
      name: "Prescriptions",
      icon: <FaPills />,
      path: "/prescriptions",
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
        🏥 Patient Portal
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
          <span className="me-2">
            {item.icon}
          </span>

          {item.name}
        </NavLink>
      ))}
    </div>
  );
}

export default PatientSidebar;