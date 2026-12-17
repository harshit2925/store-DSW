"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/auth";
import { saveToken } from "@/utils/token";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setLoading(true);

        try{
            const data = await login(username, password);
            saveToken(data.token);
            router.push("/");
        } catch(err){
            setError(
            err.message.includes("401")
            ? "Wrong username or password"
            : "Something went wrong. Please try again"
            );
            setLoading(false);
        }
        
    }

    return (
    <main className="mx-auto w-full max-w-sm px-6 py-6">
      <h1 className="text-center text-3xl font-bold tracking-tight">Welcome back</h1>
      <p className="mb-8 mt-2 text-center text-gray-600">Log in to your account</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username" className="block font-medium">Username</label>
        <input
          id="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          autoComplete="username"
          required
          className="mb-4 mt-2 w-full rounded-lg border border-gray-400 px-4 py-2"
        />

        <label htmlFor="password" className="block font-medium">Password</label>
        <div className="relative mb-4 mt-2">
        <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
            className="w-full rounded-lg border border-gray-400 py-2 pl-4 pr-12"
        />
        <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 cursor-pointer px-3 text-gray-600 hover:text-black"
        >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
            {showPassword && <path d="M4 4l16 16" />}
            </svg>
        </button>
        </div>

        {error && <p role="alert" className="mb-4 text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded-lg bg-black py-2 text-white hover:bg-gray-700 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </main>
  );
}