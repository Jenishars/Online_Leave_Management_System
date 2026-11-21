import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../components/styles/EmployeeDashboard.css";

function EmployeeDashboard() {
  const navigate = useNavigate();

  const [employeeName, setEmployeeName] = useState("");
  const [leaves, setLeaves] = useState([]);

  // Check login + get employee data
  useEffect(() => {
    const employee = localStorage.getItem("employee");

    if (!employee) {
      navigate("/employee-login");
    } else {
      const parsedEmployee = JSON.parse(employee);
      setEmployeeName(parsedEmployee.name);

      fetch(`http://localhost:5000/api/leave/employee/${parsedEmployee.id}`)
      .then((res) => res.json())
      .then((data) => setLeaves(data))
      .catch((err) => console.log(err));
    }
  }, [navigate]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("employee");
    navigate("/", { replace: true });
  };

  // Form states
  const [leaveType, setLeaveType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!leaveType || !fromDate || !reason) {
    alert("⚠️ Please fill all mandatory fields");
    return;
  }

  const employee = JSON.parse(localStorage.getItem("employee"));

  try {
    setLoading(true);

    const response = await fetch(
      "http://localhost:5000/api/leave/apply",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employeeId: employee.id,
          leaveType,
          fromDate,
          toDate,
          reason,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      setMessage("✅ Leave submitted successfully");

      setLeaveType("");
      setFromDate("");
      setToDate("");
      setReason("");

      // Reload leave history
      fetch(
        `http://localhost:5000/api/leave/employee/${employee.id}`
      )
        .then((res) => res.json())
        .then((data) => setLeaves(data));
    }
  } catch (error) {
    setMessage("❌ Error submitting leave");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="dashboard">

      {/* Header */}
      <div className="header">
        <h2>Employee Leave Dashboard</h2>

        <div className="user">
          <span>{employeeName}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* Apply Leave */}
      <div className="box">
        <h3>Apply for Leave</h3>
        {message && <p className="success-message">{message}</p>}

        <form onSubmit={handleSubmit}>
          <label>Leave Type:</label>
          <select
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
            required
          >
            <option value="">Select Leave Type</option>
            <option>Vacation Leave</option>
            <option>Casual Leave</option>
            <option>Sick Leave</option>
            <option>Emergency Leave</option>
          </select>

          <div className="row">
            <div className="date-field">
              <label>From Date:</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                required
              />
            </div>

            <div className="date-field">
              <label>To Date (optional):</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>
          </div>

          <label>Reason:</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            placeholder="Enter reason"
          ></textarea>

          <button type="submit" className="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      </div>

      {/* Leave History */}

      <div className="box">
  <h3>Leave History</h3>

  <div className="table">
    <div className="table-header">
      <span>Type</span>
      <span>Duration</span>
      <span>Status</span>
    </div>

    {leaves.length === 0 ? (
      <p style={{ padding: "10px" }}>No leave records found</p>
    ) : (
      leaves.map((leave) => (
        <div className="table-row" key={leave._id}>
          <span>{leave.leaveType}</span>
          <span>
            {new Date(leave.fromDate).toLocaleDateString()}{" "}
            {leave.toDate &&
              ` - ${new Date(leave.toDate).toLocaleDateString()}`}
          </span>
          <span className={leave.status.toLowerCase()}>
            {leave.status}
          </span>
        </div>
      ))
    )}
  </div>
</div>
    
    </div>
  );
}

export default EmployeeDashboard;