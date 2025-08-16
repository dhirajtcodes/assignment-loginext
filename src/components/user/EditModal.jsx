import { MdClose } from "react-icons/md";

export default function EditModal({ user, isOpen, onClose, onSave }) {
  if (!isOpen) {
    return null;
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUser = {
      ...user,
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      website: e.target.website.value,
    };
    onSave(updatedUser);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-lg shadow-lg w-[450px]">
        <div className="flex justify-between items-center border-b px-4 py-2">
          <h2 className="text-base font-semibold">Basic Modal</h2>
          <button className="text-gray-500 hover:text-gray-700" onClick={onClose}>
            <MdClose size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
          <div className="flex items-center">
            <label htmlFor="name" className="w-20 text-sm font-medium text-gray-700">
              <span className="text-red-500">*</span> Name :
            </label>
            <input
              name="name"
              defaultValue={user.name}
              className="flex-1 border rounded-md p-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label htmlFor="email" className="w-20 text-sm font-medium text-gray-700">
              <span className="text-red-500">*</span> Email :
            </label>
            <input
              name="email"
              defaultValue={user.email}
              className="flex-1 border rounded-md p-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label htmlFor="phone" className="w-20 text-sm font-medium text-gray-700">
              <span className="text-red-500">*</span> Phone :
            </label>
            <input
              name="phone"
              defaultValue={user.phone}
              className="flex-1 border rounded-md p-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label htmlFor="website" className="w-20 text-sm font-medium text-gray-700">
              <span className="text-red-500">*</span> Website :
            </label>
            <input
              name="website"
              defaultValue={user.website}
              className="flex-1 border rounded-md p-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              className="px-4 py-2 text-sm bg-gray-200 rounded-md hover:bg-gray-300"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              OK
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
