import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../features/userSlice";

const Register = ({ setToggle }) => {


    const dispatch =  useDispatch()


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      alert("All fields are required");
      return;
    }


    dispatch(setUser(formData));

    setToggle((prev)=>!prev)

    
    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="h-[450px] w-[320px] bg-white shadow-xl rounded-2xl flex flex-col items-center p-6">
  {/* Title */}
  <h1 className="mt-3 text-2xl font-bold text-gray-800">Create an Account</h1>
  <p className="text-sm text-gray-500 mt-1">Sign up to get started!</p>

  {/* Form */}
  <form
    onSubmit={handleSubmit}
    className="flex flex-col items-center mt-6 w-full space-y-4"
  >
    <input
      onChange={handleChange}
      name="name"
      value={formData.name}
      placeholder="Enter name"
      type="text"
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
    />

    <input
      onChange={handleChange}
      name="email"
      value={formData.email}
      placeholder="Enter email"
      type="email"
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
    />

    <input
      onChange={handleChange}
      name="password"
      value={formData.password}
      placeholder="Enter password"
      type="password"
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
    />

    <input
      type="submit"
      value="Sign Up"
      className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition cursor-pointer"
    />

    <p className="text-sm text-gray-600 mt-2">
      Already have an account?{" "}
      <span
        onClick={() => setToggle((prev) => !prev)}
        className="font-bold text-blue-500 cursor-pointer hover:underline"
      >
        Login
      </span>
    </p>
  </form>
</div>

  );
};

export default Register;
