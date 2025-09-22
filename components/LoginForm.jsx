"use client";
import React, { useState } from "react";

const LoginForm = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    setUser((prev) => ({
      ...prev,
      [e?.target?.name]: e?.target?.value,
    }));
  };
  return (
    <div className=" p-5 shadow-2xl">
      <h3 className="text-2xl font-semibold text-center mb-2">Account Login</h3>
      <form className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-600"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={user?.email}
            placeholder="Enter your email"
            className="bapp-form-input"
            onChange={handleInput}
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-600"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            className="bapp-form-input"
            onChange={handleInput}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
