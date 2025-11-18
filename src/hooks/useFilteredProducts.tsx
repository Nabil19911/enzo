import { Product } from "@/types/product";
import { useMemo } from "react";

interface IFilters {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
}

const filterProducts = (products: Product[], filters: IFilters) => {
    return products.filter(product => {
        if (filters.category && product.category !== filters.category) return false;

        if (filters.minPrice !== undefined && product.price < filters.minPrice) return false;

        if (filters.maxPrice !== undefined && product.price > filters.maxPrice) return false;

        if (filters.inStock !== undefined) {
            const isInStock = product.stock > 0;
            if (filters.inStock !== isInStock) return false;
        }

        return true;
    });
};

export const useFilteredProducts = (products: Product[], filters: IFilters) => {
    return useMemo(() => {
        return filterProducts(products, filters);
    }, [products, filters.category, filters.minPrice, filters.maxPrice, filters.inStock]);
};