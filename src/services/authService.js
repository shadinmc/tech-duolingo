export const login = (username, role) => {
  const user = {
    username,
    role, // "USER" or "ADMIN"
  };
  localStorage.setItem("user", JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const logout = () => {
  localStorage.removeItem("user");
};
