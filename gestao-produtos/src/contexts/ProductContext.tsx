import { createContext, useState } from "react";
import type {
  IProductProvider,
  ProductContextData,
} from "@/types/ProductContextData";
import type { Product } from "@/types/Product";
import { api } from "@/services/HttpRequest";
import toast from "react-hot-toast";
import type { ProductFormData } from "@/schemas/product.schema";

export const ProductContext = createContext<ProductContextData>(
  {} as ProductContextData
);

export const ProductProvider = ({ children }: IProductProvider) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [productList, setProductList] = useState<Product[]>([]);

  async function getProduct(id: number) {
    try {
      const response = await api.get(`products/${id}`);
      if (response.status == 201 || response.status == 200)
        setProduct(response.data);
    } catch (error) {
      toast.error("Erro ao listar produto.");
    }
  }

  async function showProductList() {
    try {
      const response = await api.get("products/list");
      if (response.status == 201 || response.status == 200)
        setProductList(response.data);
    } catch (error) {
      toast.error("Erro ao listar produtos.");
    }
  }

  async function updateProduct(id: number, data: ProductFormData) {
    try {
      await api.put(`products/update/${id}`, { data }).then((res) => {
        if (res.status == 201 || res.status == 200)
          toast.success("Produto atualizado com sucesso!");
      });
    } catch {
      toast.error("Erro ao atualizar o produto.");
    }
  }

  async function deleteProduct(id: number) {
    try {
      await api.delete(`products/${id}`);
      setProductList((prev) => prev.filter((product) => product.id !== id));
    } catch (error) {
      toast.error("Erro ao deletar o produto.");
    }
  }

  return (
    <ProductContext.Provider
      value={{
        getProduct,
        showProductList,
        deleteProduct,
        product,
        productList,
        updateProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
