"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList({products, categories}) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");

    const visibleProducts = products.filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "all" || product.category === category;
        
        return matchesSearch && matchesCategory;
    });

    return(
        <div>
            <label htmlFor="search" className="block font-medium">Search Products</label>
            <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="mb-6 mt-2 w-full max-w-md rounded-lg border border-gray-400 px-4 py-2"/>
            <div className="mb-6 flex flex-wrap gap-2">
                {["all", ...categories].map((item) => (
                    <button
                    key={item}
                    onClick={() => setCategory(item)}
                    aria-pressed={category === item}
                    className={
                        "cursor-pointer rounded-full border px-4 py-2 capitalize " +
                        (category === item ? "border-black bg-black text-white" : "border-gray-400 hover:bg-gray-100")
                    }>
                        {item}
                        </button>
                ))}
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {visibleProducts.map((product) => (
                    <li key={product.id}>
                        <ProductCard product={product}/>
                    </li>
                ))}
            </ul>
        </div>
    );
    
}