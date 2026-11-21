import "./LoginPopup.css";

import { useNavigate } from "react-router-dom";

function LoginPopup() {
  const navigate = useNavigate();

  return (
    <div className="login-popup">
      <button className="popup-btn employee" onClick={() => navigate("/employee-login")}>
        Employee
      </button>

      <button className="popup-btn admin" onClick={() => navigate("/admin-login")}>
        Admin
      </button>
    </div>
  );
}

export default LoginPopup;

