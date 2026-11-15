import { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';

export interface ExcelProduct {
    id: number;
    productName: string;
    productCategory: string;
    tags: string;
    priority: number;
    rating: number;
    authorizedDealer: "Yes" | "No" | string;
    company: string;
    image: string;
}

export const useExcelProducts = () => {
    const [products, setProducts] = useState<ExcelProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('/products_list.xlsx');
                if (!response.ok) {
                    throw new Error('Failed to fetch Excel file');
                }
                const arrayBuffer = await response.arrayBuffer();
                const workbook = XLSX.read(arrayBuffer, { type: 'array' });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];

                // Define interface for raw row data
                interface RawRow {
                    'Product Name': string;
                    'Product Category': string;
                    'Tags': string;
                    'Priority': string | number;
                    'Authorized Dealer': string;
                    'Company': string;
                }

                const jsonData = XLSX.utils.sheet_to_json<RawRow>(worksheet);

                const parsedProducts: ExcelProduct[] = jsonData.map((row: RawRow, index: number) => ({
                    id: index + 1,
                    productName: row['Product Name'] || 'Unknown Product',
                    productCategory: row['Product Category'] || 'Uncategorized',
                    tags: row['Tags'] || '',
                    priority: row['Priority'] ? Number(row['Priority']) : 10,
                    rating: 0,
                    authorizedDealer: row['Authorized Dealer'] || 'No',
                    company: row['Company'] || '',
                    // Construct image path: /Category Name/Product Name.png
                    image: `/${row['Product Category'] || 'Uncategorized'}/${row['Product Name'] || 'Unknown'}.png`
                }));

                setProducts(parsedProducts);
                setLoading(false);
            } catch (err) {
                console.error('Error loading products:', err);
                setError('Failed to load products');
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return { products, loading, error };
};
