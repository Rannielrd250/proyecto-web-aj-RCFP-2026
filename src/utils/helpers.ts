import type { product } from "../types/Products";
import type { Sale } from "../types/Sales"

export const getcategoria = (products: product[]): string[] => {
    return [...new Set(products.map((p) => p.categoria))];
};

export const getTotalstock = (products: product[]): number => {
    return products.reduce((acc, product) => acc + product.stock, 0);
};

export const getTotalsales = (sales: Sale[]): number => {
    return sales.reduce((acc, sale) => acc + sale.Total, 0);
}; 

export const getTotalproducts = (products: product[]): number => {
    return products.length;
};

export const getTotalproductsporcategoria = (products: product[], categoria: string): product[] => {
    return products.filter((product) => product.categoria === categoria);
};