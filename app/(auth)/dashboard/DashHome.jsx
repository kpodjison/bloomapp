"use client";
import GlobalLoader from "@/components/GlobalLoader";
import UserCard from "@/components/UserCard";
import { setUsers } from "@/redux/features/auth/authSlice";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const DashHome = () => {
  const { phone, email, users } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
 const [filteredUsers, setFilteredUsers] = useState([]);
 const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        // console.log(res?.data);
        if (!res?.data) return;
        dispatch(setUsers(res.data));
        setFilteredUsers(res?.data)
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error(error?.response || error);
      }
    };

    fetchUsers();
  }, [dispatch]);

    useEffect(() => {
      const filtered = users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(filtered);
    }, [searchTerm, users]);

  return (
    <div className="container mx-auto py-5 flex justify-center sm:flex-none">
      {loading ? (
        <GlobalLoader />
      ) : (
        <div>
          <div className="w-full max-w-sm min-w-[200px] px-6 mb-6">
            <div className="relative">
              <input
                className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-3 pr-28 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                placeholder="Search users"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 px-6">
            {filteredUsers?.map((user, index) => (
              <UserCard user={user} key={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashHome;
