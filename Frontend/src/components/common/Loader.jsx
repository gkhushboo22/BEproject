import React from "react";
import { C } from "../../utils/colors";

export const Loader = ({ size = 40, color = C.primary }) => {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: 20 }}>
      <div
        style={{
          width: size,
          height: size,
          border: `4px solid ${C.border}`,
          borderTop: `4px solid ${color}`,
          borderRadius: "50%",
          animation: "activityhub-spin 1s linear infinite",
        }}
      />
      <style>{`
        @keyframes activityhub-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Loader;
