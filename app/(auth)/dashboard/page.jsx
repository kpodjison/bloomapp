"use client";
import GlobalLoader from "@/components/GlobalLoader";
import UserCard from "@/components/UserCard";
import { setUsers } from "@/redux/features/auth/authSlice";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const page = () => {
  const { phone, email, users } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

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
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error(error?.response || error);
      }
    };

    fetchUsers();
  }, [dispatch]);

  return (
    <div className="container mx-auto py-5 flex justify-center sm:flex-none">
      {loading ? (
        <GlobalLoader />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 px-6">
          {users?.map((user, index) => (
            <UserCard user={user} key={index} />
          ))}
        </div>
      )}
    </div>
  );
};

export default page;
