export default function Loading() {
    return(
        <main role="status" className="flex flex-1 flex-col items-center justify-center gap-4 py-32">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black" />
            <p className="text-gray-600">Loading...</p>
        </main>
    );
}