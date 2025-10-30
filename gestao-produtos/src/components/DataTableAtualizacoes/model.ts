import { api } from "@/services/HttpRequest";
import type { Product } from "@/types/Product";
import { useState } from "react";
import toast from "react-hot-toast";

export const useDataTableAtualizacoesModel = () => {
     const [productList, setProductList] = useState<Product[]>([])


async function showProductList() {
    try {
      const response = await api.get("products/list");
      if (response.status == 201 || response.status == 200) setProductList(response.data);
    } catch (error) {
      toast.error("Erro ao listar produtos.");
    }
  }

  const productListRecents = productList.filter((p) => {
    let dateNow = Date.now();
    const createdAt =
      (dateNow - new Date(p.createdAt).getTime()) / (1000 * 60 * 60);
    const updatedAt =
      (dateNow - new Date(p.updatedAt).getTime()) / (1000 * 60 * 60);
    return createdAt <= 5 || updatedAt <= 5;
  });



    return {
        showProductList,
        productListRecents
    }
}