import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/styles/AdminApproval.css";

function AdminApproval() {

  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/", { replace: true });
  };

  // Fetch all leave requests
  useEffect(() => {
    fetch("http://localhost:5000/api/leave")
      .then((res) => res.json())
      .then((data) => setLeaves(data))
      .catch((err) => console.log(err));
  }, []);

  // Approve / Reject leave
  const updateStatus = async (id, status) => {

    try {

      await fetch(`http://localhost:5000/api/leave/status/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      });

      // refresh list
      const res = await fetch("http://localhost:5000/api/leave");
      const data = await res.json();
      setLeaves(data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="dashboard">

      {/* Navbar */}
      <div className="navbarr">
        <h2>Admin Leave Approval</h2>

        <div className="admin-info">
          <span>Admin</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Leave Requests */}
      <h3>Leave Requests</h3>

      <table className="leave-table">

        <thead>
          <tr>
            <th>Employee</th>
            <th>Leave Type</th>
            <th>Duration</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {leaves.length === 0 ? (
            <tr>
              <td colSpan="6">No leave requests found</td>
            </tr>
          ) : (
            leaves.map((leave) => (
              <tr key={leave._id}>

                <td>{leave.employeeId?.name}</td>

                <td>{leave.leaveType}</td>

                <td>
                  {new Date(leave.fromDate).toLocaleDateString()}
                  {leave.toDate &&
                    ` - ${new Date(leave.toDate).toLocaleDateString()}`}
                </td>

                <td>{leave.reason}</td>

                <td>{leave.status}</td>

                <td>

                  <button
                    className="approve"
                    onClick={() => updateStatus(leave._id, "Approved")}
                  >
                    Approve
                  </button>

                  <button
                    className="reject"
                    onClick={() => updateStatus(leave._id, "Rejected")}
                  >
                    Reject
                  </button>

                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default AdminApproval;