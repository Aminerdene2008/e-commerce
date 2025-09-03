"use client";

import React, { useEffect, useState } from "react";
import { Header } from "./components/header";
import { Pagination } from "./components/pagination";
import { ProductCard } from "./components/ProductCard";

export default function App() {
  const [products, setproducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setproducts(data.products);
      });
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Product List */}
      <main className="p-6 max-w-6xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard product={product} />
          ))}
        </div>

        {/* Pagination */}
        <Pagination />
      </main>
    </div>
  );
}
