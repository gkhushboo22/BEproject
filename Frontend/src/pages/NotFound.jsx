import React from "react";
import { Link } from "react-router-dom";
import { C } from "../utils/colors";

export const NotFound = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: C.bg,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        padding: 20,
      }}
    >
      <div style={{ fontSize: 72, fontWeight: 800, color: C.primary, marginBottom: 8 }}>404</div>
      <div style={{ fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 8 }}>
        Page Not Found
      </div>
      <div style={{ fontSize: 14, color: C.textSub, marginBottom: 24, textAlign: "center" }}>
        The page you are looking for might have been removed or is temporarily unavailable.
      </div>
      <Link
        to="/login"
        style={{
          padding: "10px 20px",
          borderRadius: 8,
          background: C.primary,
          color: "#fff",
          textDecoration: "none",
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        Back to Safety
      </Link>
    </div>
  );
};

export default NotFound;
