"use client";
import { logout } from "@/redux/features/auth/authSlice";
import { MenuIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";

export default function Navbar() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { userAuth } = useSelector((state) => state.auth);

  const handleLogout = () => {
      dispatch(logout());
      localStorage.removeItem("authBloomUser");
      router.replace('/')
  };
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="text-xl font-bold text-blue-600">
            <a href="/">BloomApp</a>
          </div>
          {userAuth?.phone && (
            <div className="text-xl font-semibold text-white rounded p-2 bg-red-500">
              <button onClick={handleLogout} className="cursor-pointer">
                Logout
              </button>
            </div>
          )}

          <div className="md:hidden">
            <button className="text-gray-700 hover:text-blue-600 focus:outline-none">
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
