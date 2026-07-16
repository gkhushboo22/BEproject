import React from "react";
import { C } from "../../utils/colors";
import { pct } from "../../utils/helpers";

export const ProgressBar = ({ value, max, color = C.primary, height = 6 }) => {
  const p = Math.min(100, pct(value, max));
  return (
    <div style={{ background: C.border, borderRadius: 999, height, overflow: "hidden", width: "100%" }}>
      <div
        style={{
          width: `${p}%`,
          height: "100%",
          background: p < 50 ? C.danger : p < 75 ? C.warning : color,
          borderRadius: 999,
          transition: "width 0.5s ease",
        }}
      />
    </div>
  );
};

export default ProgressBar;
