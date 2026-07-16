import React from "react";
import { C } from "../../utils/colors";
import { useAuth } from "../../hooks/useAuth";

export const Navbar = () => {
  const { user } = useAuth();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "16px 28px 0px",
        background: "transparent",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13 }}>
        <span style={{ color: C.textSub }}>Signed in as:</span>
        <span style={{ fontWeight: 600, color: C.text }}>{user?.name || "User"}</span>
      </div>
    </header>
  );
};

export default Navbar;
