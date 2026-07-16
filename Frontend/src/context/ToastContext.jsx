import React, { createContext, useState, useCallback } from "react";
import Toast from "../components/common/Toast";

export const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toastMsg, setToastMsg] = useState(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
  }, []);

  const closeToast = useCallback(() => {
    setToastMsg(null);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toastMsg && <Toast msg={toastMsg} onClose={closeToast} />}
    </ToastContext.Provider>
  );
};
export default ToastContext;
