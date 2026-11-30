export interface Product {
	id: number;
	title: string;
	price: number;
	description: string;
	category: string;
	image: string;
	quantity: number;
	discount: boolean;
}

export type ProductCategory = 'electronics' | 'jewelery' | "men's clothing" | "women's clothing";
