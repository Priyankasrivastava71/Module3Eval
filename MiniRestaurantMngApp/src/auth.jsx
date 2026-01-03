export const login = (email, password) => {
  if (email === "admin@gmail.com" && password === "admin123") {
    localStorage.setItem("isauth", "true");
    localStorage.setItem("role", "admin");
    return "admin";
  }

  if (email === "customer@gmail.com" && password === "cust123") {
    localStorage.setItem("isauth", "true");
    localStorage.setItem("role", "customer");
    return "customer";
  }

  return null;
};

export const isauth = () =>
  localStorage.getItem("isauth") === "true";

export const getRole = () => localStorage.getItem("role");

export const logout = () => localStorage.clear();