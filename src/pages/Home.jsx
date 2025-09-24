import React, { useEffect, useState } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import { getUsers, createUser, deleteUser, updateUser } from "../api";
const Home = () => {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
console.log(editing)
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (error) {
      alert("Failed to fetch users");
    }
  };

  const handleAdd = async (data) => {
    try {
      await createUser(data);
      alert("User added successfully");
      setShowForm(false);
      fetchUsers();
    } catch (error) {
      alert("Failed to add user");
    }
  };

  const handleUpdate = async(data) => {
    try {
      await updateUser(editing.id,data)
      alert("User updated successfully")
      setEditing(null)
      setShowForm(false)
      fetchUsers()
    } catch (error) {
      alert("failed to update user")
    }
  };

  const handleDelete=async(id)=>{
    if (!window.confirm("Are you sure to delete this uset?")) return
    try {
      await deleteUser(id)
      alert("User deleted successfully")
    } catch (error) {
      alert("failed to delete user")
    }

  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">USER MANAGEMENT</h1>
      <button
        onClick={() => {
          setEditing(null);
          setShowForm(true);
        }}
        className="bg-blue-500 text-white px-4 py-2"
      >
        Add User
      </button>

      {showForm && (
        <UserForm
          intitalData={editing}
          onSubmit={editing ? handleUpdate : handleAdd}
          onCancel={()=>setShowForm(false)}
        />
      )}
      <UserList users={users} onEdit={(u)=>{setEditing(u);setShowForm(true)}} onDelete={handleUpdate} />
    </div>
  );
};

export default Home;
