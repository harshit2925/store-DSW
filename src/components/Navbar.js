import Link from "next/link";

export default function Navbar() {
    return(
        <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
            <nav aria-label="Main" className="flex items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-bold">DSW Store</Link>
                <div className="flex items-center gap-6">
                    <Link href="/" className="hover:underline">Products</Link>
                    <Link href="/login" className="rounded-full bg-black px-4 py-2 text-white hover:bg-gray-700">Login</Link>
                </div>
            </nav>
        </header>
    );
    
}