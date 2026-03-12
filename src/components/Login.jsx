import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logInUser } from "../features/userSlice";
import { toast } from "react-toastify";

const Login = ({ setToggle }) => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const users = useSelector((state)=> state.user.users);

  const dispatch = useDispatch();

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("All fields are required");
      return;
    }

    const matchedUser = users.find((item)=> item.email === formData.email);

    if (!matchedUser) {
  toast.error("User not found! Register first");
  return;
}
if(matchedUser.email !== formData.email){
  toast.error("invalid email")
  return;
}

if (matchedUser.password !== formData.password) {
  toast.error("Invalid password");
  return;
} else {
  toast.success("Login successful");
}


    dispatch(logInUser(matchedUser))

    

    
    setFormData({
      email: "",
      password: "",
    });
  };

  return (
    <div className="h-[400px] w-[320px] bg-white shadow-xl rounded-2xl flex flex-col items-center p-6">
  {/* Title */}
  <h1 className="mt-3 text-2xl font-bold text-gray-800">Login</h1>
  <p className="text-sm text-gray-500 mt-1">Welcome back! Please login to your account.</p>

  {/* Form */}
  <form
    onSubmit={handleSubmit}
    className="flex flex-col items-center mt-6 w-full space-y-4"
  >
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
      value="Login"
      className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition cursor-pointer"
    />

    <p className="text-sm text-gray-600 mt-2">
      Don&apos;t have an account?{" "}
      <span
        onClick={() => setToggle((prev) => !prev)}
        className="font-bold text-blue-500 cursor-pointer hover:underline"
      >
        Register
      </span>
    </p>
  </form>
</div>

  );
};

export default Login;
