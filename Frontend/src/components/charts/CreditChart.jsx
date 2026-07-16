import React from "react";
import { C } from "../../utils/colors";

export const CreditChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {data.map(({ label, value, color }) => (
        <div key={label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: color,
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1, fontSize: 13, color: C.text }}>{label}</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{value}%</div>
        </div>
      ))}
    </div>
  );
};

export default CreditChart;
