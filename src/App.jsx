import { useState } from "react";
import Home from "./pages/Home";
import EditModal from "./components/user/EditModal";
import { UserProvider } from "./context/UserContext";

function App() {
  const [editingUser, setEditingUser] = useState(null);

  const handleSave = (updatedUser) => {
    // eslint-disable-next-line no-console
    console.log("Updated user:", updatedUser);
    setEditingUser(null);
  };

  return (
    <>
      <UserProvider>
        <Home onEdit={setEditingUser} />
        <EditModal
          user={editingUser}
          isOpen={!!editingUser}
          onClose={() => setEditingUser(null)}
          onSave={handleSave}
        />
      </UserProvider>
    </>
  );
}

export default App;
