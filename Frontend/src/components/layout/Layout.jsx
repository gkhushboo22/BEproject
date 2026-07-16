import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { C } from "../../utils/colors";

export const Layout = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Sidebar />
      <div style={{ marginLeft: 220, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />
        <main style={{ padding: "8px 28px 24px", maxWidth: 1200, width: "100%", boxSizing: "border-box", flex: 1 }}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
