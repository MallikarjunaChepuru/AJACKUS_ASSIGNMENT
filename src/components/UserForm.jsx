import React, { useEffect, useState } from "react";

const UserForm = ({intitalData,onSubmit,onCancel}) => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  useEffect(()=>{
    if (intitalData){
        setForm({
            firstName:intitalData.name?.split(" ")[0] || intitalData.firstName,
            laststName:intitalData.name?.split(" ")[1] || intitalData.lastName,
            email:intitalData.email,
            department:intitalData.company?.name || intitalData.department
        })
    }
  },[intitalData])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit=(e)=>{
    e.preventDefault()
    if (!form.firstName || !form.email){
        alert("First Name and email are required")
        return
    }
    onSubmit(form)
  }

  return (
    <form className="p-4 border rounded shadow-md" onSubmit={handleSubmit}>
      <input
        type="text"
        name="firstName"
        placeholder="First Name"
        className="border p-2 w-full mb-2"
        onChange={handleChange}
        value={form.firstName}
      />
      <input
        type="text"
        name="lastName"
        placeholder="Last Name"
        className="border p-2 w-full mb-2"
        onChange={handleChange}
        value={form.lastName}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        className="border p-2 w-full mb-2"
        onChange={handleChange}
        value={form.email}
      />

      <input
        type="text"
        name="department"
        placeholder="Department"
        className="border p-2 w-full mb-2"
        onChange={handleChange}
        value={form.department}
      />

      <div className="flex justify-end gap-2">
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Save
        </button>
        <button type="button" className="bg-gray-500  px-4 py-2 rounded">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default UserForm;
