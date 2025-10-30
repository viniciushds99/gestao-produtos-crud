import { api } from "@/services/HttpRequest";
import type { Product } from "@/types/Product";
import { useState } from "react";
import toast from "react-hot-toast";

export const useDashboardModel = () => {
  const [productList, setProductList] = useState<Product[]>([]);

  async function showProductList() {
    try {
      const response = await api.get("products/list");
      if (response.status == 201 || response.status == 200)
        setProductList(response.data);
    } catch (error) {
      toast.error("Erro ao listar produtos.");
    }
  }

  const productListKeys = Array.from(productList.keys());
  const productListCount = productListKeys.length;

  const productListStockQuantity = productList.filter(
    (p) => p.stockQuantity < 5
  ).length;

  const productListCreateCount = productList.filter((product) => {
    let dateNow = Date.now();
    const createdAt =
      (dateNow - new Date(product.createdAt).getTime()) / (1000 * 60 * 60);

    return createdAt <= 5;
  }).length;

  return {
    productListCount,
    productListStockQuantity,
    showProductList,
    productListCreateCount,
  };
};
