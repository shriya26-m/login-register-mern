import { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="relative w-full max-w-md h-[500px] overflow-hidden">
        <div
          className={`absolute top-0 left-0 w-full h-full flex transition-transform duration-500 ${
            isLogin ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Login switchToSignup={() => setIsLogin(false)} />
          <Signup switchToLogin={() => setIsLogin(true)} />
        </div>
      </div>
    </div>
  );
};

export default AuthPage;