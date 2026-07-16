import { createContext, useContext } from "react";
import { AuthContext } from "./AuthContext";
import { roleConfig } from "../utils/constants";

export const RoleContext = createContext(null);

export const RoleProvider = ({ children }) => {
  const { role } = useContext(AuthContext);

  const getRoleConfig = () => {
    return role ? roleConfig[role] : null;
  };

  const isRole = (checkRole) => {
    if (role === "admin") return true; // Admin has all privileges
    return role === checkRole;
  };

  const checkAccess = (requiredRole) => {
    if (!role) return false;
    if (role === "admin") return true;
    return role === requiredRole;
  };

  return (
    <RoleContext.Provider
      value={{
        activeRoleConfig: getRoleConfig(),
        isRole,
        checkAccess,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
};
export default RoleContext;
