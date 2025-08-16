import React from "react";
import { useUsers } from "../context/UserContext";
import UserCard from "../components/user/UserCard";
import Loader from "../components/common/loader/Loader";

const Home = ({ onEdit }) => {
  const { users, loading, deleteUser, toggleLike } = useUsers();

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onLike={toggleLike}
          onEdit={onEdit}
          onDelete={deleteUser}
        />
      ))}
    </div>
  );
};

export default Home;
