import LoginForm from "@/components/LoginForm";
import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans w-[80%]  sm:w-[40%] mx-auto my-10">
      <LoginForm />
    </div>
  );
}
