import type { JSX } from "react";
import type { Product } from "./Product";

export type ProductContextData = {
  getProduct: (id: number) => Promise<void>;
  showProductList: () => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  product: Product | null;
  productList: Product[];
  updateProduct: (id: number, data: any) => Promise<void>;
};

export interface IProductProvider {
  children: JSX.Element;
}
