import { roleConfig } from "../utils/constants";

const sampleUsers = {
  student: { name: "Aditya Sharma", email: "student@pvpit.edu", roll: "CE21001" },
  mentor: { name: "Prof. Meera Nair", email: "mentor@pvpit.edu" },
  hod: { name: "Dr. Suhas Patil", email: "hod@pvpit.edu" },
  committee: { name: "Vikram More", email: "committee@pvpit.edu" },
  admin: { name: "Admin User", email: "admin@pvpit.edu" },
};

export const authService = {
  login: async (role, email, password) => {
    // Mock login API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!role || !roleConfig[role]) {
          reject(new Error("Select a valid role to continue"));
          return;
        }
        if (!email || !password) {
          reject(new Error("Enter your email and password"));
          return;
        }
        const user = sampleUsers[role] || { name: "Demo User", email };
        resolve({ role, user });
      }, 300);
    });
  },

  register: async (role, userData) => {
    // Mock registration API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!role || !roleConfig[role]) {
          reject(new Error("Select your role"));
          return;
        }
        if (!userData.name || !userData.email || !userData.password) {
          reject(new Error("Fill all fields"));
          return;
        }
        resolve({
          role,
          user: { name: userData.name, email: userData.email, roll: userData.roll, dept: userData.dept },
        });
      }, 300);
    });
  },
};
export default authService;
