import React from "react";

const UserList = ({ users,onEdit,onDelete }) => {
  return (
    <div className="table-auto w-full border">
      <thead>
        <tr className="bg-gray-200">
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Actions</th>
        </tr>
      </thead>
      
      <tbody>
        {users.map((u) => (
        <tr key={u.id} className="text-center border-b">
          <td>{u.id}</td>
          <td>{u.name?.split(" ")[0] || u.firstName}</td>
          <td>{u.name?.split(" ")[1] || u.lastName}</td>
          <td>{u.email}</td>
          <td>{u.company?.name || u.department}</td>
          <td onClick={()=>onEdit(u)} className="bg-blue-500 text-white px-2 py-1 rounded mr-2">Edit</td>
        <td onClick={()=>onDelete(u.id)} className="bg-red-500 text-white px-2 py-1 rounded mr-2">Delete</td>

        </tr>
      ))}
      </tbody>
    </div>
  );
};

export default UserList;
