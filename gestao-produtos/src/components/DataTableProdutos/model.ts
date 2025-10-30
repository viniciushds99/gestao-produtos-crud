import { useAuth } from "@/hooks/useAuth";
import { useProduct } from "@/hooks/useProduct";
import { productSchema, type ProductFormData } from "@/schemas/product.schema";
import { api } from "@/services/HttpRequest";
import type { Category } from "@/types/Category";
import type { Product } from "@/types/Product";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useDataTableProdutosModel = () => {
  const [productList, setProductList] = useState<Product[]>([]);
  const [listCategory, setListCategory] = useState<Category[]>([]);
  const { user } = useAuth();
  const { getProduct, product, updateProduct } = useProduct();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
  });

  async function showProductList() {
    try {
      const response = await api.get("products/list");
      if (response.status == 201 || response.status == 200)
        setProductList(response.data);
    } catch (error) {
      toast.error("Erro ao listar produtos.");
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
  const onSubmit = async (id:number, data: ProductFormData) => {
    try {
      await api
        .put(`products/update/${id}`, {
          name: data.name,
          description: data.description,
          price: parseFloat(data.price),
          categoryId: parseInt(data.category),
          userId: user?.id,
          stockQuantity: parseInt(data.stockQuantity),
        })
        .then((res) => {
          if (res.status == 201 || res.status == 200)
            toast.success("Produto atualizado com sucesso!");
        });
    } catch {
      toast.error("Erro ao atualizar o produto");
    }
  };

  const handleCategoryChange = (value: string) => {
    setValue("category", value, { shouldValidate: true });
  };

  async function listCategorys() {
    try {
      const response = await api.get("categorys/list");
      if (response.status == 201 || response.status == 200)
        setListCategory(response.data);
    } catch (error) {
      toast.error("Erro ao listar categorias.");
    }
  }


  return {
    showProductList,
    register,
    productList,
    handleSubmit,
    handleCategoryChange,
    errors,
    onSubmit,
    deleteProduct,
    listCategorys,
    listCategory,
    getProduct,
    updateProduct,
    product
  };
};
