"use client";

export default function Error({retry}) {
    return(
        <main className="p-6 text-center">
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="mt-2 text-gray-600">We are unable load this page. Please try again in some time</p>
            <button
                onClick={() => retry()}
                className="mt-4 cursor-pointer rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-700">
                    Try Again
            </button>
        </main>
    ); 
}