"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList({products}) {
    const [search, setSearch] = useState("");

    const visibleProducts = products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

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