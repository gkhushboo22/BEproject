import React from "react";
import { C } from "../../utils/colors";

export const Table = ({ cols, rows, onRow }) => {
  return (
    <div style={{ overflowX: "auto", width: "100%" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "#FAFAFA", borderBottom: `1px solid ${C.border}` }}>
            {cols.map((c) => (
              <th
                key={c}
                style={{
                  padding: "10px 14px",
                  textAlign: "left",
                  fontWeight: 600,
                  color: C.textSub,
                  fontSize: 12,
                }}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              onClick={() => onRow && onRow(r)}
              style={{
                borderBottom: `1px solid ${C.border}`,
                cursor: onRow ? "pointer" : "default",
                background: i % 2 ? "#FAFAFA" : C.card,
                transition: "background 0.15s ease",
              }}
              onMouseEnter={(e) => {
                if (onRow) e.currentTarget.style.background = C.primaryLight;
              }}
              onMouseLeave={(e) => {
                if (onRow) e.currentTarget.style.background = i % 2 ? "#FAFAFA" : C.card;
              }}
            >
              {Object.values(r).map((v, j) => (
                <td key={j} style={{ padding: "10px 14px", color: C.text }}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
