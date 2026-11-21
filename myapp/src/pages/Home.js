import { useState, useRef, useEffect } from "react";
import Navbar from "../components/Navbar";
import LoginPopup from "../components/LoginPopup";
import "../components/styles/Home.css";

function Home() {
  const [showPopup, setShowPopup] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowPopup(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <Navbar />

      <div className="home">
        <div className="home-content">
          <h1>BreakBuddy</h1>
          <p>
            An online leave application system that helps employees
            apply for leave easily and track approval status efficiently.
          </p>

          <div className="login-wrapper">
            <button
              className="login-btn"
              onClick={() => setShowPopup(!showPopup)}
            >
              Login
            </button>

            {showPopup && (
              <div ref={popupRef}>
                <LoginPopup />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
