"use client";

import GlobalLoader from "@/components/GlobalLoader";
import { login } from "@/redux/features/auth/authSlice";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Layout = ({ children }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { userAuth } = useSelector((state) => state.auth);

  useEffect(() => {
    const authUserStorage = localStorage.getItem("authBloomUser");
    const authUser = authUserStorage ? JSON.parse(authUserStorage) : null;

    if (!authUser?.phone || authUser.phone.trim() === "") {
      router.replace("/"); 
    } else {
      dispatch(login(authUser));
    }
  }, [router, dispatch]);

  if (!userAuth?.phone) {
    return <GlobalLoader />; 
  }

  return <div>{children}</div>;
};

export default Layout;
