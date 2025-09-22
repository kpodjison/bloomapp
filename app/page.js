"use client";
import GlobalLoader from "@/components/GlobalLoader";
import LoginForm from "@/components/LoginForm";
import { login } from "@/redux/features/auth/authSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Home() {
  const router = useRouter();
  const { userAuth } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const authUserStorage = localStorage.getItem("authBloomUser");
    const authUser = authUserStorage ? JSON.parse(authUserStorage) : null;

    if (authUser?.phone && authUser.phone.trim() !== "") {
      router.replace("/dashboard");
    } else {
      dispatch(login(authUser ?? {}));
    }
  }, [router, dispatch]);

  if (!userAuth) {
    return <GlobalLoader />;
  }

  return (
    <div className="font-sans w-[80%] sm:w-[40%] mx-auto my-10">
      <LoginForm />
    </div>
  );
}
