import React from "react";
import { Link } from "react-router-dom";
import productsService from "../services/ProductsService";
import productsData from "../data/products.json";

const ProductShowcase = () => {
  // Get the specific products by their IDs directly from JSON
  const showcaseProductIds = [41, 42, 43, 44]; // IDs for the 4 specific products
  const showcaseProducts = showcaseProductIds
    .map((id) => productsData.find((product) => product.id === id))
    .filter((product) => product); // Filter out any undefined products

  // Debug: Log to see what we're getting
  console.log("Products from JSON:", productsData.length);
  console.log("Showcase products found:", showcaseProducts.length);
  console.log("Showcase products:", showcaseProducts);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Simple Images Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {showcaseProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="block"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto object-contain"
                onError={(e) => {
                  e.target.src = "/images/p8.jpg";
                }}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductShowcase;
