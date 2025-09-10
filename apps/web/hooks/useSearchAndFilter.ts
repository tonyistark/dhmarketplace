import { useState, useEffect, useMemo } from 'react';

export interface FilterOptions<T> {
  searchFields: (keyof T)[];
  categoryField?: keyof T;
  searchQuery: string;
  selectedCategory: string;
}

export function useSearchAndFilter<T extends Record<string, any>>(
  items: T[],
  searchFields: (keyof T)[],
  categoryField?: keyof T
) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = useMemo(() => {
    let filtered = items;

    // Apply category filter
    if (selectedCategory !== "All" && categoryField) {
      filtered = filtered.filter(item => item[categoryField] === selectedCategory);
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(item =>
        searchFields.some(field => {
          const value = item[field];
          return value && 
            typeof value === 'string' &&
            value.toLowerCase().includes(searchQuery.toLowerCase());
        })
      );
    }

    return filtered;
  }, [items, searchQuery, selectedCategory, searchFields, categoryField]);

  const categories = useMemo(() => {
    if (!categoryField) return ["All"];
    
    const uniqueCategories = Array.from(
      new Set(items.map(item => {
        const value = item[categoryField];
        return typeof value === 'string' ? value : null;
      }))
    ).filter(Boolean) as string[];
    
    return ["All", ...uniqueCategories];
  }, [items, categoryField]);

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredItems,
    categories
  };
}
