"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const LoginForm = () => {
  const router = useRouter();
  const [user, setUser] = useState({
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleInput = (e) => {
    setUser((prev) => ({
      ...prev,
      [e?.target?.name]: e?.target?.value,
    }));
  };
  const handleSubmit = (e) => {
    e?.preventDefault();
    setError("");

    const phoneRegex = /^\+254\d{9}$/;
    if (!user?.phone) {
      setError("Phone number is required");
      return;
    }
    if (!phoneRegex.test(user?.phone)) {
      setError("Phone number must start with +254 and be 12 digits long");
      return;
    }
    if (user?.phone === "+254712345678") {
      localStorage.setItem("authBloomUser", JSON.stringify(user));
      router.replace("/dashboard");
    } else {
      setError("Invalid phone number");
    }
  };
  return (
    <div className=" p-5 shadow-2xl">
      <h3 className="text-2xl font-semibold text-center mb-2">Account Login</h3>
      <form className="space-y-5" onSubmit={handleSubmit}>
        {error && <div className="bg-red-300 p-3 rounded">{error}</div>}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-600"
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={user?.phone}
            placeholder="Enter your phone number"
            className="bapp-form-input"
            onChange={handleInput}
          />
        </div>
        {/* <div>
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
        </div> */}

        {/* <div>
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
        </div> */}

        <button
          type="submit"
          className="cursor-pointer w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
