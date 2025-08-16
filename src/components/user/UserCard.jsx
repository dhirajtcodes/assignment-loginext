import { MdEdit, MdDelete, MdEmail, MdPhone, MdLanguage } from "react-icons/md";
import { FaHeart } from "react-icons/fa";

export default function UserCard({ user, onLike, onEdit, onDelete }) {
  return (
    <div className="bg-white shadow-md rounded-md overflow-hidden flex flex-col">
      <div className="flex justify-center p-4 bg-gray-50">
        <img
          src={`https://api.dicebear.com/9.x/pixel-art/svg?seed=${user.username}`}
          alt={user.name}
          className="w-28 h-28"
        />
      </div>

      <div className="px-4 py-3 flex flex-col gap-1 text-left">
        <h2 className="font-semibold text-md text-gray-800">{user.name}</h2>
        <p className="flex items-center gap-2 text-gray-600 text-sm">
          <MdEmail className="text-gray-400" /> {user.email}
        </p>
        <p className="flex items-center gap-2 text-gray-600 text-sm">
          <MdPhone className="text-gray-400" /> {user.phone}
        </p>
        <p className="flex items-center gap-2 text-gray-600 text-sm">
          <MdLanguage className="text-gray-400" /> {user.website}
        </p>
      </div>

      <div className="flex justify-around items-center border-t p-2">
        <button
          className={`p-2 text-2xl rounded-full transition font-bold ${
            user.liked ? "bg-red-500 text-white" : "text-red-500 hover:bg-red-100"
          }`}
          onClick={() => onLike(user.id)}
        >
          <FaHeart />
        </button>
        <button
          className="p-2 text-2xl rounded-full text-blue-500 hover:bg-blue-100"
          onClick={() => onEdit(user)}
        >
          <MdEdit />
        </button>
        <button
          className="p-2 text-2xl rounded-full text-gray-600 hover:bg-red-100 hover:text-red-500"
          onClick={() => onDelete(user.id)}
        >
          <MdDelete />
        </button>
      </div>
    </div>
  );
}
