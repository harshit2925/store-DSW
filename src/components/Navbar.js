"use client";

import Link from "next/link";
import { useToken, removeToken } from "@/utils/token";

export default function Navbar() {
    const token = useToken();
    return(
        <header className="sticky top-0 z-10 border-b border-gray-200 bg-white text-black">
            <nav aria-label="Main" className="mx-auto max-w-[1440px] flex items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-bold">DSW Store</Link>
                <div className="flex items-center gap-6">
                    <Link href="/" className="hover:underline">Products</Link>
                    <Link href="/cart" className="hover:underline">Cart</Link>
                    <Link href="/about" className="hover:underline">About</Link>
                    {token ? (
                        <button onClick={removeToken} className="cursor-pointer rounded-full border border-black px-4 py-2 hover:bg-gray-100">Logout</button>
                    ) : (
                    <Link href="/login" className="rounded-full bg-black px-4 py-2 text-white hover:bg-gray-700">Login
                    </Link>
                )}
                </div>
            </nav>
        </header>
    );
    
}