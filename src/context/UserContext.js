import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../constant/baseUrl";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await axios.get(BASE_URL, {
        headers: { "Cache-Control": "no-cache" },
      });
      setUsers(res.data);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((item) => item.id !== id));
  };

  const updateUser = (updatedUser) => {
    setUsers((prev) => prev.map((item) => (item.id === updatedUser.id ? updatedUser : item)));
  };

  const toggleLike = (id) => {
    setUsers((prev) =>
      prev.map((item) => (item.id === id ? { ...item, liked: !item.liked } : item))
    );
  };

  return (
    <UserContext.Provider value={{ users, loading, deleteUser, updateUser, toggleLike }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => useContext(UserContext);
