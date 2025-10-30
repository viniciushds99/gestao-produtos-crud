import type { ProductFormData } from "@/schemas/product.schema";
import { api } from "@/services/HttpRequest";
import type { Category } from "@/types/Category";
import { useState } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema } from "@/schemas/product.schema";
import { useAuth } from "@/hooks/useAuth";

export const useCadastroProdutoModel = () => {
  const [listCategory, setListCategory] = useState<Category[]>([]);
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = async (data: ProductFormData) => {
    try {
      await api
        .post("products/create", {
          name: data.name,
          description: data.description,
          price: parseFloat(data.price),
          categoryId: parseInt(data.category),
          userId: user?.id,
          stockQuantity: parseInt(data.stockQuantity),
        })
        .then((res) => {
          if (res.status == 201 || res.status == 200)
            toast.success("Produto criado com sucesso!");
        });
    } catch {
      toast.error("Erro ao criar o produto");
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
    listCategorys,
    listCategory,
    onSubmit,
    register,
    handleSubmit,
    handleCategoryChange,
    errors,
  };
};
