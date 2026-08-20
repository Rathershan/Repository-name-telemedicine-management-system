import { useState, useEffect } from "react";
import {
  FaBell,
  FaUserCircle,
  FaCalendarAlt,
  FaClock,
} from "react-icons/fa";

function DashboardHeader() {

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  const currentDate = currentTime.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const liveTime = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const hour = currentTime.getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  }

  return (

    <div className="d-flex justify-content-between align-items-center bg-white shadow rounded p-3 mb-4">

      <div>

        <h3 className="fw-bold mb-1">
          Operator Dashboard
        </h3>

        <small className="text-muted">
          {greeting}, Welcome Back!
        </small>

      </div>

      <div className="d-flex align-items-center">

        <div className="text-end me-4">

          <div className="fw-semibold">
            <FaCalendarAlt className="me-2 text-primary" />
            {currentDate}
          </div>

          <div className="fw-bold text-success">
            <FaClock className="me-2" />
            {liveTime}
          </div>

        </div>

        <button
          className="btn btn-light position-relative me-4"
        >

          <FaBell size={20} />

          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            3
          </span>

        </button>

        <div className="d-flex align-items-center">

          <FaUserCircle
            size={45}
            className="text-primary me-3"
          />

          <div>

            <h6 className="mb-0 fw-bold">
              Operator
            </h6>

            <small className="text-success">
              ● Online
            </small>

          </div>

        </div>

      </div>

    </div>

  );
}

export default DashboardHeader;