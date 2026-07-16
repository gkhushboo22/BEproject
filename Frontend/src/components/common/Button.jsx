import React from "react";
import { C } from "../../utils/colors";

export const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  style = {},
  disabled = false,
}) => {
  const getStyles = () => {
    let base = {
      padding: "10px 18px",
      borderRadius: 8,
      border: "none",
      fontWeight: 600,
      fontSize: 13,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.6 : 1,
      transition: "all 0.2s ease",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
    };

    if (variant === "primary") {
      return {
        ...base,
        background: C.primary,
        color: "#fff",
        ...style,
      };
    }
    if (variant === "secondary") {
      return {
        ...base,
        border: `1px solid ${C.border}`,
        background: "#fff",
        color: C.text,
        ...style,
      };
    }
    if (variant === "success") {
      return {
        ...base,
        background: C.success,
        color: "#fff",
        ...style,
      };
    }
    if (variant === "danger") {
      return {
        ...base,
        background: C.danger,
        color: "#fff",
        ...style,
      };
    }
    if (variant === "text") {
      return {
        ...base,
        background: "none",
        color: C.textSub,
        padding: 0,
        ...style,
      };
    }
    return { ...base, ...style };
  };

  return (
    <button type={type} onClick={onClick} style={getStyles()} disabled={disabled}>
      {children}
    </button>
  );
};
export default Button;
