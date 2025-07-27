import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import SearchResults from "../components/SearchResults";
import { products } from "../data/products";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const query = searchParams.get("q") || "";

  useEffect(() => {
    const performSearch = async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }

      setIsLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const searchResults = products.filter(product => {
        const searchTerm = query.toLowerCase().trim();
        return (
          product.name.toLowerCase().includes(searchTerm) ||
          product.description.toLowerCase().includes(searchTerm) ||
          product.brand.toLowerCase().includes(searchTerm) ||
          product.category.toLowerCase().includes(searchTerm)
        );
      });

      setResults(searchResults);
      setIsLoading(false);
    };

    performSearch();
  }, [query]);

  return (
    <SearchResults 
      query={query} 
      results={results} 
      isLoading={isLoading} 
    />
  );
};

export default SearchPage;
