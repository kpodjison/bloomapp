"use client";
import UserCard from "@/components/UserCard";
import axios from "axios";
import React, { useEffect, useState } from "react";

const page = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    //fetch user data
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        // console.log(res?.data)
        setUsers(res?.data);
      })
      .catch((error) => {
        setUsers([])
        console.log(error?.response);
      });
  }, []);

  return (
    <div className="container mx-auto py-5 flex justify-center sm:flex-none">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 px-6">
        {users?.map((user, index) => (
          <UserCard user={user} key={index}/>
        ))}
  
      </div>
    </div>
  );
};

export default page;
