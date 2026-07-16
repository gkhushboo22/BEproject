import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { C } from "../../utils/colors";
import { roleConfig, navItems } from "../../utils/constants";
import { useAuth } from "../../hooks/useAuth";

export const Sidebar = () => {
  const { role, user, logout } = useAuth();
  const navigate = useNavigate();

  if (!role) return null;
  const rc = roleConfig[role];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      style={{
        width: 220,
        minHeight: "100vh",
        background: C.sidebar,
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 100,
      }}
    >
      <div style={{ padding: "24px 20px 16px", borderBottom: "1px solid #27272A" }}>
        <div style={{ fontWeight: 800, fontSize: 18, color: "#fff", letterSpacing: -0.5 }}>ActivityHub</div>
        <div style={{ fontSize: 11, color: C.sidebarText, marginTop: 2 }}>PVPIT Budhgaon</div>
      </div>
      <div style={{ padding: "16px 12px", borderBottom: "1px solid #27272A" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: rc.color + "30",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
            }}
          >
            {rc.icon}
          </div>
          <div>
            <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{user?.name || "User"}</div>
            <div style={{ color: rc.color, fontSize: 11, fontWeight: 600 }}>{rc.label}</div>
          </div>
        </div>
      </div>
      <nav style={{ flex: 1, padding: "12px 8px" }}>
        {navItems[role].map((item) => {
          const path = `/${role}/${item.id}`;
          return (
            <NavLink
              key={item.id}
              to={path}
              style={({ isActive }) => ({
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 12px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                marginBottom: 2,
                background: isActive ? C.primary + "25" : "transparent",
                color: isActive ? "#fff" : C.sidebarText,
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                textAlign: "left",
                textDecoration: "none",
                boxSizing: "border-box",
              })}
            >
              <span style={{ fontSize: 14 }}>{item.icon}</span>
              {item.label}
            </NavLink>
          );
        })}
      </nav>
      <button
        onClick={handleLogout}
        style={{
          margin: "0 8px 16px",
          padding: "9px 12px",
          borderRadius: 8,
          border: "none",
          background: "#27272A",
          color: C.sidebarText,
          cursor: "pointer",
          fontSize: 13,
          textAlign: "left",
        }}
      >
        ← Sign out
      </button>
    </div>
  );
};

export default Sidebar;
