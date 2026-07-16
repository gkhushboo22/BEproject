import React from "react";
import { useNavigate } from "react-router-dom";
import RegisterForm from "../../components/auth/RegisterForm";
import { C } from "../../utils/colors";

export const Register = () => {
  const navigate = useNavigate();

  const handleRegisterSuccess = (role) => {
    navigate(`/${role}/dashboard`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d3b66",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div style={{ width: "100%", maxWidth: 460 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: "#fff", letterSpacing: -1 }}>
            ActivityHub
          </div>
        </div>
        <div
          style={{
            background: "#fff",
            borderRadius: 20,
            padding: 32,
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 8,
              marginBottom: 24,
              background: "#F4F4F5",
              borderRadius: 10,
              padding: 4,
            }}
          >
            <button
              onClick={() => navigate("/login")}
              style={{
                flex: 1,
                padding: "8px 0",
                borderRadius: 7,
                border: "none",
                cursor: "pointer",
                background: "transparent",
                color: C.textSub,
                fontWeight: 500,
                fontSize: 13,
              }}
            >
              Sign in
            </button>
            <button
              onClick={() => navigate("/register")}
              style={{
                flex: 1,
                padding: "8px 0",
                borderRadius: 7,
                border: "none",
                cursor: "pointer",
                background: "#fff",
                color: C.text,
                fontWeight: 700,
                fontSize: 13,
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
              }}
            >
              Register
            </button>
          </div>

          <RegisterForm onRegisterSuccess={handleRegisterSuccess} />
        </div>
      </div>
    </div>
  );
};

export default Register;
