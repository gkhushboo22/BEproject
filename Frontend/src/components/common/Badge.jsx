import React from "react";
import { statusColor } from "../../utils/helpers";

export const Badge = ({ status }) => {
  const s = statusColor(status);
  return (
    <span
      style={{
        background: s.bg,
        color: s.text,
        fontSize: 11,
        fontWeight: 600,
        padding: "2px 8px",
        borderRadius: 999,
        display: "inline-block",
      }}
    >
      {s.label}
    </span>
  );
};
export default Badge;
