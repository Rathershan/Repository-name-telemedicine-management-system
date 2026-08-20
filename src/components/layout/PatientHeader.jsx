import { useEffect, useState } from "react";

function PatientHeader() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const date = currentTime.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const time = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <div className="bg-white shadow-sm p-3 d-flex justify-content-between align-items-center">
      <div>
        <h4 className="mb-0">👤 Patient Portal</h4>
        <small className="text-muted">Telemedicine Management System</small>
      </div>

      <div className="text-end">
        <div className="fw-bold">{date}</div>
        <div className="text-primary">{time}</div>
        <small className="text-muted">Welcome, Patient</small>
      </div>
    </div>
  );
}

export default PatientHeader;