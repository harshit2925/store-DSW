"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { sortProducts } from "@/utils/sortProducts";

export default function ProductList({ products, categories }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = sortProducts(visibleProducts, sortBy);

  return (
    <div>
      {/* Search and sort */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full max-w-md">
          <label htmlFor="search" className="block font-medium">Search products</label>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="mt-2 w-full rounded-lg border border-gray-400 px-4 py-2"
          />
        </div>

        <div>

          <label htmlFor="sort" className="mr-2 font-medium">Sort by</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="rounded-lg border border-gray-400 px-4 py-2"
          >
            <option value="default">Default</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Highest rated</option>
          </select>
        </div>
      </div>

      {/* Category buttons */}
      <div className="mb-6 flex flex-wrap gap-2">
        {["all", ...categories].map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={
              "cursor-pointer rounded-full border px-4 py-2 capitalize " +
              (category === item ? "border-black bg-black text-white" : "border-gray-400 hover:bg-gray-100")
            }
          >
            {item}
          </button>
        ))}
      </div>

      {/* Products */}
      <p aria-live="polite" className="mb-4 text-sm text-gray-600">
        {sortedProducts.length} products
      </p>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {sortedProducts.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>

      {sortedProducts.length === 0 && (
        <p className="py-12 text-center text-gray-600">No products found.</p>
      )}
    </div>
  );
}