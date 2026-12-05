import React, { createContext, useState } from "react";

const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem("token");
    } catch (error) {
      console.log("Error: ", error);
      return null;
    }
  });
  const [user, setUser] = useState(() => {
    try {
        const saved = localStorage.getItem("user")
        return saved ? JSON.parse(saved) : []
    } catch (error) {
        console.log("Error", error)
        return []
    }
  })
  const [isNewUser, setIsNewUser] = useState(false);

  const login = async (email, password) => {
    if (email && password) {
      const savedUser = JSON.parse(localStorage.getItem("user"))
      if (savedUser && savedUser.email === email && savedUser.password === password){
        localStorage.setItem("token", "fake-token");
        setToken("fake-token")
        setUser(savedUser);
        setIsNewUser(false);
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  const signup = async (userName, email, password) => {
    if (userName && email && password) {
       const userData = {userName, email, password}
       localStorage.setItem("token", "fake-token");
       localStorage.setItem("user", JSON.stringify(userData));
       setToken("fake-token");
       setUser(userData);
       setIsNewUser(true);
       return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider
      value={{ token, isAuthenticated: !!token, login, logout, signup, user, isNewUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };
