import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";

const Login = ({ onLogin, switchToRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLogin(auth.currentUser);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-zinc-900 text-white">
      <div className="p-8 bg-zinc-800 rounded-xl shadow-lg w-full max-w-sm">
        <h1 className="text-xl font-bold mb-4">Login</h1>
        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

        <form onSubmit={handleLogin} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            className="p-2 rounded bg-zinc-700 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="p-2 rounded bg-zinc-700 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="p-2 rounded bg-blue-600 hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-400">
          Don’t have an account?{" "}
          <button
            onClick={switchToRegister}
            className="text-blue-400 underline"
          >
            Register here
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
