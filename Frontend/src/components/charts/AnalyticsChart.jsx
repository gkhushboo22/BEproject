import React from "react";
import { C } from "../../utils/colors";
import ProgressBar from "../common/ProgressBar";

export const AnalyticsChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {data.map(({ label, value, max = 100, subText }) => (
        <div key={label} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 13,
              lineHeight: 1.2,
            }}
          >
            <span style={{ fontWeight: 600, color: C.text }}>{label}</span>
            {subText && <span style={{ color: C.textSub }}>{subText}</span>}
          </div>
          <ProgressBar value={value} max={max} height={8} />
        </div>
      ))}
    </div>
  );
};

export default AnalyticsChart;
