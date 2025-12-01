import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export default function UserProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem("users");
    return stored ? JSON.parse(stored) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem("currentUser");
    return stored ? JSON.parse(stored) : null;
  });

  // Save to localStorage when updated
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser)
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    else localStorage.removeItem("currentUser");
  }, [currentUser]);

  // Add item to current user's cart
  const addToCart = (product) => {
    if (!currentUser) {
      alert("Please sign in first.");
      return;
    }

    const updatedUsers = users.map((u) =>
      u.username === currentUser.username
        ? { ...u, cart: [...u.cart, product] }
        : u
    );

    const updatedCurrent = updatedUsers.find(
      (u) => u.username === currentUser.username
    );

    setUsers(updatedUsers);
    setCurrentUser(updatedCurrent);
  };

  // Remove item from current user's cart
  const removeFromCart = (productId) => {
    if (!currentUser) return;

    const updatedUsers = users.map((u) =>
      u.username === currentUser.username
        ? { ...u, cart: u.cart.filter((item) => item.id !== productId) }
        : u
    );

    const updatedCurrent = updatedUsers.find(
      (u) => u.username === currentUser.username
    );

    setUsers(updatedUsers);
    setCurrentUser(updatedCurrent);
  };

  // Login
  const login = (username, password) => {
    const found = users.find(
      (u) => u.username === username && u.password === password
    );
    if (!found) return false;

    setCurrentUser(found);
    return true;
  };

  // Register
  const register = (username, password) => {
    if (users.find((u) => u.username === username)) return false;

    const newUser = { username, password, cart: [] };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  // Logout
  const logout = () => setCurrentUser(null);

  return (
    <UserContext.Provider
      value={{
        users,
        currentUser,
        login,
        register,
        logout,
        addToCart,
        removeFromCart, // ✅ added here
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
