import React from "react";
import { C } from "../../utils/colors";

export const Footer = () => {
  return (
    <footer
      style={{
        padding: "24px 28px",
        textAlign: "center",
        fontSize: 12,
        color: C.textSub,
        marginTop: 40,
        background: "transparent",
      }}
    >
      &copy; {new Date().getFullYear()} ActivityHub PVPIT Budhgaon. All rights reserved.
    </footer>
  );
};

export default Footer;
